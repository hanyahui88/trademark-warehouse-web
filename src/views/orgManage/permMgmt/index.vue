<template>
  <div style="height: calc(100vh - 60px);padding: 0 20px;background: #fff;" v-loading="belongLabelLoading">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item index="1">岗位权限</el-menu-item>
      <el-menu-item index="2">员工权限</el-menu-item>
    </el-menu>
    <perm-mgmt ref="perm" @treeChangeFn="treeChangeFn" @changeLoading="changeLoading" v-if="activeIndex =='1'">
    </perm-mgmt>
    <staff-mgmt ref="staff" @treeChangeFn="treeChangeFn" @changeLoading="changeLoading" v-if="activeIndex =='2'">
    </staff-mgmt>
    <div class="butSave" v-if="isChange">
      <el-button type="primary" class="save" v-preventReClick="2000" @click="save">保存</el-button>
    </div>

    <!-- 离开页面 -->
    <el-dialog :visible.sync="leaveThePageFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">未保存提示</div>
          <div class="text">当前页面有已编辑数据尚未保存，是否需要保存？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="jumpBtn btn cancel" @click="notSave()">不保存</div>
        <div class="jumpBtn btn" @click="cancelReturn()">取消返回</div>
        <div class="jumpBtn btn" @click="saveReturn()">保存并返回</div>
      </div>
    </el-dialog>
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
        leaveThePageFlag: false,
        pageTo: '',
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    beforeRouteLeave(to, from, next) {
      if (this.isChange) {
        this.pageTo = to.path;
        this.leaveThePageFlag = true;
        next(false);
      } else {
        next()
      }
    },
    methods: {
      changeLoading(flag) {
        this.belongLabelLoading = flag;
      },
      handleSelect(key, keyPath) {
        localStorage.removeItem('sendUserList')
        this.activeIndex = key;
      },
      treeChangeFn(flag) {
        this.isChange = flag;
      },
      save() {
        this.$refs.perm && this.$refs.perm.saveTree();
        this.$refs.staff && this.$refs.staff.saveTree();
        this.treeChangeFn(false);
      },
      notSave() {
        window.open(this.pageTo, "_self")
        this.leaveThePageFlag = false
      },
      cancelReturn() {
        this.leaveThePageFlag = false
      },
      saveReturn() {
        this.save()
        this.belongLabelLoading = true
        this.leaveThePageFlag = false
        setTimeout(() => {
          window.open(this.pageTo, "_self")
        }, 1000);
      },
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
    left: 0;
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

  .jumpBtn {
    margin-left: 10px !important;
  }

  .el-menu.el-menu--horizontal {
    border: none;
  }

  .el-menu--horizontal>.el-menu-item {
    font-size: 14px;
    font-family: MicrosoftYaHei;
    color: #666666;
  }

  .el-menu--horizontal>.el-menu-item.is-active {
    border-color: transparent;
    font-size: 14px;
    font-family: MicrosoftYaHei, MicrosoftYaHei;
    font-weight: bold;
    color: #FF7200;
  }
</style>