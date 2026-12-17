const path = require('path')
const { defineConfig } = require('@vue/cli-service')
// 防止连接词泄露报错
require('events').EventEmitter.defaultMaxListeners = 0;

function resolve(dir) {
  return path.join(__dirname, './', dir)
}

// 本地后端地址：默认本机 30600，可用 API_TARGET 覆盖（容器/远程联调）
const apiTarget = process.env.API_TARGET || 'http://127.0.0.1:30600'

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: './',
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
    // publicPath 为 './' 时 vue-cli 生成的 history 回退目标是相对路径 index.html，
    // dev server 无法命中，history 路由刷新/直达会 404，这里显式改成 /index.html
    historyApiFallback: {
      disableDotRule: true,
      rewrites: [{ from: /./, to: '/index.html' }]
    },
    proxy: {
      // 前端所有业务接口统一为 /warehouse/xxx，后端 context-path 同为 /warehouse，原样透传。
      // 注意：webpack-dev-server 4 的 key 是字符串前缀匹配，不要写 '^/warehouse'，否则永远命中不了。
      '/warehouse': {
        target: apiTarget,
        changeOrigin: true
      },
      "/mock/": {
        target: "http://localhost:3000",
        changeOrigin: true,
        pathRewrite: {
          "^/mock/": ""
        }
      },
    },
  }
})
