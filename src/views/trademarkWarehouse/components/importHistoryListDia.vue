<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    title="商标备注"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
  2323233333
  </el-dialog>
</template>

<script>
  export default {
    name: '',
    props: {
      diaVisible: {
        type: Boolean,
        default: false
      },
    },
    components: {},
    data() {
      return {
        showRemark: false,
        loading: false,
      };
    },
    computed: {},
    watch: {
      diaVisible(val) {
        console.log("🚀 ~ diaVisible ~ val:", val)
        this.showRemark = val;
        if(val){
          // this.getDownloadTemplateFile();
        }
      }
    },
    created() {},
    mounted() {},
    methods: {
      // 关闭弹窗
      handleCloseDialog() {
        // this.$emit('closeUploadDialog');
        this.showRemark = false;
      },
    },
  }
</script>

<style lang='scss' scoped>
  #importHistoryList {}
</style>