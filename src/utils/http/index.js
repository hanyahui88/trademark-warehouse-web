// 封装请求
import store from "../../store/index";
import axios from "axios";
import qs from "qs";
import {
  Message
} from "element-ui";
import base from "@/utils/js/base";
import { buildAuthHeaders } from "./authHeaders";
import * as type from "@/store/mutation-types";
import Vue from 'vue';

const baseUrlMap = new Map([
  ["localhost", `http://${location.host}/`]
]);

//如果有上面的几个走上面几个，没有的话走默认，可扩展性强一些
const rootbBaseUrl = process.env.VUE_APP_API_BASE_URL || '';
// 全局设置
axios.defaults.withCredentials = true;
// axios.defaults.timeout = 100;
let MessageBox = null; //定义全局的错误弹窗提示 用于关闭上一个
let timeoutCount = 0;

let ipTemp = "";

if (window["returnCitySN"]) {
  ipTemp = window["returnCitySN"].cip;
}
localStorage.setItem("IP_CITY", ipTemp);

export default class BaseRequest {
  constructor(baseURL) {
    this.http = axios.create({
      baseURL: rootbBaseUrl + baseURL
    });
    // 全局默认配置
    this.http.defaults.headers["Authorization"] =
      store.state.userInfo.warehouseLoginInfoOffice.userId;
    this.http.interceptors.request.use(
      config => {
        let whTokenValue = base.localStorageGet("whTokenValue");
        let whTokenName = base.localStorageGet("whTokenName");
        let qds_version_id = base.getCookie('qds_version_id');
        config.headers["ip"] = localStorage.getItem("IP_CITY");
        // 只有有效 token 才发鉴权头：旧写法 `if (whTokenValue != "")` 在 token 为
        // undefined/null 时同样成立，会把字符串 "undefined" 当 token 发出去（后端判 S0202）
        Object.assign(config.headers, buildAuthHeaders(whTokenValue));
        if (qds_version_id && qds_version_id != "" && qds_version_id != undefined) {
          config.headers['qds_version_id'] = 'v2';
        } else {
          config.headers['qds_version_id'] = '';
        }
        return config;
      },
      error => {
        return Promise.reject(error);
      }
    );
    // 响应拦截器
    this.http.interceptors.response.use(
      response => {
        if (response.data.code !== '00000') {
          if (response.data.code == '9091' || response.data.subCode == '10002') {} else {
            // 其他异常情况，弹出错误提示
            if (response.data.subMessage) {
              Message.error(response.data.subMessage);
            } else {
              Message.error(response.data.msg);
            }
          }
        }
        let wh_hasAlertShown = Number(localStorage.getItem('wh_hasAlertShown')) || 0;
        let isFromClient = window.location.href.indexOf('fromPath=qdsClient') > -1 || window.navigator.userAgent.indexOf('Electron') > -1 ? true : false;
        if (!wh_hasAlertShown && (response.data.subCode == 10004 || response.data.code == 10005 || response.data.subCode == 10005 || response.data.code == 10005 || (response.data.subCode == 10001 && (response.data.subMessage.toUpperCase().indexOf('TOKEN') > -1 )))) {
          let alertMsg = ''
          localStorage.setItem('wh_hasAlertShown', 1);
          if (response.data.subCode == 10004 || response.data.code == 10005 || (response.data.subCode == 10001 && (response.data.subMessage.indexOf('token') > -1 || response.data.subMessage.indexOf('Token') > -1))) {
            alertMsg = '亲~ 您的账号登录已过期，为保护账号安全，当前账号已自动登出，如需使用请重新登录，感谢您的支持！'
          } else if (response.data.subCode == 10005 || response.data.code == 10005) {
            alertMsg = '亲~ 系统检测到该账号已在其他终端设备登录，为避免被他人非正常使用产生风险，当前账号已自动登出，请重新登录并尽快修改账号密码，感谢您的支持！'
          }
          Vue.prototype.$alert(alertMsg, '', {
            confirmButtonText: '我知道了',
            showClose: false,
            callback: action => {
              let date = new Date();
              let year = date.getFullYear();
              let mon = date.getMonth() + 1;
              let da = date.getDate();
              let h = date.getHours();
              let m = date.getMinutes();
              let s = date.getSeconds();
              let time = `${year}-${mon}-${da} ${h}:${m}:${s}`;
              let uid = base.getCookie('warehouseLoginInfoOffice_' + document.domain) && JSON.parse(decodeURIComponent(base.getCookie('warehouseLoginInfoOffice_' + document.domain))).userId || localStorage.getItem('warehouseLoginInfoOffice_' + document.domain) && JSON.parse(decodeURIComponent(localStorage.getItem('warehouseLoginInfoOffice_' + document.domain))).userId;
              console.log(uid);
              let historyExpiredQdsToken = localStorage.getItem('warehouse_history_expired_token_' + document.domain) && JSON.parse(localStorage.getItem('warehouse_history_expired_token_' + document.domain)) || [];
              if (historyExpiredQdsToken && historyExpiredQdsToken.length >= 20) {
                historyExpiredQdsToken.pop();
              }
              let expiredObj = {
                token: localStorage.getItem("whTokenValue") && JSON.parse(localStorage.getItem("whTokenValue")).ldata || response.config.data && (JSON.parse(response.config.data))['token'] || '',
                userId: uid,
                timeStamp: time
              };
              historyExpiredQdsToken.unshift(expiredObj);
              localStorage.setItem('warehouse_history_expired_token_' + document.domain, JSON.stringify(historyExpiredQdsToken));
              localStorage.removeItem("whTokenValue");
              localStorage.removeItem("whTokenName");
              localStorage.removeItem("storageWhAgencyId");
              localStorage.removeItem("storageWhAgencyName");
              localStorage.removeItem("storageWhSaToken");
              localStorage.removeItem("warehouseLoginInfoOffice_" + document.domain);
              let info = {
                userId: "",
                userImg: "",
                userName: "",
                userPhone: "",
              };
              let commonObj = {
                storageWhAgencyId: null,
                storageWhAgencyName: null,
                storageWhSaToken: null,
                whTokenValue: null
              };

              store.commit(`userInfo/${type.setLoginInfoOffice}`, info);
              store.commit(`userInfo/${type.setCommonInfo}`, commonObj);

              base.clearCookie("warehouseLoginInfoOffice_" + document.domain);

              window.parent.postMessage("logout", "*");
              // token 失效强制登出后跳转登录页。用整页跳转而非 router.replace：
              // 一是 http 封装引入 router 会形成 http -> router -> apis -> http 循环依赖；
              // 二是整页刷新可彻底重置内存中的菜单/用户态，避免残留旧会话数据。
              window.location.href = "/login";
              return Promise.resolve(response.data);
            }
          });
          let messageWrap = document.getElementsByClassName("el-message-box__wrapper")[0];
          messageWrap.getElementsByClassName("el-button--default")[0].style.background = '#ff7200';
          messageWrap.getElementsByClassName("el-button--default")[0].style.border = 'none';
          return Promise.resolve(response.data);

          // let date = new Date();
          // let year = date.getFullYear();
          // let mon = date.getMonth() + 1;
          // let da = date.getDate();
          // let h = date.getHours();
          // let m = date.getMinutes();
          // let s = date.getSeconds();
          // let time = `${year}-${mon}-${da} ${h}:${m}:${s}`;
          // let uid = base.getCookie('warehouseLoginInfoOffice_' + document.domain) && JSON.parse(decodeURIComponent(base.getCookie('warehouseLoginInfoOffice_' + document.domain))).userId || localStorage.getItem('warehouseLoginInfoOffice_' + document.domain) && JSON.parse(decodeURIComponent(localStorage.getItem('warehouseLoginInfoOffice_' + document.domain))).userId;
          // console.log(uid);
          // let historyExpiredQdsToken = localStorage.getItem('warehouse_history_expired_token_' + document.domain) && JSON.parse(localStorage.getItem('warehouse_history_expired_token_' + document.domain)) || [];
          // if (historyExpiredQdsToken && historyExpiredQdsToken.length >= 20) {
          //   historyExpiredQdsToken.pop();
          // }
          // let expiredObj = {
          //   token: localStorage.getItem("whTokenValue") && JSON.parse(localStorage.getItem("whTokenValue")).ldata || response.config.data && (JSON.parse(response.config.data))['token'] || '',
          //   userId: uid,
          //   timeStamp: time
          // };
          // historyExpiredQdsToken.unshift(expiredObj);
          // localStorage.setItem('warehouse_history_expired_token_' + document.domain, JSON.stringify(historyExpiredQdsToken));
          // localStorage.removeItem("whTokenValue");
          // localStorage.removeItem("whTokenName");
          // localStorage.removeItem("storageWhAgencyId");
          // localStorage.removeItem("storageWhAgencyName");
          // localStorage.removeItem("storageWhSaToken");
          // localStorage.removeItem("warehouseLoginInfoOffice_" + document.domain);
          // let info = {
          //   userId: "",
          //   userImg: "",
          //   userName: "",
          //   userPhone: "",
          // };
          // let commonObj = {
          //   storageWhAgencyId: null,
          //   storageWhAgencyName: null,
          //   storageWhSaToken: null,
          //   whTokenValue: null
          // };

          // store.commit(`userInfo/${type.setLoginInfoOffice}`, info);
          // store.commit(`userInfo/${type.setCommonInfo}`, commonObj);

          // base.clearCookie("warehouseLoginInfoOffice_" + document.domain);

          // window.parent.postMessage("logout", "*");
          // return Promise.resolve(response.data);
        }
        return Promise.resolve(response.data);
      },
      error => {
        if (
          error.code === "ECONNABORTED" ||
          error.message === "Network Error" ||
          error.message.includes("timeout")
        ) {
          timeoutCount++;
        }
        MessageBox && MessageBox.close;
        if (!MessageBox) {
          MessageBox = timeoutCount > 0 ? MessageBox = Message.error("请求超时，请稍后重试") : Message.error("服务器繁忙(T_T)，请刷新页面");
          timeoutCount = 0;
        }
        return Promise.reject(error);
      }
    );
  }
  put(url, params = {}, config = {}) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    return this.http.put(url, queryParam, config);
  }
  post(url, params = {}, config = {}) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    return this.http.post(url, queryParam, config);
  }
  postNoStore(url, params = {}, config = {}) {
    let queryParam = Object.assign({}, {}, params)
    return this.http.post(url, queryParam, config);
  }
  postPdf(url, params = {}, config = {
    responseType: 'blob'
  }) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    return this.http.post(url, queryParam, config);
  }
  postForm(url, params = {}, config) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    return this.http({
      url,
      method: "post",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      ...config,
      data: qs.stringify(queryParam)
    });
  }
  delete(url, params = {}, config) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    return this.http({
      url,
      method: "delete",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      ...config,
      queryParam
    });
  }
  get(url, params = {}, config = {}) {
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    let _config = {
      ...config,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      queryParam,
      paramsSerializer: function (queryParam) {
        return qs.stringify(queryParam, {
          arrayFormat: "repeat",
          encode: true
        });
      },
      data: {}
    };
    _config = Object.assign(_config, config) || {};
    return this.http.get(url, _config);
  }
  postMul(url, params, config) {
    let formData = new FormData();
    let baseParam = base.getBaseParam();
    let queryParam = Object.assign({}, baseParam, params)
    Object.keys(queryParam).forEach(key => {
      // 为null时 formData会自动转为字符串'null'，所以中间做这层处理
      formData.append(key, queryParam[key] === null ? "" : queryParam[key]);
    });
    if (url.indexOf("upload/getOssFile") > -1) {
      return this.http({
        url,
        method: "post",
        headers: {
          "Content-Type": "multipart/form-data"
        },
        responseType: "arraybuffer",
        data: formData,
        ...config
      });
    }
    return this.http({
      url,
      method: "post",
      headers: {
        "Content-Type": "multipart/form-data"
      },
      data: formData,
      ...config
    });
  }
}