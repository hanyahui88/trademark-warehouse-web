<template>
  <div style="height: calc(100vh - 60px);background: #fff;" v-loading="belongLabelLoading"
    id="designManage">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item index="1">待分配</el-menu-item>
      <el-menu-item index="2">待设计</el-menu-item>
      <el-menu-item index="3">待审核</el-menu-item>
      <el-menu-item index="4">已完成</el-menu-item>
    </el-menu>
    <div class="design-content">
      <designImgs v-if="activeIndex =='3'" :pageType="activeIndex"></designImgs>
      <designTable v-else :pageType="activeIndex"></designTable>
    </div>
  </div>
</template>

<script>
  import designTable from './designTable.vue'
  import designImgs from './designImgs.vue'

  export default {
    name: 'DesignManage',
    components: {
      designTable,
      designImgs,
    },
    data() {
      return {
        activeIndex: '1',
        belongLabelLoading: false
      };
    },
    computed: {},
    watch: {},
    created() {
      this.activeIndex = '1';
    },
    mounted() {},
    methods: {
      handleSelect(key) {
        this.activeIndex = key;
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

    .design-content{
      border-top: 1px solid #EFEFEF;
      height: calc(100vh - 160px);
    }
  }
</style>