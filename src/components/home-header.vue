<template>
  <div class="header">
    <div class="header-nav">
      <div class="nav-left">
        <div class="platformText" @click="handleOperatorPlatform">交易商标供应管理</div>
        <div class="nav-content">
          <el-menu :default-active="curPagePath" class="el-menu-demo" mode="horizontal" active-text-color="#ff7200" @select="handleSelect">
            <template v-for="item in roleMenuList">
              <el-submenu v-if="item.children&&item.children.length>0" :key="item.fcode" :index="item.fcode">
                <template slot="title">
                  <i :class="item.icon"></i>
                  <span>{{ item.fname }}</span>
                </template>
                <el-menu-item
                  v-for="childItem in item.children"
                  :key="childItem.fcode"
                  :index="childItem.fcode"
                  :data-href="childItem.fhref"
                >
                  <span>{{ childItem.fname }}</span>
                </el-menu-item>
              </el-submenu>
              <el-menu-item v-else :key="item.fcode" :index="item.fcode" :data-href="item.fhref">
                <i :class="item.icon"></i>
                <span>{{ item.fname }}</span>
              </el-menu-item>
            </template>
          </el-menu>

        </div>
      </div>
      <div class="nav-right">
        <div class="nav-right-user">{{ userInfo.userName }}</div>
      </div>
    </div>
  </div>
</template>

<script>

import { mapState } from 'vuex';
export default {
  components: {
  },
  data() {
    return {
      imgPrefix: 'https://tm-files.oss-cn-beijing.aliyuncs.com',
      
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
    }
  },
  mounted(){
    console.log(this.curPagePath);
    console.log(this.roleMenuList);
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
      console.log(key, keyPath, domEvent);
      let path = domEvent.$attrs['data-href'];
      this.$router.push(path);
    },
  }
}
</script>

<style lang="scss" scoped>
  .header {
    width: 100%;
    height: 60px;
    padding: 0 20px;
    box-sizing: border-box;
    background-color: #fff;
    border-bottom: solid 1px rgba(113, 114, 119, 0.2);
    box-shadow: 0px 0px 6px 0px rgba(11, 17, 60, 0.1);
    .header-nav {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      .nav-left {
        display: flex;
        align-items: center;
        .platformText{
          cursor: pointer;
          text-align: center;
          font-weight: bold;
          font-size: $font-size-large-x;
          color: #222;
          margin-right: 50px;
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
