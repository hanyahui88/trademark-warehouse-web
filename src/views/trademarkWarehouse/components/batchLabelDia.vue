<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="400px"
    top="25vh"
    title="添加商标标签"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem">
        <div class="label">商标总量：</div>
        <div class="con">{{ idStrList.length }}</div>
      </div>
      <div class="lineItem fs">
        <div class="label required">添加标签：</div>
        <div class="con lnWra">
          <el-select v-model="selLnArr" class="mySel" size="small" multiple collapse-tags filterable placeholder="标签关键字" :filter-method="lnFilterMethod">
            <el-option
              v-for="item in labelNameOpts"
              :key="item.idStr"
              :label="item.dictLabel"
              :value="item.dictValue"
              :title="item.dictLabel"
              class="historyConditionOpt"
              style="width: 200px;"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="line"></div>
      <div class="lineItem bw">
        <div class="label">已选：</div>
        <div class="del" @click="delAll()"> <img src="@/assets/images/trademarkWarehouse/icon-shanchu.png" alt="" /> 删除</div>
      </div>
      <div class="lineItem fs">
        <div class="selectLnCon">
          <span v-for="(sel,index) in selTmpList" :key="sel.dictValue" class="selLnItem">
            <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
            <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)" alt="" />
          </span>
        </div>
      </div>
      <div class="footer">
        <div class="tip"><img src="@/assets/images/trademarkWarehouse/icon-tishi.png" alt="" /> 批量添加商标标签单次最多12个</div>
        <div>
          <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
          <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { getBaseLabelList, addLabel } from '@/apis/trademarkWarehouse/trademarkWarehouse';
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
    cls: {
      type: String,
      default: ''
    },
  },
  data() {
    return {
      loading: false,
      showRemark: false,
      labelNameOpts: [],
      dcLabelNameOpts: [],
      selLnArr: [],
      selTmpList: [],
    }
  },
  watch: {
    selLnArr: {
      handler(newVal, oldVal) {
        this.selTmpList = [];
        if (newVal.length > 0) {
          newVal.forEach(val=>{
            this.labelNameOpts.forEach(ln=>{
              if(val == ln.dictValue){
                this.selTmpList.push(ln);
              }
            })
          })
          this.$forceUpdate();
        }
      },
      deep: true
    },
    showVisible(val) {
      var that = this;
      this.showRemark = val;
      if(val){
        that.labelNameOpts = [];
        this.dcLabelNameOpts = that.labelNameOpts;
        let cls = this.cls;
        if(cls.length == 1){
          cls = '0' + cls;
        }
        getBaseLabelList({pageNo: 1, pageSize: 999, brandCategoryNum: cls}).then(res=>{
          let arr = res.data.records;
          arr.forEach(item =>{
            that.labelNameOpts.push({
              dictLabel: item.name,
              dictValue: item.idStr
            })
          })
          this.dcLabelNameOpts = that.labelNameOpts;
        })
      }
    }
  },
  methods: {

    delLnItem(item,index){
      this.selTmpList.splice(index, 1);
      this.selLnArr.splice(this.selLnArr.indexOf(item.dictValue), 1);
    },
    delAll(){
      this.selTmpList = [];
      this.selLnArr = [];
    },

    lnFilterMethod(query){
      if (query) { //query存在
        this.labelNameOpts = this.dcLabelNameOpts.filter((item) => {
          if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
            return true
          }
        })
      } else {
        this.labelNameOpts = this.dcLabelNameOpts;
      }
    },
    handleSubmit(){
      if(this.selLnArr.length==0){
        this.$message.warning('请选择要添加的标签');
        return
      }
      if(this.selLnArr.length > 12){
        this.$message.warning('批量添加商标标签单次最多12个');
        return
      }
      this.loading = true;
      addLabel({idStrList: this.idStrList, labelIds: this.selLnArr}).then(res=>{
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
      this.labelNameOpts = [];
      this.dcLabelNameOpts = [];
      this.selLnArr = [];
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
  .bw{
    justify-content: space-between !important;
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
    .del{
      display: flex;
      align-items: center;
      font-size: 12px;
      font-weight: 400;
      color: #FF6655;
      cursor: pointer;
      img{
        width: 12px;
        margin-right: 3px;
      }
    }
  }
  .line{
    width: 100%;
    height: 1px;
    background: #E5E5E5;
    margin: 20px 0 10px;
  }
  .lnWra{
    .mySel{
      width: 270px;
    }
  }
  .selectLnCon{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    .selLnItem{
      width: 82px;
      height: 24px;
      line-height: 24px;
      background: #FFF7F1;
      border-radius: 2px;
      border: 1px solid #FFD0A9;
      margin-right: 8px;
      margin-bottom: 8px;
      text-align: center;
      font-size: 12px;
      font-weight: 400;
      color: #FF7200;

      padding: 0 6px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      &:nth-child(4n){
        margin-right: 0;
      }
      .itm{
        display: inline-block;
        width: 60px;
        font-weight: 400;
        color: #FF7200;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      img{
        width: 8px;
        height: 8px;
        cursor: pointer;
      }
    }
  }
  .footer{
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
    .tip{
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #999999;
      display: flex;
      align-items: center;
      img{
        width: 12px;
        margin-right: 5px;
      }
    }
    .btn{
      width: 80px;
      font-size: 14px;
    }
  }
}
</style>