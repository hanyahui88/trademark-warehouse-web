<template>
  <div id="uploadOrderFile">
    <div class="uploadTransfereeDocs" v-if="uploadType == 1">
      <upload-certificate></upload-certificate>
    </div>
    <div class="uploadCertificate" v-if="uploadType == 2">
      <upload-transfereedocs :limit="100"></upload-transfereedocs>
    </div>
    <div class="uploadAppReceipt" v-if="uploadType == 3">
      <upload-transfereedocs :limit="100"></upload-transfereedocs>
    </div>
    <div class="uploadAppReceipt" v-if="uploadType == 4||uploadType == 5">
      <upload-transfereedocs ref="paymentVoucher" :limit="1"></upload-transfereedocs>
    </div>
    <div class="section bottom">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" @click="save">保存</el-button>
    </div>
  </div>
</template>

<script>
  import {
    savePayOrderFile
  } from '@/apis/trademarkSales/consultMag';
  import uploadCertificate from './components/uploadCertificate.vue'
  import uploadTransfereedocs from './components/uploadTransfereeDocs.vue'
  export default {
    name: '',
    props: {
      uploadType: {
        type: Number,
        default: 1
      },
      uploadRow: {
        type: Object,
        default: () => {}
      }
    },
    components: {
      uploadCertificate,
      uploadTransfereedocs
    },
    data() {
      return {};
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      windowClose() {
        this.$emit('closeDialog')
      },
      save() {
        this.handleSave()
      },
      async handleSave() {
        console.log(this.$refs['paymentVoucher'].fileList);
        console.log(this.uploadRow);
        // await savePayOrderFile({
        //   contractNo: "string",
        //   contractUrl: "string",
        //   contractType: 0,
        //   contractTypeName: "string",
        //   createTime: "LocalDateTime.now()",
        //   orderNo: ""
        // }).then(res => {
        //   if (res.success) {
        //     this.$message.success('保存成功')
        //     this.$emit('closeDialog')
        //   }
        // })
      }
    },
  }
</script>

<style lang='scss' scoped>
  #uploadOrderFile {
    padding-bottom: 70px;

    .uploadAppReceipt {}

    .bottom {
      display: inline-block;
      width: 100%;
      min-height: 34px;
      background-color: #fff;
      padding: 16px 30px;
      margin-top: 10px;
      box-sizing: border-box;
      position: absolute;
      bottom: 0;
      right: 0;
      text-align: right;

      ::v-deep .el-button--default {
        width: 72px;
        height: 32px;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        padding: 8px 20px;
      }

      ::v-deep .el-button--primary {
        width: 72px;
        height: 32px;
        border-radius: 2px;
        padding: 8px 20px;
      }
    }
  }
</style>