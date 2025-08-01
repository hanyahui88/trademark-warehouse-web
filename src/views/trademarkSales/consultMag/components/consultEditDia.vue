<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="860px" top="10vh"
    title="跟进反馈" :show-close="true" :append-to-body="false"
    :close-on-click-modal="false" class="dialogWrapper" @close="handleCloseDialog">
    <div class="dialogContent">
      <div class="feedbackInfo">
        <div class="topTit">跟进反馈</div>
        <div class="feedbackInfoCon">
          <div class="lineItem">
            <div class="label required">跟进日期：</div>
            <el-date-picker v-model="followTime" class="norIpt dateWra" type="date" :clearable="false" size="small" value-format="yyyy-MM-dd" placeholder="选择日期" :picker-options="pickerOptions" @change="hideErrTip()"></el-date-picker>
          </div>
          <div class="lineItem">
            <div class="label required">购买意愿：</div>
            <el-select v-model="buyIdea" class="norIpt" placeholder="请选择" size="small">
              <el-option v-for="item in purchaseIntentionOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue" @change="hideErrTip()"></el-option>
            </el-select>
          </div>
        </div>
        <div class="lineItemFull">
          <div class="label required">跟进内容：</div>
          <el-input v-model="followContent" type="textarea" class="mulIpt" rows="3" size="small" placeholder="请输入，200字以内" maxlength="200" show-word-limit resize="none" @blur="hideErrTip()"></el-input>
        </div>
      </div>
      <div class="feedbackBrand">
        <div class="topTit">跟进商标</div>
        <div class="brandWra">
          <div class="brandItem" v-for="(brandItem, index) in brandList" :key="index">
            <div class="tmName" :title="brandItem.tmName">{{ brandItem.intCls }} - {{ brandItem.tmName }}</div>
            <el-select v-model="brandItem.consultStage" class="shtIpt" @change="()=>handleBrandStageChange(brandItem)" placeholder="请选择" size="mini">
              <el-option v-for="item in consultStatusOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
            <el-input v-model="brandItem.consultDay" class="shtIpt" :disabled="true" size="mini" placeholder=""> <span slot="suffix" class="suffixP">天</span> </el-input>
          </div>
        </div>
      </div>
      <div class="feedbackNext">
        <div class="topTit">下次跟进</div>
        <div class="feedbackInfoCon">
          <div class="lineItem">
            <div class="label">跟进日期：</div>
            <el-date-picker v-model="nextFollowTime" class="norIpt dateWra" type="date" :clearable="false" size="small" value-format="yyyy-MM-dd" placeholder="选择日期" :picker-options="pickerOptions" @change="hideErrTip()"></el-date-picker>
          </div>
        </div>
        <div class="lineItemFull">
          <div class="label">跟进内容：</div>
          <el-input v-model="nextFollowContent" type="textarea" class="mulIpt" rows="3" size="small" placeholder="请输入，200字以内" maxlength="200" show-word-limit resize="none" @blur="hideErrTip()"></el-input>
        </div>
      </div>
      <div class="feedbackPlan">
        <div class="topTit">最近跟进计划</div>
        <div class="lineItemInfo">
          <div class="label">跟进日期：</div>
          <div class="con">{{ lastFollowDate ? lastFollowDate : '--' }}</div>
        </div>
        <div class="lineItemInfo">
          <div class="label" style="align-self: baseline;">跟进内容：</div>
          <div class="con">{{ lastFollowContent ? lastFollowContent : '--' }}</div>
        </div>
      </div>

      <div v-if="showErrTip" class="errTip">
        <span style="color: #FF4422;font-family: MicrosoftYaHei;font-size: 12px;">{{ regNo }} - {{ tmName }}</span>
        <span style="font-family: MicrosoftYaHei;font-size: 12px;color: #3F3F3F;">{{message}}</span>
      </div>
      
      <div class="footer">
        <div>
          <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
          <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSave()">保存</el-button>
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
    idStr: {
      type: String,
      default: ''
    },
    batchNo: {
      type: String,
      default: ''
    },
  },
  components: {
    
  },
  data(){
    return {
      loading: false,
      showRemark: false,
      purchaseIntentionOpts: [],
      consultStatusOpts: [],

      pickerOptions: {
        iconClass: 'custom-calendar-icon',
        // disabledDate(time) {
        //   // 获取今天的日期
        //   let today = new Date();
        //   today.setHours(0, 0, 0, 0); // 将时分秒毫秒设为0

        //   // 将时间戳转换为日期对象
        //   let date = new Date(time);
        //   date.setHours(0, 0, 0, 0); // 将时分秒毫秒设为0

        //   // 设置最小日期为今天
        //   return date < today;
        // }
      },

      followTime: null,
      buyIdea: null,
      followContent: '',
      brandList: [],
      nextFollowTime: null,
      nextFollowContent: '',

      lastFollowDate: '',
      lastFollowContent: '',

      showErrTip: false,
      regNo: '',
      tmName: '',
      message: '',
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        this.followTime = this.getToday();
        this.getConsultIdea();
        this.getConsultStage();
        this.getDetail();
      }
    }
  },
  methods: {
    getConsultIdea(){
      sysDict({ dictType: "CONSULT_IDEA" }).then(res=>{
        this.purchaseIntentionOpts = res.data;
      })
    },
    getConsultStage(){
      sysDict({ dictType: "CONSULT_STAGE" }).then(res=>{
        this.consultStatusOpts = res.data;
      })
    },
    getDetail(){
      this.loading = true;
      getConsultById({idStr: this.idStr, batchNo: this.batchNo}).then(res=>{
        console.log(res);
        this.loading = false;
        if(res.code=='00000'){
          let bl = res.data.consultBrandList;
          bl.forEach(item => {
            item.consultStage = item.consultStage + '';
          })
          this.brandList = bl;
          this.buyIdea = res.data.buyIdea + '';
          this.lastFollowDate = res.data.lastFollowDate;
          this.lastFollowContent = res.data.lastFollowContent;
        }
      })
    }, 

    getToday(){
      let today = new Date();

      let year = today.getFullYear();
      let month = String(today.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1
      let day = String(today.getDate()).padStart(2, '0');

      let formattedDate = `${year}-${month}-${day}`;
      return formattedDate;
    },
    handleBrandStageChange(item){
      if(item.consultStage==2 || item.consultStage==3){
        this.$set(item, 'consultDay', 2);
      }else{
        this.$set(item, 'consultDay', null);
      }
      this.hideErrTip();
    },

    hideErrTip(){
      this.showErrTip = false;
      this.regNo = '';
      this.tmName = '';
      this.message = '';
    },
    // 保存
    handleSave() {
      if(!this.followTime){
        this.$message.error('请选择跟进日期');
        return;
      }
      if(!this.buyIdea){
        this.$message.error('请选择购买意愿');
        return;
      }
      if(!this.followContent){
        this.$message.error('请输入跟进内容');
        return;
      }
      let params = {
        idStr: this.idStr,
        batchNo: this.batchNo,
        followTime: this.followTime,
        buyIdea: this.buyIdea,
        followContent: this.followContent,
        brandList: this.brandList,
        nextFollowTime: this.nextFollowTime,
        nextFollowContent: this.nextFollowContent,
      };
      this.loading = true;
      followUpFeedback(params).then(res=>{
        this.loading = false;
        if(res.code=='00000'){
          if(res.data.status == 1){
            this.$message.success('操作成功');
            this.$emit('updateSuccess');
            this.handleCloseDialog();
          } else {
            this.showErrTip = true;
            this.regNo = res.data.regNo;
            this.tmName = res.data.tmName;
            this.message = res.data.message;
          }
          
        }
      })
    },
    
    // 关闭弹窗
    handleCloseDialog() {
      this.followTime = null;
      this.buyIdea = null;
      this.followContent = '';
      this.brandList = [];
      this.nextFollowTime = null;
      this.nextFollowContent = '';

      this.lastFollowDate = '';
      this.lastFollowContent = '';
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
    .topTit{
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      font-size: 14px;
      color: #3F3F3F;
      margin-bottom: 16px;
    }
    .feedbackInfoCon{
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .required::before {
      content: "*";
      color: #FF4422;
      font-size: 13px;
      margin-right: 3px;
      vertical-align: middle;
    }
    .lineItem{
      display: flex;
      align-items: center;
      .label{
        flex: 1;
        width: 85px;
        margin-right: 10px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        font-size: 13px;
        color: #666666;
      }
      .norIpt{
        width: 280px;
      }
      .dateWra{
        &::v-deep .el-input__prefix{
          display: none;
        }
        &::v-deep .el-input__inner{
          padding-left: 15px !important;
        }
        &::v-deep .el-input__suffix{
          width: 20px;
          background-image: url('@/assets/images/tradeMarkSales/icon-calendar.png'); /* 替换为自定义图标的路径 */
          background-size: 20px;
          background-repeat: no-repeat;
          background-position: center;
        }
      }
    }
    .lineItemFull{
      display: flex;
      // align-items: center;
      margin-bottom: 24px;
      .label{
        flex: 1;
        width: 85px;
        margin-right: 10px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        font-size: 13px;
        color: #666666;
      }
      .mulIpt{
        width: 705px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        font-size: 13px;
        color: #666666;
        ::v-deep .el-textarea__inner {
          font-family: MicrosoftYaHei !important;
          font-size: 13px !important;
        }
      }
    }
    .brandWra{
      display: flex;
      flex-wrap: wrap;
      max-height: 126px;
      overflow: auto;
      margin-bottom: 8px;
      &::-webkit-scrollbar {
        width: 5px;
        height: 5px;
      }
      &::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 5px;
      }
      &::-webkit-scrollbar-track {
        background-color: #fefefe;
      }
      .brandItem{
        display: flex;
        align-items: center;
        margin-right: 50px;
        margin-bottom: 16px;
        .tmName{
          width: 130px;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #333333;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-right: 15px;
        }
        .shtIpt{
          width: 80px;
          background: #F8F9F9;
          margin-right: 10px;
          position: relative;
          &::v-deep .el-input__inner{
            box-shadow: none !important;
          }
          .suffixP{
            position: relative;
            top: -2px;
            line-height: 28px;
            font-size: 11px
          }
        }
      }
    }
    .lineItemInfo{
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      .label{
        width: 85px;
        margin-right: 10px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        font-size: 13px;
        color: #666666;
        line-height: 20px;
      }
      .con{
        flex: 1;
        line-height: 20px;
      }
    }

    .errTip{
      width: 860px;
      text-align: center;
      height: 30px;
      line-height:  30px;
      background: #FFEFED;
      border-radius: 2px;
      position: absolute;
      left: 0;
      bottom: 70px;
    }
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