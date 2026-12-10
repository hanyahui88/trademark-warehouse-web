<template>
  <div v-if="activeIndex" style="height: calc(100vh - 60px);background: #fff;" v-loading="belongLabelLoading"
    id="designManage">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_pending_allocation')"
        index="1">待分配</el-menu-item>
      <el-menu-item index="2">待设计</el-menu-item>
      <el-menu-item index="3">待审核</el-menu-item>
      <el-menu-item index="4">已完成</el-menu-item>
    </el-menu>
    <div class="design-content">
      <designImgs ref="designImgs" v-if="activeIndex =='3'" :page-type="activeIndex"></designImgs>
      <designTable ref="designtable" v-else :page-type="activeIndex"></designTable>
    </div>
  </div>
</template>

<script>
  import designTable from './designTable.vue'
  import designImgs from './designImgs.vue'
  import {
    mapState
  } from 'vuex';

  export default {
    name: 'DesignManage',
    components: {
      designTable,
      designImgs,
    },
    data() {
      return {
        activeIndex: null,
        belongLabelLoading: false
      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList, // 角色权限列表
      }),
    },
    watch: {
      rolePermissionList(newval) {
        if (newval.some(obj => obj.code == 'brand_plan_proposal_pending_allocation')) {
          this.activeIndex = '1';
        } else {
          this.activeIndex = '2';
        }
      }
    },
    created() {},
    mounted() {
      if (this.rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_pending_allocation')) {
        this.activeIndex = '1';
      } else {
        this.activeIndex = '2';
      }
    },
    methods: {
      handleSelect(key) {
        this.activeIndex = key;
        if (key == 3) {
          if (this.$refs.designImgs) {
            this.$refs.designImgs.clearMultipleSelection();
          }
        } else {
          if (this.$refs.designtable) {
            this.$refs.designtable.deletedAllSearchCondition(1);
            this.$refs.designtable.clearMultipleSelection();
          }
        }
      },

      changeLoading(flag) {
        this.belongLabelLoading = flag;
      }
    }
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #designManage {

    .el-menu-demo {
      padding: 0 10px;
      box-sizing: border-box;
    }

    .el-menu-demo,
    .el-menu-item {
      height: 42px;
      line-height: 42px;
    }

    .design-content {
      height: calc(100vh - 160px);
    }

    ::v-deep .el-menu-demo {
      height: unset;
      line-height: unset;
      padding: 10px 40px 0;


      .el-menu-item {
        width: 76px;
        height: 28px;
        line-height: 28px;
        background: #F5F5F5;
        border-radius: 1px;
        font-size: 12px;
        color: #666666;
        transition: none;
      }

      .is-active {
        background: rgba(255, 114, 0, 0.1);
        border: 1px solid #FF7200;
        color: #FF7200;
        line-height: 26px;
      }
    }
  }
</style>