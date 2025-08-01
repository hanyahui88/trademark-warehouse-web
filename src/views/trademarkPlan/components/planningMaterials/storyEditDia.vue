<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="520px"
    top="25vh"
    :title="idStr?'编辑品牌故事':'新增品牌故事'"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="line1">
        <span>{{ intClsName }}</span>
      </div>
      <div class="line2">
        <el-input class="ipt" v-model="materialContent" type="textarea" rows="12" placeholder="请输入品牌故事..." resize="none"></el-input>
      </div>

      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { saveMaterialBrandStory } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    editStoryInfo:{
      type: Object,
      default: () => {
        return null;
      }
    },
    intCls:{
      type: String,
      default: null
    },
    intClsName:{
      type: String,
      default: null
    },
  },
  data() {
    return {
      loading: false,
      showRemark: false,

      idStr: '',
      materialContent: '',
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        if(this.editStoryInfo){
          this.idStr = this.editStoryInfo.idStr;
          this.materialContent = this.editStoryInfo.materialContent;
        } else {
          this.idStr = '';
          this.materialContent = '';
        }
      }
    }
  },
  methods: {
    handleSubmit(){
      if(!this.materialContent){
        return this.$message.warning('请输入品牌故事');
      }
      this.loading = true;
      saveMaterialBrandStory({ idStr: this.idStr, materialContent: this.materialContent, intCls: Number(this.intCls)}).then(res=>{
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
    padding-top: 16px;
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

  .line1{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    span{
      font-weight: 500;
      font-size: 14px;
      color: #333333;
    }
  }
  .ipt{
    font-size: 12px;
    line-height: 22px;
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