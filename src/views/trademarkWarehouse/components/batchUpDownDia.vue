<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    title="批量下架"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem">
        <div class="label">下架总量：</div>
        <div class="con">{{ idStrList.length }}</div>
      </div>
      <div class="lineItem">
        <div class="label required">下架原因：</div>
        <div class="con">
          <el-select v-model="reason" placeholder="请选择下架原因" size="small" class="selectWra">
            <el-option v-for="item in reasonOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
        </div>
      </div>
      <div class="lineItem fs">
        <div class="label">备注说明：</div>
        <div class="con">
          <el-input v-model="otherIpt" type="textarea" rows="3" placeholder="请输入，100字以内" maxlength="100" show-word-limit resize="none"></el-input>
        </div>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { brandUpOrDown } from '@/apis/trademarkWarehouse/trademarkWarehouse';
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
  },
  data() {
    return {
      loading: false,
      showRemark: false,
      otherIpt: '',
      reason: '',
      reasonOpts: [
        {dictLabel: '请选择下架原因',dictValue: ''},
        {dictLabel: '交易成功',dictValue: '交易成功'},
        {dictLabel: '官方核准转让',dictValue: '官方核准转让'},
        {dictLabel: '主体有风险',dictValue: '主体有风险'},
        {dictLabel: '商标被异议',dictValue: '商标被异议'},
        {dictLabel: '商标被撤三',dictValue: '商标被撤三'},
        {dictLabel: '其它',dictValue: '其它'}
      ],
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
    }
  },
  methods: {
    handleSubmit(){
      if(!this.reason){
        this.$message.warning('请选择下架原因');
        return
      }
      this.loading = true;
      brandUpOrDown({idStrList: this.idStrList, status: 0, reason: this.reason, remark: this.otherIpt}).then(res=>{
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
  ::v-deep .el-dialog__body {
    padding-top: 10px;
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


  .fs{
    align-items: flex-start !important;
  }
  .lineItem{
    display: flex;
    align-items: center;
    line-height: 32px;
    margin-bottom: 10px;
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
    .selectWra{
      width: 290px;
      &::v-deep .el-input__inner{
        height: 28px;
        line-height: 28px;
        font-size: 12px !important;
      }
      &::v-deep .el-select__caret {
        &::before{
          content: '';
        }
        background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png'); /* 替换为自定义图标的路径 */
        background-size: 12px;
        background-repeat: no-repeat;
        background-position: center;
      }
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