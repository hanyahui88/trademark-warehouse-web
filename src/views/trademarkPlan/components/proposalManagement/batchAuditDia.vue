<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    :title="activeTabName+'提案'"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem fs">
        <div class="label">{{activeTabName}}提案：</div>
        <div class="con mulEllipse" :title="checkedInfoList.join('、')">{{ checkedInfoList.join('、') }}</div>
      </div>
      <div class="lineItem">
        <div class="label">审核状态：</div>
        <div class="con">
          <el-radio-group v-model="auditType">
            <el-radio :label="1">通过</el-radio>
            <el-radio :label="2">不通过</el-radio>
          </el-radio-group>
        </div>
      </div>
      <div class="lineItem" v-if="auditType == 2">
        <div class="label">不通过原因：</div>
        <div class="con">
          <el-select v-model="reason" placeholder="请选择未通过原因" size="small" class="selectWra">
            <el-option v-for="item in reasonOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
        </div>
      </div>
      <div class="lineItem fs" v-if="auditType == 2 && reason == '99'">
        <div class="label">备注说明：</div>
        <div class="con">
          <el-input v-model="otherIpt" type="textarea" rows="3" placeholder="请输入，100字以内" maxlength="100" show-word-limit resize="none"></el-input>
        </div>
      </div>
      
      <div class="tip">
        <div class="t1"><img src="@/assets/images/trademarkPlan/icon-tishi.png" alt="" /> 说明：</div>
        <div class="t2">通过后，提案将进入{{activeTabName == '初选' ? '终选' : '完善'}}环节</div>
        <div class="t2">未通过，提案默认放入回收站，可说明原因，便于及时改进</div>
      </div>

      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>

      
    </div>
  </el-dialog>
</template>
<script>

import { batchAudit  } from "@/apis/trademarkPlan/trademarkPlan";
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
    },
    checkedInfoList: {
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
      activeTabName: '',

      auditType: 1,
      otherIpt: '',
      reason: '',
      reasonOpts: [
        {dictLabel: '请选择未通过原因',dictValue: ''},
        {dictLabel: '字词搭配过于繁琐/复杂 ',dictValue: '1'},
        {dictLabel: '读音不够顺口',dictValue: '2'},
        {dictLabel: '含义冗杂/不明确/难以理解',dictValue: '3'},
        {dictLabel: '跟品类/行业贴合度不高',dictValue: '4'},
        {dictLabel: '过于拼凑/臆造',dictValue: '5'},
        {dictLabel: '缺乏创意/亮点',dictValue: '6'},
        {dictLabel: '含有高风险字词',dictValue: '7'},
        {dictLabel: '整体显著性不强',dictValue: '8'},
        {dictLabel: '类型/字眼同质化',dictValue: '9'},
        {dictLabel: '其它',dictValue: '99'}
      ],
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        if(this.activeTab==5){
          this.activeTabName = '初选';
        } else if(this.activeTab == 10){
          this.activeTabName = '终选';
        }
      }
    }
  },
  methods: {
    handleSubmit(){
      if(this.auditType==2 && !this.reason){
        this.$message.warning('请选择未通过原因');
        return
      }
      if(this.reason && this.reason == '99' && !this.otherIpt){
        this.$message.warning('请输入备注说明');
        return;
      }
      this.loading = true;
      batchAudit({planningStatus: this.activeTab, idStrList: this.idStrList, auditStatus: this.auditType, auditReason: this.auditType==2 ? this.reason : '', auditReasonDescribe: this.auditType==2 ? this.otherIpt : '' }).then(res=>{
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
      this.auditType = 1;
      this.otherIpt = '';
      this.reason = '';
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
    padding: 0 10px;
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
      width: 100%;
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
  .mulEllipse{
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2; /* 限制显示的行数 */
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .footer{
    text-align: right;
    margin-top: 15px;
    .btn{
      width: 80px;
      font-size: 14px;
    }
  }
  .tip{
    background: #f8f8f8;
    margin-top: 20px;
    font-weight: 400;
    font-size: 12px;
    color: #666666;
    line-height: 18px;
    padding: 10px;
    .t1{
      color: #FF7200;
      display: flex;
      align-items: center;
      line-height: 20px;
      img{
        width: 14px;
        height: 14px;
        margin-right: 2px;
      }
    }
    .t2{
      padding-left: 16px;
    }
  }
}
</style>