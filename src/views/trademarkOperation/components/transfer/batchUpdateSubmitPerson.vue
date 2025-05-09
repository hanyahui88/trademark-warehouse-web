<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    title="分配递交人员"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem fs">
        <div class="label">分配总量：</div>
        <div class="con mulEllipse">{{ idStrList.length }}</div>
      </div>
      
      <div class="lineItem">
        <div class="label">递交人员：</div>
        <div class="con">
          <el-select v-model="deliveryUserIdStr" placeholder="请选择递交人员" size="small" class="selectWra">
            <el-option v-for="item in deliveryUserOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
        </div>
      </div>

      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { brandNotarizationSubmitPerson } from "@/apis/trademarkOperation/trademarkOperation";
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

      deliveryUserIdStr: '',
      deliveryUserOpts: [
        {dictLabel: '请选择递交人员',dictValue: ''},
        {dictLabel: '字词搭配过于繁琐/复杂 ',dictValue: '1'},
        {dictLabel: '读音不够顺口',dictValue: '2'},
        {dictLabel: '含义冗杂/不明确/难以理解',dictValue: '3'},
        {dictLabel: '跟品类/行业贴合度不高',dictValue: '4'},
        {dictLabel: '过于拼凑/臆造',dictValue: '5'},
        {dictLabel: '缺乏创意/亮点',dictValue: '6'},
        {dictLabel: '含有高风险字词',dictValue: '7'},
        {dictLabel: '整体显著性不强',dictValue: '8'},
        {dictLabel: '其它',dictValue: '99'}
      ],
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        // TODO 获取递交人员列表
      }
    }
  },
  methods: {
    handleSubmit(){
      if(!this.reason){
        this.$message.warning('请选择递交人员');
        return
      }
      this.loading = true;
      brandNotarizationSubmitPerson({ids: this.idStrList, deliveryUserIdStr: this.deliveryUserIdStr}).then(res=>{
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
      this.deliveryUserIdStr = '';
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
}
</style>