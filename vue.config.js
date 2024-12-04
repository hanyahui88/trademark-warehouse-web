const path = require('path')
const { defineConfig } = require('@vue/cli-service')
// 防止连接词泄露报错
require('events').EventEmitter.defaultMaxListeners = 0;

function resolve(dir) {
  return path.join(__dirname, './', dir)
}

function getProxyUrl(env) {
  let proxyMap = {
    pre: 'https://apre-qds.quandashi.com',
    test: 'https://test-qds.quandashi.com',
    pro: 'https://qds.quandashi.com'
  }
  if (env) {
    return proxyMap[env];
  }
  return 'https://apre-qds.quandashi.com';
}

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/',
  css: {
    loaderOptions: {
      sass: {
        // 全局引入变量和 mixin
        additionalData: `
            @import "@/assets/scss/variable.scss";
            @import "@/assets/scss/mixin.scss";
        `
      }
    }
  },
  configureWebpack: {
    resolve: {
      alias: {
        '@': resolve('src')
      }
    }
  },
  devServer: {
    proxy: {
      '^/bsapi': {
        target: 'https://apre-phoenix.quandashi.com',
        changeOrigin: true,
        https: true,
        secure: false,
        pathRewrite: {
          '^/bsapi': ''
        }
      },
      '^/qdsuaa': {
        target: getProxyUrl(process.env.PROXY_URL),
        changeOrigin: true,
        https: true,
        secure: false,
        pathRewrite: {
          '^/qdsuaa': ''
        }
      },
      '^/api/': {
        // target: 'http://172.19.154.182:30100',
        target: getProxyUrl(process.env.PROXY_URL),
        https: true,
        secure: false,
        changeOrigin: true,
        pathRewrite:{
          '^/api/':""
        }
      },
      "^/mock/": {
        target: "http://localhost:3000",
        changeOrigin: true,
        pathRewrite: {
          "^/mock/": ""
        }
      },
    },
  }
})
