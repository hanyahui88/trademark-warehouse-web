<template>
  <div>
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item index="1">岗位权限</el-menu-item>
      <el-menu-item index="2">员工权限</el-menu-item>
    </el-menu>
    <perm-mgmt v-if="activeIndex =='1'"></perm-mgmt>
    <staff-mgmt v-if="activeIndex =='2'"></staff-mgmt>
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
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      handleSelect (key, keyPath) {
        this.activeIndex = key;
      }
    },
  }
</script>

<style lang='scss' scoped>
  .el-menu-demo {
    padding: 0 10px;
    box-sizing: border-box;
  }

  .el-menu-demo,
  .el-menu-item {
    height: 42px;
    line-height: 42px;
  }
</style>