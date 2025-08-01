<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="520px"
    top="25vh"
    title="编辑素材"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="line1">
        <span>{{ intClsName }}</span>
        <el-select size="small" style="width: 160px;" v-model="materialCode" placeholder="请选择" @change="changeMaterialCode">
          <el-option
            v-for="item in materialCodeOpts"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue"
          >
          </el-option>
        </el-select>
      </div>
      <div class="line2" v-html="originContent">
      </div>
      <div class="line3">
        <div class="opts">
          <div class="optBtn" :class="{actOpt: updateType == 1}" @click="updateType = 1">
            <img :src="updateType==1 ? require('@/assets/images/trademarkPlan/icon1.png') : require('@/assets/images/trademarkPlan/icon2.png')" alt="" /> 新增</div>
          <div class="optBtn" :class="{actOpt: updateType == 2}" @click="updateType = 2">
            <img :src="updateType==2 ? require('@/assets/images/trademarkPlan/icon3.png') : require('@/assets/images/trademarkPlan/icon4.png')" alt="" /> 删除</div>
        </div>
        <el-input class="ipt" v-model="materialContents" type="textarea" rows="5" :placeholder="materialCode==5 || materialCode==6 ? '多个内容可用回车换行分隔' :'多个内容可用逗号分隔'" resize="none"></el-input>
      </div>

      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" v-preventReClick="2000" type="primary" @click="handleSubmit()">确认</el-button>
      </div>

      
    </div>
  </el-dialog>
</template>
<script>

import { getPlanMaterialList,updatePlanMaterial } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    editType:{
      type: Number,
      default: null
    },
    intCls:{
      type: String,
      default: null
    },
    intClsName:{
      type: String,
      default: null
    },
    editId: {
      type: String,
      default: null
    },
    oldContent:{
      type: String,
      default: null
    }
  },
  data() {
    return {
      loading: false,
      showRemark: false,

      materialCodeOpts: [
        {dictLabel: '单字', dictValue: 1},
        {dictLabel: '词汇', dictValue: 2},
        {dictLabel: '品牌', dictValue: 3},
        {dictLabel: '单词', dictValue: 4},
        {dictLabel: '广告语', dictValue: 5},
        {dictLabel: '其他', dictValue: 6},
      ],
      editIdStr: '',
      originContent: '',
      materialsList: [],
      materialCode: null,
      materialContents: '',
      updateType: 1, 
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        this.materialCode = this.editType;
        this.editIdStr = this.editId;
        this.originContent = this.oldContent;
        this.getMaterialsList();
      }
    }
  },
  methods: {
    async getMaterialsList(){
      this.loading = true;
      let res = await getPlanMaterialList({intCls: this.intCls});
      this.loading = false;
      if(res.code == '00000'){
        this.materialsList = res.data;
      } else {
        this.materialsList = [];
      }
    },
    changeMaterialCode(){
      this.originContent = this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == this.materialCode)[0]?.materialContent || "";
      this.editIdStr = this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == this.materialCode)[0]?.idStr || "";
    },
    handleSubmit(){
      if(!this.materialContents || this.materialContents.trim() == ''){
        return this.$message.warning('请输入内容');
      }
      this.loading = true;
      let content = null;
      if(this.materialCode == 5 || this.materialCode == 6){
        content = this.materialContents.split('\n')
              .map(item => item.trim())
              .filter(item => item);
      } else {
        content = this.materialContents.split(',')
              .flatMap(item => item.split('，'))
              .map(item => item.trim())
              .filter(item => item);
      }
      
      console.log(content);
      this.loading = true;
      updatePlanMaterial({ idStr: this.editIdStr, intCls: Number(this.intCls), materialCode: this.materialCode, materialContents: content, updateType: this.updateType}).then(res=>{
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
      this.editIdStr = '';
      this.originContent = '';
      this.materialsList = [];
      this.materialCode = null;
      this.materialContents = '';
      this.updateType = 1;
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
      padding-left: 10px;
    }
    .el-select{
      width: 160px;
    }
  }
  .line2{
    width: 100%;
    height: 172px;
    background: #FAFAFA;
    border-radius: 4px;
    padding: 10px;
    box-sizing: border-box;
    overflow: auto;
    font-weight: 400;
    font-size: 12px;
    color: #333333;
    line-height: 22px;
    margin-bottom: 12px;
    overflow-wrap: break-word;
    word-break: break-word;
  }
  .line3{
    display: flex;
    padding: 0 10px;
    box-sizing: border-box;
    width: 100%;
    .opts{
      width: 80px;
      margin-right: 10px;
      .optBtn{
        width: 80px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #FAFAFA;
        border-radius: 2px;
        border: 1px solid #E4E4E4;
        font-weight: 400;
        font-size: 12px;
        color: #666666;
        margin-bottom: 12px;
        cursor: pointer;
        img{
          width: 14px;
          height: 14px;
          margin-right: 4px;
        }
      }
      .actOpt{
        background: rgba(255,114,0,0.1);
        border-radius: 2px;
        border: 1px solid #FF7200;
        color: #FF7200;
      }
    }
    .ipt{
      width: calc(100% - 90px);
      font-size: 12px;
      line-height: 22px;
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