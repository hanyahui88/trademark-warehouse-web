// 封装请求
import store from "../../store/index";
import axios from "axios";
import qs from "qs";
import {
  Message
} from "element-ui";
import initGeetest from "@/assets/js/gt";
import base from "@/utils/js/base";
import * as type from "@/store/mutation-types";
import Vue from 'vue';

const baseUrlMap = new Map([
  ["localhost", `http://${location.host}/`],
  ["172.19.154.128", "http://172.19.154.128:8080/"],
  ["172.19.154.106", "http://172.19.154.106:30012/"],
  ["apre-wh.quandashi.com", "https://apre-wh.quandashi.com/"],
  ["test-wh.quandashi.com", "https://test-wh.quandashi.com/"],
  ["wh.quandashi.com", "https://wh.quandashi.com/"]
]);

//如果有上面的几个走上面几个，没有的话走默认，可扩展性强一些
const rootbBaseUrl = baseUrlMap.get(location.hostname) ?
  baseUrlMap.get(location.hostname) :
  location.hostname.indexOf("apre") > -1 ?
  "https://apre-wh.quandashi.com/" :
  "https://wh.quandashi.com/";
// 全局设置
axios.defaults.withCredentials = true;
// axios.defaults.timeout = 100;
const errHandler = msg => {
  msg != "" ? Message.error(msg) : Message.error("服务异常");
};

let MessageBox = null; //定义全局的错误弹窗提示 用于关闭上一个
let timeoutCount = 0;

const createUUId = () => {
  let d = new Date().getTime();
  let uuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
    /[xy]/g,
    function (c) {
      let r = (d + Math.random() * 16) % 16 | 0;
      d = Math.floor(d / 16);
      return (c == "x" ? r : (r & 0x3) | 0x8).toString(16);
    }
  );
  return uuid;
};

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
        if (whTokenValue != "") {
          config.headers['token'] = whTokenValue;
          config.headers['qdsToken'] = whTokenValue;
        }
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
        } else {
          let geeTestInterface = [
            "/api/source/brandSourceList",
          ]; // 定义过极验的接口
          // 走极验 这里的处理是只要拦截到接口报A0020就弹极验弹窗，然后验证完成后重新请求失败的接口即可
          if (
            response.data.code == "A0020" &&
            geeTestInterface.includes(response.config.url)
          ) {
            // /api/system/geeTest
            this.post("/bsapi/shield/geeTestClick", {
              ...store.state.common.oldInterfaceParams,
              userId: store.state.userInfo.warehouseLoginInfoOffice.userId,
              timestamp: new Date().getTime(),
              sign: new Date().getTime(),
              uniqueCode: createUUId(),
              partnerId: "geetest_pc_search"
            }).then(geeRes => {
              // 调用 initGeetest 进行初始化
              // 参数1：配置参数
              // 参数2：回调，回调的第一个参数验证码对象，之后可以使用它调用相应的接口
              initGeetest({
                  // 以下 4 个配置参数为必须，不能缺少
                  gt: geeRes && geeRes.data && geeRes.data.gt,
                  challenge: geeRes && geeRes.data && geeRes.data.challenge,
                  offline: !geeRes.data.success, // 表示用户后台检测极验服务器是否宕机
                  new_captcha: geeRes && geeRes.data && geeRes.data.new_captcha, // 用于宕机时表示是新验证码的宕机

                  product: "bind", // 产品形式，包括：float，popup
                  width: "300px"
                  // 更多配置参数说明请参见：http://docs.geetest.com/install/client/web-front/
                },
                captchaObj => {
                  let _self = this;
                  captchaObj
                    .onReady(function () {
                      captchaObj.verify();
                    })
                    .onSuccess(function () {
                      let result = captchaObj.getValidate();
                      if (!result) {
                        errHandler("请完成验证");
                        return;
                      }
                      console.log(response);
                      // 校验极验是否验证成功
                      // /api/system/geeTest
                      _self
                        .post("/bsapi/shield/validateGeeTest", {
                          ...store.state.common.oldInterfaceParams,
                          timestamp: new Date().getTime(),
                          sign: new Date().getTime(),
                          challenge: result.geetest_challenge,
                          validate: result.geetest_validate,
                          seccode: result.geetest_seccode,
                          partnerId: "geetest_pc_search",
                          uri: response.config &&
                            response.config.url.replace(/\/api/, ""),
                          uniqueCode: geeRes.data.uniqueCode,
                          userId: response.config &&
                            response.config.headers &&
                            response.config.headers["userId"]
                        })
                        .then(verifyRes => {
                          if (verifyRes.subCode == 10002) {
                            console.log(response.config && response.config.url);
                            if (
                              response.config.url.endsWith(
                                "source/brandSourceList"
                              )
                            ) {
                              let responseObject = JSON.parse(
                                response.config.data
                              );

                            }
                            window.location.reload();
                            // let queryMethords = response.config.method;
                            // let methodUrl = response.config && response.config.url;
                            // let methodParams = response.config.data;
                            // if (queryMethords == 'post') {
                            //   try {
                            //     _self.post(methodUrl, JSON.parse(methodParams));
                            //   } catch (error) {
                            //     _self.post(methodUrl, methodParams);
                            //   }
                            // }
                            // if (queryMethords == 'get') {
                            //   try {
                            //     _self.post(methodUrl, JSON.parse(methodParams));
                            //   } catch (error) {
                            //     _self.post(methodUrl, methodParams);
                            //   }
                            // }
                          } else {
                            errHandler("校验失败，请完成验证");
                            captchaObj.reset();
                          }
                        });
                    });
                }
              );
            });
          } else {
            return Promise.resolve(response.data);
          }
        }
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