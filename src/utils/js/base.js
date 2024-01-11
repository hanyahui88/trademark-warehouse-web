'use strict';
import store from "../../store/index";
var base;
base = {
    isEmptyObject: function (obj) {
        for (var k in obj) {
            return false;
        }
        return true;
    },
    getBaseParam: function () {
        return {
            userIde: store.state.userInfo.warehouseLoginInfoOffice.userId || '',
            userName: store.state.userInfo.warehouseLoginInfoOffice.userName || '',
            userPhone: store.state.userInfo.warehouseLoginInfoOffice.userPhone || ''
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
};

export default base;
