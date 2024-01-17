import Vue from 'vue'
import VueRouter from 'vue-router'
import trademarkWarehouse from './routes/trademarkWarehouse'
import nineGridShare from '@/router/routes/nineGridShare';
import orgManage from './routes/orgManage'

import base from '@/utils/js/base';
import store from '@/store';
import { getRoleMenu,queryConstantOptimizeInfo } from '@/apis/common/common';
import { getLoginInfo } from '@/apis/common/common';

Vue.use(VueRouter)

// 解决 NavigationDuplicated: Avoided redundant navigation to current location 报错
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err)
}

const routes = [
  {
    path: '/',
    redirect: '/trademarkWarehouse'
  },
  ...trademarkWarehouse,
  ...nineGridShare,
  ...orgManage,
]

const router = new VueRouter({
  routes:routes,
  mode: 'history'
});

const setTitle = (title='商标仓库') => {
  document.title = title
  document.head.querySelector('title').innerText = title
};

function initLoginInfo() {
  let info = {
    userId: "",
    userImg: "",
    userName: "",
    userPhone: "",
  }

  store.commit('userInfo/setLoginInfoOffice', info);
  localStorage.removeItem('tokenValue');
  localStorage.removeItem('tokenName');
  localStorage.removeItem('storageWhAgencyId');
  localStorage.removeItem('storageWhAgencyName');
  localStorage.removeItem('warehouseLoginInfoOffice_'+document.domain);

  store.commit('userInfo/setRoleMenuList', []);
  store.commit('userInfo/setRolePermissionList', []);
  base.clearCookie('warehouseLoginInfoOffice_'+document.domain);
}

async function getLoginInfoByToken(token) {
  let {code,subCode,data,subMessage} = await getLoginInfo({tokenValue: token});
  if(code==9091 && subCode==10002){
    base.localStorageSet("tokenValue", data.tokenValue);//将token存储起来
    base.localStorageSet("tokenName", data.tokenName);//将token存储起来
    let warehouseLoginInfoOffice = {
      userId: data.userId,
      userName: data.userName,
      userPhone: data.userPhone,
      userImg: '',
    }
    base.setCookie('warehouseLoginInfoOffice_'+document.domain, encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice)));
    localStorage.setItem('warehouseLoginInfoOffice_'+document.domain, encodeURIComponent(JSON.stringify(warehouseLoginInfoOffice)));
    store.commit('userInfo/setLoginInfoOffice', warehouseLoginInfoOffice);

    // TODO 获取角色菜单
    let menuList = [
      {fid: '1', fcode: 'brand_plan', fname: '商标策划',fhref: '/nineGridShare',fparentId: 0,},
      {fid: '2', fcode: 'brand_design', fname: '商标设计',fhref: '/',fparentId: 0,},
      {fid: '3', fcode: 'brand_wh', fname: '商标仓库',fhref: '',fparentId: 0,
        children: [
          {fid: '7', fcode: 'trademarkWarehouse', fname: '商标总库',fhref: '/trademarkWarehouse',fparentId: 2},
          {fid: '8', fcode: 'basicSetting', fname: '基础配置',fhref: '/basicSetting',fparentId: 2}
        ]
      },
      {fid: '4', fcode: 'brand_sell', fname: '商标销售',fhref: '/',fparentId: 0,},
      {fid: '5', fcode: 'finance_manage', fname: '财务管理',fhref: '/',fparentId: 0,},
      {
        fid: '6', fcode: 'org_manage', fname: '组织管理',fhref: '',fparentId: 0,
        children: [
          {fid: '9', fcode: 'staffManagement', fname: '组织员工管理',fhref: '/staffManagement',fparentId: 2},
          {fid: '10', fcode: 'positionManagement', fname: '岗位权限管理',fhref: '/positionManagement',fparentId: 2}
        ]
      },
    ];
    store.commit('userInfo/setCurPagePath', 'trademarkWarehouse');
    store.commit('userInfo/setRoleMenuList', menuList);
    // getRoleMenu({userIdStr: data.userId}).then(req=>{
    //   if(req.code=='00000'){
    //     store.commit('userInfo/setRoleMenuList', req.data.menuList);
    //   } else {
    //     if(req.subCode == 10001 && req.subMessage.indexOf('token')>-1){
    //       window.parent.postMessage("logout", "*");
    //     }
    //     initLoginInfo();
    //     return;
    //   }
    // })
    // 判断是否灰度账号
    queryConstantOptimizeInfo({appKey: 'quandashi4106565062',signMethod: 'md5',inputType: 1,
    v: '1.0',executor: "140fcf1dfb9b6368d33e1d16d14fcad3",inputType: 1,timestamp: new Date().getTime(),sign: new Date().getTime(),
    format: 'json',type: 'grayscale_phone'}).then(optRes=>{
      if(optRes.code==9091 && optRes.subCode==10002){
        if(optRes.data && optRes.data.content && optRes.data.content.indexOf(data.userPhone) > -1){
          base.setCookie('qds_version_id', 'v2');
        } else {
          base.clearCookie('qds_version_id');
        }
      }
    })
  } else {
    if(subCode == 10001 && subMessage.indexOf('token')>-1){
      window.parent.postMessage("logout", "*");
    }
    initLoginInfo();
    return;
  }
}

