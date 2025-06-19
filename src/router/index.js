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
import { getTopMenuTree, queryConstantOptimizeInfo, getUserRoleData, getUserInfo } from '@/apis/common/common';
import { getLoginInfo } from '@/apis/common/common';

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

async function getLoginInfoByToken(token) {
  let { code, subCode, data, subMessage } = await getLoginInfo({
    tokenValue: token,
  })
  if (code == 9091 && subCode == 10002) {
    base.localStorageSet("whTokenValue", data.tokenValue) //将token存储起来
    base.localStorageSet("whTokenName", data.tokenName) //将token存储起来

    let warehouseLoginInfoOffice = {
      userId: data.userId,
      userName: '',
      userPhone: '',
      userImg: "",
    }
    base.setCookie(
      "warehouseLoginInfoOffice_" + document.domain,
      encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice))
    )
    localStorage.setItem(
      "warehouseLoginInfoOffice_" + document.domain,
      encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice))
    )
    store.commit(
      `userInfo/${type.setLoginInfoOffice}`,
      warehouseLoginInfoOffice
    )

    let reu = await getUserInfo();
    if(reu.code=='00000'){
      store.commit(`userInfo/${type.setRoleInfo}`, reu.data || {});
      let warehouseLoginInfoOffice = {
        userId: data.userId,
        userName: reu.data.name,
        userPhone: reu.data.phone,
        roleCode: reu.data.roleCode,
        roleId: reu.data.roleId,
        roleName: reu.data.roleName,
        userImg: "",
      }
      base.setCookie(
        "warehouseLoginInfoOffice_" + document.domain,
        encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice))
      )
      localStorage.setItem(
        "warehouseLoginInfoOffice_" + document.domain,
        encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice))
      )
      store.commit(
        `userInfo/${type.setLoginInfoOffice}`,
        warehouseLoginInfoOffice
      )
    } else {
      if(reu.subCode == 10001 && reu.subMessage.indexOf('token')>-1){
        window.parent.postMessage("logout", "*");
      }
      initLoginInfo();
      return;
    }

    let req = await getTopMenuTree()
    if (req.code == "00000") {
      if (req.data && req.data.length > 0) {
        store.commit(`userInfo/${type.setCurPagePath}`, "brand_dashboard")
        store.commit(`userInfo/${type.setRoleMenuList}`, req.data)
      } else {
        store.commit(`userInfo/${type.setCurPagePath}`, "brand_dashboard")
        store.commit(`userInfo/${type.setRoleMenuList}`, [])
      }
    } else {
      if (req.subCode == 10001 && req.subMessage.indexOf("token") > -1) {
        window.parent.postMessage("logout", "*")
      }
      initLoginInfo()
      return
    }
    let rer = await getUserRoleData();

    if(rer.code=='00000'){
      store.commit(`userInfo/${type.setRolePermissionList}`, rer.data.menuList);
      let arr = [];
      rer.data.departmentDtoList && rer.data.departmentDtoList.forEach(item=>{
        arr.push(item.idStr);
      })
      store.commit(`userInfo/${type.setRoleDepartmentId}`, arr.join(','));
    } else {
      if (rer.subCode == 10001 && rer.subMessage.indexOf("token") > -1) {
        window.parent.postMessage("logout", "*")
      }
      initLoginInfo()
      return
    }
    if(reu.code=='00000'){
      console.log(reu.data);
      store.commit(`userInfo/${type.setRoleInfo}`, reu.data || {});
    } else {
      if(reu.subCode == 10001 && reu.subMessage.indexOf('token')>-1){
        window.parent.postMessage("logout", "*");
      }
      initLoginInfo();
      return;
    }
  } else {
    if (subCode == 10001 && subMessage.indexOf("token") > -1) {
      window.parent.postMessage("logout", "*")
    }
    initLoginInfo()
    return
  }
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

  if (
    (to.path == "/dashboard" || to.path == "/trademarkWarehouse" ||
      to.path == "/trademarkDetails" ||
      to.path == "/nineGridShare" ||
      to.path == "/otherData") &&
    JSON.stringify(to.query) != "{}" &&
    to.query.qdsToken &&
    to.query.qdsToken != "" &&
    to.query.qdsToken != null &&
    to.query.qdsToken != "null"
  ) {
    base.localStorageSet("whTokenValue", to.query.qdsToken)
    await getLoginInfoByToken(to.query.qdsToken)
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
    whTokenValue = to.query.qdsToken || localStorage.getItem("whTokenValue")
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
  let loginInfo =
    base.getCookie("warehouseLoginInfoOffice_" + document.domain) ||
    localStorage.getItem("warehouseLoginInfoOffice_" + document.domain)
  let deCodeLoginInfo = decodeURIComponent(loginInfo)
  let parseLoginInfo =
    deCodeLoginInfo != "undefined" && deCodeLoginInfo != ""
      ? JSON.parse(deCodeLoginInfo)
      : {}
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
    window.parent.postMessage("logout", "*")
    next()
  } else if (parseLoginInfo && parseLoginInfo.userId) {
    let req = await getTopMenuTree()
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
        window.parent.postMessage("logout", "*")
      }
      initLoginInfo()
      next()
      return
    }

    let rer = await getUserRoleData()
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
        window.parent.postMessage("logout", "*")
      }
      initLoginInfo()
      next()
      return
    }

    if (to.path == "/dashboard"){
      // 判断是否灰度账号
      let optRes = await queryConstantOptimizeInfo({
        appKey: "quandashi4106565062",
        signMethod: "md5",
        inputType: 1,
        v: "1.0",
        executor: "140fcf1dfb9b6368d33e1d16d14fcad3",
        inputType: 1,
        timestamp: new Date().getTime(),
        sign: new Date().getTime(),
        format: "json",
        type: "grayscale_phone",
      })
      if (optRes.code == 9091 && optRes.subCode == 10002) {
        if (
          optRes.data &&
          optRes.data.content &&
          optRes.data.content.indexOf(parseLoginInfo.userPhone) > -1
        ) {
          base.setCookie("qds_version_id", "v2")
        } else {
          base.clearCookie("qds_version_id")
        }
      }
    }
    
    next()
  } else {
    initLoginInfo()
    window.parent.postMessage("logout", "*")
    next()
  }
})

export default router
