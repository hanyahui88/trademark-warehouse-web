<template>
  <div v-loading="belongLabelLoading">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item index="1">岗位权限</el-menu-item>
      <el-menu-item index="2">员工权限</el-menu-item>
    </el-menu>
    <perm-mgmt ref="perm" @treeChangeFn="treeChangeFn" @changeLoading="changeLoading" v-if="activeIndex =='1'"></perm-mgmt>
    <staff-mgmt ref="staff" @treeChangeFn="treeChangeFn" @changeLoading="changeLoading" v-if="activeIndex =='2'"></staff-mgmt>
    <div class="butSave" v-if="isChange">
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" class="save" @click="save">保存</el-button>
    </div>
  </div>
</template>

<script>
  import permMgmt from "./permMgmt.vue";
  import staffMgmt from "./staffMgmt.vue";
  export default {
    name: '',
    components: {
      permMgmt,
      staffMgmt
    },
    data() {
      return {
        activeIndex: '1',
        isChange: false,
        belongLabelLoading: false,
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      changeLoading(flag) {
        this.belongLabelLoading = flag;
      },
      handleSelect(key, keyPath) {
        this.activeIndex = key;
      },
      treeChangeFn(flag) {
        this.isChange = flag;
      },
      cancel() {
        this.treeChangeFn(false)
        this.$refs.perm && this.$refs.perm.clearTree();
        this.$refs.staff && this.$refs.staff.clearTree();
      },
      save() {
        this.$refs.perm && this.$refs.perm.saveTree();
        this.$refs.staff && this.$refs.staff.saveTree();
        this.treeChangeFn(false);
      }
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  .el-menu-demo {
    padding: 0 10px;
    box-sizing: border-box;
  }

  .el-menu-demo,
  .el-menu-item {
    height: 42px;
    line-height: 42px;
  }

  .butSave {
    position: fixed;
    bottom: 0;
    text-align: right;
    width: 100%;
    height: 56px;
    background: #FFFFFF;
    box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
    box-sizing: border-box;
    padding: 12px 40px;
    z-index: 2;

    .save {
      width: 160px;
      margin-left: 24px;
    }
  }
</style>