/**
 * 这里的逻辑1. 头部信息那未读数据和合伙人接口每个页面都调用； 2. 除首页外其他页面需要进行登录校验
 */
router.beforeEach(async (to, from, next) => {
  if (to && to.meta && to.meta.name) {
    setTitle(to.meta.name);
  } else {
    setTitle();
  }
  store.commit('userInfo/setCurrentRoute', JSON.stringify(to));

  if((to.path == '/trademarkWarehouse') && JSON.stringify(to.query)!='{}' && (to.query.qdsToken && to.query.qdsToken !='' && to.query.qdsToken != null && to.query.qdsToken != 'null')){
    await getLoginInfoByToken(to.query.qdsToken);
  }

  let storageWhAgencyId = '';
  let storageWhAgencyName = '';
  if(to.path == '/trademarkWarehouse'){
    storageWhAgencyId = to.query.storageWhAgencyName || localStorage.getItem('storageWhAgencyId');
    storageWhAgencyName = to.query.storageWhAgencyName || localStorage.getItem('storageWhAgencyName');
    localStorage.setItem('storageWhAgencyId',storageWhAgencyId);
    localStorage.setItem('storageWhAgencyName',storageWhAgencyName);
  }

  const tokenStr = base.localStorageGet('tokenValue')!==null;
  let loginInfo = base.getCookie('warehouseLoginInfoOffice_'+document.domain) || localStorage.getItem('warehouseLoginInfoOffice_'+document.domain);
  let deCodeLoginInfo = decodeURIComponent(loginInfo);
  let parseLoginInfo = (deCodeLoginInfo != 'undefined' && deCodeLoginInfo != '') ? JSON.parse(deCodeLoginInfo) : {};

  if (!tokenStr){
    let info = {
      userId: "",
      userImg: "",
      userName: "",
      userPhone: "",
    }
    store.commit('userInfo/setRoleMenuList', []);
    store.commit('userInfo/setRolePermissionList', []);
    store.commit('userInfo/setLoginInfoOffice', info);
    window.parent.postMessage("logout", "*");
    next();
  } else if (parseLoginInfo && parseLoginInfo.userId) {
    // 获取角色权限
    getRoleMenu({userIdStr: parseLoginInfo.userId}).then(req1=>{
      if(req1.code=='00000'){
        store.commit('userInfo/setRolePermissionList', req1.data.menuList); // 角色功能
      } else {
        if(req1.subCode == 10001 && req1.subMessage.indexOf('token')>-1){
          window.parent.postMessage("logout", "*");
        }
        initLoginInfo();
        next();
        return;
      }
    })
    next();
  }
});

export default router;
