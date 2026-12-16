<template>
  <div class="header">
    <div class="header-nav">
      <div class="nav-left">
        <div class="platformText">{{ breadCrumbName }}</div>
        <div class="nav-content">
          <el-menu :default-active="curPagePath" class="el-menu-demo" mode="horizontal" active-text-color="#ff7200" @select="handleSelect">
            <template v-for="item in roleMenuList">
              <el-submenu v-if="item.children&&item.children.length>0" :key="item.code" :show-timeout="50" :hide-timeout="50" :index="item.code">
                <template slot="title">
                  <i :class="item.icon"></i>
                  <span>{{ item.name }}</span>
                </template>
                <el-menu-item
                  v-for="childItem in item.children"
                  :key="childItem.code"
                  :index="childItem.code"
                  :data-href="childItem.href"
                  :data-code="childItem.code"
                >
                  <span>{{ childItem.name }}</span>
                </el-menu-item>
              </el-submenu>
              <el-menu-item v-else :key="item.code" :index="item.code" :data-href="item.href" :data-code="item.code">
                <i :class="item.icon"></i>
                <span>{{ item.name }}</span>
              </el-menu-item>
            </template>
          </el-menu>

        </div>
      </div>
      <div class="nav-right">
        <el-dropdown v-if="isLoggedIn" trigger="click" @command="handleUserCommand">
          <div class="nav-right-user" :title="displayName">
            <span class="avatar">
              <img v-if="hasAvatar" :src="avatarUrl" alt="" />
              <template v-else>{{ avatarText }}</template>
            </span>
            <span class="username">{{ displayName }}</span>
            <i class="el-icon-arrow-down user-arrow"></i>
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="logout" icon="el-icon-switch-button">退出</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script>

import * as type from "@/store/mutation-types";
import { mapState } from 'vuex';
import { logout } from '@/apis/common/common';
import { clearLocalSession } from '@/utils/session';
export default {
  components: {
  },
  data() {
    return {
      imgPrefix: 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com',
      breadCrumbName: '',
    }
  },
  computed: {
    ...mapState('userInfo', {
      curPagePath: state => state.curPagePath,
      userInfo: state => state.warehouseLoginInfoOffice,
      roleMenuList: state => state.roleMenuList,
    }),
    isLoggedIn() {
      return !!(this.userInfo && this.userInfo.userId)
    },
    displayName() {
      return (this.userInfo && (this.userInfo.userName || this.userInfo.userPhone)) || ''
    },
    hasAvatar() {
      return !!(this.userInfo && this.userInfo.userImg)
    },
    avatarUrl() {
      const img = this.userInfo && this.userInfo.userImg
      if (!img) return ''
      return /^https?:\/\//.test(img) ? img : this.imgPrefix + img
    },
    avatarText() {
      if (this.userInfo && this.userInfo.userName) {
        return this.userInfo.userName.charAt(0)
      }
      const phone = (this.userInfo && this.userInfo.userPhone) || ''
      return phone.slice(-2)
    },
  },
  watch: {
    curPagePath(newVal){
      console.log(newVal);
    },
    $route(newVal){
      this.breadCrumbName = newVal.meta.breadCrumbName || '商标仓库';
    }
  },
  mounted(){

  },
  methods: {
    handleUserCommand(command) {
      if (command === 'logout') {
        this.handleLogout()
      }
    },
    async handleLogout() {
      // 先调后端退出（请求头还带着 token），失败也要清本地态，避免卡在登录页
      try {
        await logout({})
      } catch (e) {
        // ignore: 本地登出优先
      }
      clearLocalSession()
      localStorage.removeItem('whTokenName')
      localStorage.removeItem('wh_hasAlertShown')
      this.$store.commit(`userInfo/${type.setLoginInfoOffice}`, {})
      this.$store.commit(`userInfo/${type.setRoleMenuList}`, [])
      this.$store.commit(`userInfo/${type.setRolePermissionList}`, [])
      this.$store.commit(`userInfo/${type.setCurPagePath}`, '')
      if (window.self === window.top) {
        this.$router.replace('/login')
      } else {
        window.parent.postMessage('logout', '*')
      }
    },
    handleSelect(key, keyPath, domEvent) {
      let path = domEvent.$attrs['data-href'];
      let curRoute = domEvent.$attrs['data-code'];
      this.$store.commit(`userInfo/${type.setCurPagePath}`, curRoute);
      this.$router.push(path);
    },
  }
}
</script>

