<template>
  <div id="uploadOrderFile" v-loading="loading">
    <div class="uploadTransfereeDocs" v-if="false">
      <upload-certificate></upload-certificate>
    </div>
    <div class="uploadCertificate" v-if="false">
      <upload-transfereedocs :limit="100"></upload-transfereedocs>
    </div>
    <div class="uploadAppReceipt" v-if="false">
      <upload-transfereedocs :limit="100"></upload-transfereedocs>
    </div>
    <div class="uploadAppReceipt">
      <upload-transfereedocs ref="paymentVoucher" :upload-type="uploadType" :upload-id="uploadId" :upload-row="uploadRow" :limit="1"></upload-transfereedocs>
    </div>
    <div class="section bottom">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" v-preventReClick="2000" @click="save">保存</el-button>
    </div>
  </div>
</template>

<script>
  import {
    savePayOrderFile
  } from '@/apis/trademarkSales/consultMag';
  import {
    saveOneContractFile
  } from '@/apis/trademarkSales/contractMag';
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
      },
      uploadId: {
        type: String,
        default: ''
      }
    },
    components: {
      uploadCertificate,
      uploadTransfereedocs
    },
    data() {
      return {
        uploadTypeMap: {
          110: '首款付款凭证',
          115: '尾款付款凭证',
          125: '全款付款凭证',
          25: '商标转让协议',
          45: '商标公证书',
          85: '商标转让申请受理通知书',
          130: '申请回执',
        },
        loading: false,
      };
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
        this.loading = true
        let params = {
          id: this.uploadId || null,
          contractNo: this.uploadRow.contractNo,
          contractType: this.uploadType,
          contractUrl: this.$refs['paymentVoucher'].fileList[0].fileUrl,
          contractTypeName: this.uploadTypeMap[this.uploadType],
          roleType: 1,
          paymentTime: this.$refs['paymentVoucher'].dateSelect,
        }
        if (this.uploadType == 110) {
          params['orderNo'] = this.uploadRow.items[0].orderNo
        } else if (this.uploadType == 115) {
          params['orderNo'] = this.uploadRow.items[1].orderNo
        } else if (this.uploadType == 125) {
          params['orderNo'] = this.uploadRow.items[0].orderNo
        }
        await saveOneContractFile(params).then(res => {
          this.loading = false
          if (res.success) {
            this.$message.success('保存成功')
            this.$emit('closeDialog')
          }
        })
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
      ::v-deep .el-button--default:hover {
        border-color: #ffdcc0;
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