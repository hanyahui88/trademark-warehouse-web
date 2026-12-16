
import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import './utils/directives/drag'
import * as mutationType from './store/mutation-types';
import preventReClick from '@/utils/directives/preventRepeatClick';
import Toast from '@/utils/extendComponent/toast';
import VueClipboard from 'vue-clipboard2';
import download from 'downloadjs';
import base from '@/utils/js/base';
import "./theme/index.css";
import Vant from 'vant';
import 'vant/lib/index.css';

Vue.use(Vant);
VueClipboard.config.autoSetContainer = true;

Vue.use(VueClipboard)

Vue.use(ElementUI)
Vue.use(preventReClick)
Vue.use(Toast)

// 引入全局样式文件
import '@/assets/scss/index.scss'

Vue.config.productionTip = false

Vue.prototype.$store = store;

Vue.prototype.$UPLOAD_OSS_URL = 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/';

window.addEventListener("message", function(event) {
  try {
    if (event.data && event.data == 'logout') {
      console.log(event);
      clearUserLoginInfo();
    }
  } catch (error) {
    console.log(event);
    if (event.data && event.data && event.data.data == 'logout') {
      clearUserLoginInfo();
    }
  }
}, false);

function clearUserLoginInfo() {
  localStorage.removeItem('storageWhAgencyId');
  localStorage.removeItem('storageWhAgencyName');
  localStorage.removeItem('storageWhSaToken');
  localStorage.removeItem('whTokenValue');
  localStorage.removeItem('whTokenName');
  localStorage.removeItem('warehouseLoginInfoOffice_'+document.domain);
  base.clearCookie('warehouseLoginInfoOffice_'+document.domain);
}

Vue.prototype.downloadFile = function (url, fileName) {
  download(url, fileName, "text/plain");
}

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
