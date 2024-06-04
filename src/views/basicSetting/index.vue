<template>
  <div id="basicSetting">
    <div class="tradeMenu">
      <el-menu default-active="1" @select="handleSelect">
        <el-menu-item index="1" v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_base_attr')">
          <span slot="title">商标属性</span>
        </el-menu-item>
        <el-menu-item index="2" v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_base_label')">
          <span slot="title">所属标签</span>
        </el-menu-item>
        <el-menu-item index="3" v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_base_son')">
          <span slot="title">子库属性</span>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="basicSettingTable">
      <basic-setting v-if="active == '1' && rolePermissionList.some(obj => obj.code == 'brand_wh_base_attr')">
      </basic-setting>
      <belong-label v-if="active == '2' && rolePermissionList.some(obj=>obj.code=='brand_wh_base_label')">
      </belong-label>
      <font-libprop v-if="active == '3' && rolePermissionList.some(obj=>obj.code=='brand_wh_base_son')"></font-libprop>
    </div>
  </div>
</template>

<script>
  import basicSetting from "./brandAttr.vue";
  import belongLabel from "./belongLabel.vue";
  import fontLibprop from "./fontLibProp.vue";
  import {
    mapState
  } from 'vuex';
  export default {
    name: '',
    components: {
      basicSetting,
      belongLabel,
      fontLibprop,
    },
    data() {
      return {
        active: '1'
      };
    },
    computed: {
      ...mapState("userInfo", {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    watch: {},
    created() {},
    mounted() {},

    methods: {
      handleSelect(index) {
        this.active = index;
      }
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #basicSetting {
    height: calc(100vh - 60px);
    display: flex;
    background-color: #fff;
    flex-direction: row;
    font-size: 12px;

    ::v-deep .tradeMenu {
      display: inline-block;
      width: 260px;
      height: 100%;
      background-color: #fff;
      flex-shrink: 0;
      padding-top: 12px;
      box-sizing: border-box;
      border-right: 1px solid #e6e6e6;

      .el-menu-item {
        height: 34px;
        line-height: 34px;
        padding-left: 40px !important;
      }

      .el-menu-item.is-active::before {
        content: '';
        /* 内容必须有一个非空值 */
        display: block;
        width: 2px;
        height: 14px;
        background: #FF7200;
        position: absolute;
        top: 50%;
        left: 30px;
        transform: translateY(-50%);
      }

      .el-menu-item:hover,
      .el-menu-item:focus {
        background-color: #fff;
      }
    }

    .basicSettingTable {
      margin-left: 10px;
      padding: 10px;
      padding-right: 35px;
      box-sizing: border-box;
      background: #fff;
      width: 100%;
      font-size: 12px;
    }
  }

  ::v-deep .el-table th.el-table__cell {
    background-color: #fff;
  }
</style>