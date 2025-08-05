<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="380px"
    top="25vh"
    :show-close="false"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="line1"><img src="@/assets/images/trademarkPlan/icon-tishi-full.png" alt="" /> {{activeTab == 1 ? '提交' : '完成'}}选名数量：{{ idStrList.length }}</div>
      <div class="line2">{{ tipInfo }}</div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { batchSubmit  } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    idStrList: {
      type: Array,
      default: () => {
        return [];
      }
    },
    activeTab: {
      type: String || Number,
      default: null
    }
  },
  data() {
    return {
      tipInfo: '',
      loading: false,
      showRemark: false,
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        if(this.activeTab==1){
          this.tipInfo = '确认提交后，将进入待初选环节，确认提交？';
        } else if(this.activeTab == 15){
          this.tipInfo = '确认提交后，选名结束，确认提交？';
        }
      }
    }
  },
  methods: {
    handleSubmit(){
      this.loading = true;
      batchSubmit({idStrList: this.idStrList, planningStatus: this.activeTab}).then(res=>{
        this.loading = false;
        if(res.code=='00000'){
          this.$message.success('操作成功');
          this.handleCloseDialog();
          this.$emit('updateSuccess');
        } 
      })
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.$emit('closeDialog');
    },
    
  }
}
</script>
<style lang="scss" scoped>
.dialogWrapper {
  color: #222;
  font-family: MicrosoftYaHei !important;
  ::v-deep .el-dialog__title {
    font-weight: bold;
    font-size: $font-size-medium-x;
  }
  ::v-deep .el-dialog__header {
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
    border-radius: 2px 2px 0px 0px;
    font-size: 16px;
    font-weight: bold;
    color: #222222;
    line-height: 20px;
    padding: 0;
  }
  ::v-deep .el-dialog__body {
    padding: 40px 20px 20px 44px;
  }
  .line1{
    display: flex;
    align-items: center;
    font-family: MicrosoftYaHei;
    font-size: 14px;
    color: #222222;
    line-height: 20px;
    img{
      width: 16px;
      height: 16px;
      margin-right: 12px;
    }
  }
  .line2{
    font-family: MicrosoftYaHei;
    font-size: 12px;
    color: #666666;
    line-height: 20px;
    margin-top: 8px;
    padding-left: 28px;
  }
  .footer{
    text-align: right;
    margin-top: 40px;
    .btn{
      width: 80px;
      font-size: 14px;
    }
  }
}
</style>