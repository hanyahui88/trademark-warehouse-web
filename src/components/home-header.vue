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
        <!-- <div class="nav-right-user">{{ userInfo.userName }}</div> -->
      </div>
    </div>
  </div>
</template>

<script>

import * as type from "@/store/mutation-types";
import { mapState } from 'vuex';
export default {
  components: {
  },
  data() {
    return {
      imgPrefix: 'https://tm-files.oss-cn-beijing.aliyuncs.com',
      breadCrumbName: '',
    }
  },
  computed: {
    ...mapState('userInfo', {
      curPagePath: state => state.curPagePath,
      userInfo: state => state.warehouseLoginInfoOffice,
      roleMenuList: state => state.roleMenuList,
    }),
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
    // 工作台点击
    handleOperatorPlatform() {
      if (this.$route.path == '/trademarkWarehouse' || this.$route.path == '/') {
        this.$router.go(0);
      } else {
        this.$router.push('/trademarkWarehouse');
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
    height: 60px;
    padding: 0 40px;
    box-sizing: border-box;
    background-color: #fff;
    box-shadow: 0px 0px 6px 0px rgba(11, 17, 60, 0.1);
    .header-nav {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      .nav-left {
        display: flex;
        align-items: center;
        .platformText{
          min-width: 100px;
          text-align: left;
          font-weight: bold;
          font-size: $font-size-large-x;
          color: #222;
          margin-right: 50px;
        }
        .el-menu-demo{
          &::v-deep .is-active .el-submenu__title{
            border: none !important;
            &::after{
              content: "";
              display: block;
              width: 30px;
              height: 2px;
              background: #FF7200;
              position: absolute;
              bottom: 5px;
              left: 35px;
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
        position: relative;
        height: 60px;
        line-height: 60px;
        box-sizing: border-box;
        .nav-right-user{
          margin-left: 30px;
          display: inline-block;
          position: relative;
          cursor: pointer;
          .avatar{
            width: 25px;
            height: 25px;
            border-radius: 50%;
          }
          .username{
            position: relative;
            top: -8px;
            margin-left: 5px;
            color: #666;
            font-size: 14px;
          }
          .more{
            width: 6px;
            margin-left: 2px;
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