<style lang="scss" scoped>
  .header {
    width: 100%;
    height: 48px;
    padding: 2px 2px 2px 40px;
    box-sizing: border-box;
    background-color: #fff;
    box-shadow: 0px 0px 6px 0px rgba(11, 17, 60, 0.1);
    .header-nav {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      .nav-left {
        display: flex;
        align-items: center;
        // min-width: 0 让菜单区可被压缩，配合 Element UI 横向菜单的溢出收纳，避免换行
        flex: 1;
        min-width: 0;
        height: 44px;
        .platformText{
          flex-shrink: 0;
          margin-right: 16px;
          white-space: nowrap;
          text-align: left;
          font-weight: bold;
          font-size: $font-size-large-x;
          color: #222;
        }
        .nav-content {
          flex: 1;
          min-width: 0;
        }
        .el-menu-demo{
          border-bottom: none;
          // 压缩菜单项左右留白，保证所有菜单在一行内展示
          &::v-deep > .el-menu-item,
          &::v-deep > .el-submenu > .el-submenu__title {
            height: 40px;
            line-height: 40px;
            padding: 0 10px;
          }
          &::v-deep .el-submenu__icon-arrow {
            margin-left: 4px;
          }
          &::v-deep .is-active .el-submenu__title{
            border: none !important;
            &::after{
              content: "";
              display: block;
              width: 30px;
              height: 2px;
              background: #FF7200;
              position: absolute;
              bottom: -4px;
              left: 50%;
              transform: translateX(-50%);
            }
          }
          // &::v-deep .el-icon-arrow-down::before{
          //   background-image: url("@/assets/images/trademarkWarehouse/icon-sanjiao.png");
          //   background-size: 10px;
          //   background-repeat: no-repeat;
          //   background-position: center;
          // }
          &::v-deep .el-icon-arrow-down{
            &::before{
              content: url('@/assets/images/trademarkWarehouse/icon-sanjiao.png');
            }
            // background-image: url('@/assets/images/trademarkWarehouse/icon-sanjiao.png'); /* 替换为自定义图标的路径 */
            // background-size: 12px;
            // background-repeat: no-repeat;
            // background-position: center;
          }
        }
      }
      .nav-right {
        display: flex;
        align-items: center;
        flex-shrink: 0;
        height: 40px;
        padding-right: 8px;
        box-sizing: border-box;
        .nav-right-user {
          display: inline-flex;
          align-items: center;
          max-width: 216px;
          padding: 3px 4px;
          border-radius: 16px;
          cursor: pointer;
          outline: none;
          transition: background-color 0.2s ease;
          &:hover {
            background-color: #fff7f0;
          }
          .user-arrow {
            margin-left: 4px;
            color: #999;
            font-size: 12px;
          }
          .avatar {
            flex: 0 0 26px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 26px;
            height: 26px;
            overflow: hidden;
            border-radius: 50%;
            background: linear-gradient(135deg, #ffb266, #ff7200);
            box-shadow: 0 2px 6px rgba(255, 114, 0, 0.25);
            color: #fff;
            font-size: 12px;
            font-weight: 600;
            line-height: 1;
            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }
          .username {
            max-width: 140px;
            margin-left: 8px;
            overflow: hidden;
            color: #333;
            font-size: 14px;
            line-height: 20px;
            white-space: nowrap;
            text-overflow: ellipsis;
          }
        }
      }
    }
  }
</style>

<style>
  .el-menu--collapse .el-menu .el-submenu, .el-menu--popup{
    min-width: 120px!important;
  }
</style>
