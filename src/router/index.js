import Vue from 'vue'
import VueRouter from 'vue-router'
import trademarkWarehouse from './routes/trademarkWarehouse'
import nineGridShare from '@/router/routes/nineGridShare';
import orgManage from './routes/orgManage'
import trademarkSales from './routes/trademarkSales'
import dataStatistics from './routes/dataStatistics'
import trademarkPlan from './routes/trademarkPlan'
import trademarkOperation from './routes/trademarkOperation'
import proposalDesign from './routes/proposalDesign'

import * as type from "@/store/mutation-types";
import base from '@/utils/js/base';
import store from '@/store';
import { getTopMenuTree, getUserRoleData } from '@/apis/common/common';
import { identityParams, readLoginInfo } from '@/utils/session';
import { notifyHostLogout } from '@/utils/hostBridge';

Vue.use(VueRouter)

// 解决 NavigationDuplicated: Avoided redundant navigation to current location 报错
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err)
}

const routes = [
  {
    path: "/",
    redirect: "/dashboard",
  },
  {
    path: "/login",
    name: "login",
    component: () => import(/* webpackChunkName: "login" */ "@/views/login/index"),
    meta: {
      name: "登录",
    },
  },
  ...trademarkWarehouse,
  ...nineGridShare,
  ...orgManage,
  ...trademarkSales,
  ...dataStatistics,
  ...trademarkPlan,
  ...trademarkOperation,
  ...proposalDesign,
  {
    path: "/wechat-grid-share",
    name: "wechat-grid-share",
    component: () =>
      import(/* webpackChunkName: "orgManage" */ "@/views/wechat-grid-share/index"),
    meta: {
      name: "九宫格分享",
    },
  },
  // 兜底路由：未匹配的路径回工作台（未登录时守卫会再转登录页），
  // 否则页面只剩一个头部外壳，既不提示也不跳转
  {
    path: "*",
    redirect: "/dashboard",
  },
]

const router = new VueRouter({
  routes: routes,
  mode: "history",
})

const setTitle = (title = "商标仓库") => {
  document.title = title
  document.head.querySelector("title").innerText = title
}

function initLoginInfo() {
  let info = {
    userId: "",
    userImg: "",
    userName: "",
    userPhone: "",
  }
  let commonObj = {
    storageWhAgencyId: null,
    storageWhAgencyName: null,
    storageWhSaToken: null,
    whTokenValue: null,
  }

  store.commit(`userInfo/${type.setLoginInfoOffice}`, info)
  store.commit(`userInfo/${type.setCommonInfo}`, commonObj)
  localStorage.removeItem("whTokenValue")
  localStorage.removeItem("whTokenName")
  localStorage.removeItem("storageWhAgencyId")
  localStorage.removeItem("storageWhAgencyName")
  localStorage.removeItem("storageWhSaToken")
  localStorage.removeItem("warehouseLoginInfoOffice_" + document.domain)

  store.commit(`userInfo/${type.setRoleMenuList}`, [])
  store.commit(`userInfo/${type.setCurPagePath}`, "")
  store.commit(`userInfo/${type.setRolePermissionList}`, [])
  base.clearCookie("warehouseLoginInfoOffice_" + document.domain)
}

/**
 * 这里的逻辑1. 头部信息那未读数据和合伙人接口每个页面都调用； 2. 除首页外其他页面需要进行登录校验
 */
router.beforeEach(async (to, from, next) => {
  localStorage.setItem('wh_hasAlertShown', 0);
  if (to && to.meta && to.meta.name) {
    setTitle(to.meta.name)
  } else {
    setTitle()
  }

  let storageWhAgencyId = ""
  let storageWhAgencyName = ""
  let storageWhSaToken = ""
  let whTokenValue = ""
  if (
    to.path == "/dashboard" || to.path == "/trademarkWarehouse" ||
    to.path == "/trademarkDetails" ||
    to.path == "/nineGridShare" ||
    to.path == "/otherData"
  ) {
    whTokenValue = base.localStorageGet("whTokenValue")
    storageWhAgencyId =
      to.query.agencyId || localStorage.getItem("storageWhAgencyId")
    storageWhAgencyName =
      to.query.agencyName || localStorage.getItem("storageWhAgencyName")
    storageWhSaToken =
      to.query.satoken || localStorage.getItem("storageWhSaToken")
    localStorage.setItem("storageWhAgencyId", storageWhAgencyId)
    localStorage.setItem("storageWhAgencyName", storageWhAgencyName)
    localStorage.setItem("storageWhSaToken", storageWhSaToken)
    let commonObj = {
      storageWhAgencyId: storageWhAgencyId,
      storageWhAgencyName: storageWhAgencyName,
      storageWhSaToken: storageWhSaToken,
      whTokenValue: whTokenValue,
    }
    store.commit(`userInfo/${type.setCommonInfo}`, commonObj)
  }

  const tokenStr =
    base.localStorageGet("whTokenValue") != null ||
    store.state.userInfo.commonInfo.whTokenValue != null
  // 刷新后 store 会丢，这里统一从登录信息缓存恢复（userId 为加密 id）
  let parseLoginInfo = readLoginInfo() || {}
  console.log(tokenStr)
  if (!tokenStr) {
    let info = {
      userId: "",
      userImg: "",
      userName: "",
      userPhone: "",
    }
    store.commit(`userInfo/${type.setRoleMenuList}`, [])
    store.commit(`userInfo/${type.setCurPagePath}`, "")
    store.commit(`userInfo/${type.setRolePermissionList}`, [])
    store.commit(`userInfo/${type.setLoginInfoOffice}`, info)
    notifyHostLogout()
    // 独立部署（不在 iframe 里）无会话时去登录页；被主站内嵌时保持原有通知父窗口的方式
    // /wechat-grid-share 是微信小程序打开的对外分享页，本身免登录
    const publicPaths = ["/login", "/wechat-grid-share"]
    if (window.self === window.top && !publicPaths.includes(to.path)) {
      next("/login")
    } else {
      next()
    }
  } else if (parseLoginInfo && parseLoginInfo.userId) {
    store.commit(`userInfo/${type.setLoginInfoOffice}`, parseLoginInfo)
    let req = await getTopMenuTree(identityParams())
    if (req.code == "00000") {
      to.path == '/dashboard' && store.commit(`userInfo/${type.setCurPagePath}`, "brand_dashboard")
      if (req.data && req.data.length > 0) {
        store.commit(`userInfo/${type.setRoleMenuList}`, req.data)
      } else {
        store.commit(`userInfo/${type.setRoleMenuList}`, [])
        store.commit(`userInfo/${type.setCurPagePath}`, "")
      }
      next()
    } else {
      if (req.subCode == 10001 && req.subMessage.indexOf("token") > -1) {
        notifyHostLogout()
      }
      initLoginInfo()
      next()
      return
    }

    let rer = await getUserRoleData(identityParams())
    if (rer.code == "00000") {
      store.commit(`userInfo/${type.setRolePermissionList}`, rer.data.menuList)
      let arr = []
      rer.data.departmentDtoList &&
        rer.data.departmentDtoList.forEach((item) => {
          arr.push(item.idStr)
        })
      store.commit(`userInfo/${type.setRoleDepartmentId}`, arr.join(","))
    } else {
      if (rer.subCode == 10001 && rer.subMessage.indexOf("token") > -1) {
        notifyHostLogout()
      }
      initLoginInfo()
      next()
      return
    }

    next()
  } else {
    initLoginInfo()
    notifyHostLogout()
    next()
  }
})

export default router
