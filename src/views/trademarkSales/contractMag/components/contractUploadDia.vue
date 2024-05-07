<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="480px" top="20vh"
    title="上传合同" :show-close="true" :append-to-body="false"
    :close-on-click-modal="false" class="dialogWrapper" @close="handleCloseDialog">
    <div class="dialogContent">
      
      <div class="footer">
        <div>
          <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
          <el-button class="btn" size="small" type="primary" @click="handleSave()">保存</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import { sysDict } from '@/apis/common/common';
import { getConsultById, followUpFeedback } from '@/apis/trademarkSales/consultMag';

export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    currentInfo: {
      type: Object,
      default: () => {}
    },
  },
  components: {
    
  },
  data(){
    return {
      loading: false,
      showRemark: false,
      
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        
      }
    }
  },
  methods: {
    
    // 保存
    handleSave() {
      
      if(!this.followContent){
        this.$message.error('请输入跟进内容');
        return;
      }
      let params = {
        
      };
      this.loading = true;
      followUpFeedback(params).then(res=>{
        this.loading = false;
        if(res.code=='00000'){
          this.$message.success('操作成功');
          this.$emit('updateSuccess');
          this.handleCloseDialog();
        }
      })
    },
    
    // 关闭弹窗
    handleCloseDialog() {
      this.$emit('closeDialog');
    },
  },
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
    padding: 0;
    box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
  }
  ::v-deep .el-dialog__header{
    padding: 16px 20px 12px;
    box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
  }
  .dialogContent{
    padding: 24px 30px;
    box-sizing: border-box;
    background: #fff;
    .footer {
      text-align: right;
      margin-top: 50px;
      .btn {
        width: 100px;
        font-size: 14px;
      }
    }
  }
}

</style>
<style lang="scss">
.custom-calendar-icon {
  background-image: url('@/assets/images/tradeMarkSales/icon-calendar.png');
  background-size: cover;
  width: 20px;
  height: 20px;
}
</style>