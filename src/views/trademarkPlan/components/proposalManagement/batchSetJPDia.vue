<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    title="设置精品提案"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem fs">
        <div class="con">
          <el-input v-model="otherIpt" type="textarea" rows="5" placeholder="请输入提案编号，多个用逗号或回车分隔，单次支持50个编号..." resize="none"></el-input>
        </div>
      </div>
      <div class="lineItem">
        <el-radio-group v-model="jpType">
          <el-radio :label="1">设置精品</el-radio>
          <el-radio :label="0">取消精品</el-radio>
        </el-radio-group>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { updateProposalBoutique  } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      loading: false,
      showRemark: false,
      otherIpt: '',
      jpType: 1,
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
    }
  },
  methods: {
    handleSubmit(){
      if(!this.otherIpt){
        this.$message.warning('请输入提案编号');
        return
      }
      let trimmedInput = this.otherIpt.trim();
      let resultArray = trimmedInput.split(/[\n,，]+/);
      resultArray = resultArray.filter(item => item !== '');
      console.log(resultArray)
      if(resultArray.length>50){
        this.$message.warning('最多支持50个提案编号');
        return
      }
      this.loading = true;
      updateProposalBoutique({ boutiqueStatus: this.jpType, proposalNo: resultArray.join(',')}).then(res=>{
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
      this.jpType = 1;
      this.otherIpt = '';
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
    padding: 12px 20px 12px;
  }
  ::v-deep .el-dialog__body {
    padding-top: 15px;
  }
  

  .fs{
    align-items: flex-start !important;
  }
  .lineItem{
    display: flex;
    align-items: center;
    line-height: 32px;
    margin-bottom: 15px;
    .label{
      font-size: 12px;
      font-weight: 400;
      color: #666666;
      width: 90px;
      &.required::after{
        content: '*';
        color: #f56c6c;
      }
    }
    .con{
      flex: 1 ;
      font-size: 12px;
      font-weight: 400;
      color: #222222;
    }
  }
  .footer{
    text-align: right;
    margin-top: 15px;
    .btn{
      width: 80px;
      font-size: 14px;
    }
  }
}
</style>