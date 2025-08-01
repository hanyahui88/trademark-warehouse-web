<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="420px"
    top="25vh"
    :title="batchType=='attr' ?'分配商标属性':'分配商标仓库'"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="lineItem">
        <div class="label">分配总量：</div>
        <div class="con">{{ idStrList.length }}</div>
      </div>
      <div class="lineItem fs">
        <div class="label required">{{ batchType=='attr' ? '商标属性' : '分配仓库' }}：</div>
        <div class="con">
          <el-select v-model="selectId" :placeholder="batchType=='attr' ? '请选择商标属性' : '请选择分配仓库'" size="small" class="selectWra">
            <el-option v-for="item in opts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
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

import { getBaseAttrList, getBaseStoreList, addAttr, addStore } from '@/apis/trademarkWarehouse/trademarkWarehouse';
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    batchType: {
      type: String,
      default: ''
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
      opts: [],
      selectId: ''
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        this.getOpts();
      }
    }
  },
  methods: {
    getOpts(){
      var that= this;
      that.opts = [];
      if(this.batchType == 'attr'){
        getBaseAttrList({pageNo: 1, pageSize: 999}).then(res=>{
          if(res.code=='00000'){
            res.data.records.forEach(item =>{
              if(item.status){
                that.opts.push({
                  dictLabel: item.name,
                  dictValue: item.idStr
                })
              }
            })
            that.opts.unshift({ dictValue: null, dictLabel: '请选择' })
          } else {
            this.opts = []
          }
        })
      } else {
        getBaseStoreList({pageNo: 1, pageSize: 999}).then(res=>{
          if(res.code=='00000'){
            res.data.records.forEach(item =>{
              that.opts.push({
                dictLabel: item.name,
                dictValue: item.idStr
              })
            })
            that.opts.unshift({ dictValue: null, dictLabel: '请选择' })
          } else {
            this.opts = []
          }
        })
      }
    },
    handleSubmit(){
      if(!this.selectId){
        this.batchType == 'attr' ? this.$message.warning('请选择商标属性') : this.$message.warning('请选择所属仓库');
        return
      }
      this.loading = true;
      if(this.batchType == 'attr'){
        addAttr({idStrList: this.idStrList, attrId: this.selectId}).then(res=>{
          this.loading = false;
          if(res.code=='00000'){
            this.$message.success('操作成功');
            this.handleCloseDialog();
            this.$emit('updateSuccess');
          } 
        })
      } else {
        addStore({idStrList: this.idStrList, storeId: this.selectId}).then(res=>{
          this.loading = false;
          if(res.code=='00000'){
            this.$message.success('操作成功');
            this.handleCloseDialog();
            this.$emit('updateSuccess');
          } 
        })
      }

    },
    // 关闭弹窗
    handleCloseDialog() {
      this.selectId = '';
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