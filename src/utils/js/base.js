'use strict';
import store from "../../store/index";
import { resolveAgencyId, resolveAgencyName } from "@/config/agency";
import { resolveUserId } from "@/utils/session";
var base;
base = {
    isEmptyObject: function (obj) {
        for (var k in obj) {
            return false;
        }
        return true;
    },
    getBaseParam: function () {
        // userIde / userIdStr 后端都会 AES 解密，必须是登录返回的加密 id；
        // 刷新后 store 为空，交给 resolveUserId 从登录信息恢复
        const userId = resolveUserId();
        return {
            userIde: userId,
            userIdStr: userId,
            userName: store.state.userInfo.warehouseLoginInfoOffice.userName || '',
            userPhone: store.state.userInfo.warehouseLoginInfoOffice.userPhone || '',
            agencyId: resolveAgencyId(),
            agencyName: resolveAgencyName(),
        }
    },

    isJsonObj: function(str) {
        try {
            if (typeof JSON.parse(str) == "object") {
                return true;
            }
        } catch(e) {
        }
        return false;
    },
    // 存储localStorage，设置过期时间
    localStorageSet: function(lname, ldata, exDay){
        const obj = {
            ldata,
            expire: exDay ? new Date().getTime() + (1000 * 60 * 60 * 24 * exDay) : null
        };
        localStorage.setItem(lname, JSON.stringify(obj));
    },
    // 获取localStorage，过期则返回null
    localStorageGet: function(lname) {
        const storage = localStorage.getItem(lname);
        const time = new Date().getTime();
        let result = null;
        if (storage && this.isJsonObj(storage)) {
            const obj = JSON.parse(storage);
            if (!obj.expire || time < obj.expire) {
                result = obj.ldata;
            } else {
                localStorage.removeItem(lname);
            }
        }
        return result;
    },
    //操作cookie
    setCookie: function (cname, cvalue, exdays) {
        var d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        var expires = exdays ? "expires=" + d.toUTCString()+';' : '';
        var cookie_domain = "domain=" + document.domain;
        document.cookie = cname + "=" + cvalue + "; " + expires + "path=/;"+cookie_domain;
    },
    getCookie: function (key) {
        var getCookie = document.cookie.replace(/[ ]/g, "");
        var arrCookie = getCookie.split(";")
        var tips;
        for (var i = 0; i < arrCookie.length; i++) {
            var arr = arrCookie[i].split("=");
            if (key == arr[0]) {
                tips = arr[1];
                break;
            }
        }
        return tips;
    },
    clearCookie: function (name) {
        this.setCookie(name, "", -1);
    },
    isRepeat: function(arr){
        arr = arr.sort();
        for(var i=0;i<arr.length;i++) {
            if (arr[i] == arr[i+1]) {
                return false;
            }
        }
        return true;
    },
    // input值双向绑定
    listenInputText: function (input, callback) {
        Object.defineProperties(input, '_value', {
            configurable: true,
            set: function (value) {
                this.value = value;
                callback();
            },
            get: function () {
                return this.value;
            }
        })
    },
    replaceEmpty(name,separator){
        if(!name || name=='' || name==null || name==undefined){
            return separator
        } else {
            return name
        }
    },
    pickerOptions: {
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime());
              picker.$emit('pick', [start, end]);
            }
          },
          {
            text: '昨天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 1);
              picker.$emit('pick', [start, end]);
            }
          },
          {
          text: '最近7天',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
          }, {
            text: '最近30天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近60天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 60);
              picker.$emit('pick', [start, end]);
            }
          }
        ]
    },
};

export default base;
