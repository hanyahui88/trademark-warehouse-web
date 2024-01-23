<template>
  <el-dialog
    v-loading="loading"
    :visible.sync="showRemark"
    width="400px"
    top="25vh"
    title="商标备注"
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
          <el-select v-model="selLnArr" size="small" multiple collapse-tags filterable placeholder="标签关键字" :filter-method="lnFilterMethod">
            <el-option
              v-for="item in labelNameOpts"
              :key="item.dictLabel"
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
      <div class="lineItem fs">
        <div class="label">已选：</div>
        <div class="con">
          <div class="selectLnCon">
            <span v-for="(sel,index) in selTmpList" :key="sel.dictValue" class="selLnItem">
              <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
              <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)" alt="" />
            </span>
          </div>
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

import { getBaseLabelList } from '@/apis/trademarkWarehouse/trademarkWarehouse';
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
      labelNameOpts: [],
      dcLabelNameOpts: [],
      selLnArr: [],
      selTmpList: [],
    }
  },
  watch: {
    selLnArr: {
      handler(newVal, oldVal) {
        console.log(newVal);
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

        let arr = [
          {idStr: '1', name: '家电厨卫'},
          {idStr: '2', name: '水产食品'},
          {idStr: '3', name: '客家菜'},
          {idStr: '4', name: '农家菜'},
          {idStr: '5', name: '茶餐厅'},
          {idStr: '6', name: '川菜'},
          {idStr: '7', name: '粤菜'},
          {idStr: '8', name: '卤菜'},
          {idStr: '9', name: '烤肉'},
          {idStr: '10', name: '烤鱼'},
          {idStr: '11', name: '倒三角'},
          {idStr: '12', name: '大数据'},
        ]
        arr.forEach(item =>{
          that.labelNameOpts.push({
            dictLabel: item.name,
            dictValue: item.idStr,
            active: false
          })
        })
        this.dcLabelNameOpts = that.labelNameOpts;
        return
        // getBaseLabelList({pageNo: 1, pageSize: 999}).then(res=>{
        //   let arr = res.data.records;
        //   arr.forEach(item =>{
        //     that.labelNameOpts.push({
        //       dictLabel: item.name,
        //       dictValue: item.idStr,
        //       active: false
        //     })
        //   })
        //   this.dcLabelNameOpts = that.labelNameOpts;
        // })
      }
    }
  },
  methods: {
    
    delLnItem(item,index){
      this.selTmpList.splice(index, 1);
      this.selLnArr.splice(this.selLnArr.indexOf(item.dictValue), 1);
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
      let labelIds = this.selLnArr.map(item => item.dictValue);
      this.loading = true;
      brandUpOrDown({idStrList: this.idStrList, labelIds: labelIds}).then(res=>{
        this.loading = false;
        if(res.code=='00000'){
          this.$message.success('操作成功');
          this.handleCloseDialog();
          this.$emit('updateSuccess');
        } else {
          this.$message.error(res.msg);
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
  ::v-deep .el-dialog__title {
    font-weight: bold;
    font-size: $font-size-medium-x;
  }
  ::v-deep .el-dialog__body {
    padding-top: 10px;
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
      font-family: SourceHanSansSC, SourceHanSansSC;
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
      font-family: SourceHanSansSC, SourceHanSansSC;
      font-weight: 400;
      color: #222222;
    }
  }
  .lnWra{
    .lnIptWr{
      width: 270px;
      .icon-search{
        width: 14px;
        height: 14px;
        position: relative;
        top: 4px;
      }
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
      font-family: PingFangSC, PingFang SC;
      font-weight: 400;
      color: #FF7200;
      
      padding: 0 6px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      &:nth-child(3n){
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
    text-align: right;
    margin-top: 15px;
    .btn{
      width: 80px;
    }
  }
}
</style>