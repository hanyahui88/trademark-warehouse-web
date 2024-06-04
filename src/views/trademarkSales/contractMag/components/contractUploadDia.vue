<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="480px" top="20vh"
    title="上传合同" :show-close="true" :append-to-body="false"
    :close-on-click-modal="false" class="dialogWrapper" @close="handleCloseDialog">
    <div class="dialogContent">
      <div class="uploadWra">
        <el-upload ref="contract" action="" :on-change="(file, fileList)=>onUploadChange(file, fileList, 'contract')" :auto-upload="false"
          :show-file-list="false" :limit="1" >
          <div class="upload-item">
            <div class="upload-item-no">
              <img class="icon-add" src="@/assets/images/tradeMarkSales/icon-add.png" alt="" />
              <span class="tips"><span>点击上传</span>支持PDF、jpg、png格式</span>
            </div>
          </div>
        </el-upload>
        <div class="fileWra">
          <div class="file-item" v-for="(item, index) in fileList" :key="index" @mouseover="handleMouseover(item)"
            @mouseleave="handleMouseleave(item)">
            <div class="fileL">
              <img src="@/assets/images/tradeMarkSales/icon-success.png" alt="" />
              <span :title="item.name">{{ handleName(item.name) }}</span>
            </div>
            <div v-show="item.isHover" class="fileR">
              <span class="ck" @click="handleView(item)">查看</span>
              <span class="sc" @click="handleDelete(item, index)">删除</span>
            </div>
          </div>
        </div>
      </div>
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
import { saveOneContractFile } from '@/apis/trademarkSales/contractMag';
import { zyImgUpload } from '@/apis/common/common';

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
      baseUrl: 'https://tm-other.oss-cn-beijing.aliyuncs.com/',
      fileList: [],
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        let fileUrl = this.currentInfo.attachmentDo && this.currentInfo.attachmentDo.contractUrl || '';
        this.fileList = [];
        if(fileUrl){
          let obj = {name: fileUrl.substring(fileUrl.lastIndexOf('/') + 1), fileUrl: fileUrl, isHover: false};
          this.fileList.push(obj);
        }
      }
    }
  },
  methods: {
    
    handleName(str){
      let lastIndexOfDot = str.lastIndexOf('.');
      if (lastIndexOfDot === -1) {  
        console.log(str);
        return str;
      } else {  
        let beforeDot = str.slice(0, lastIndexOfDot > 30 ? 30 : lastIndexOfDot);
        let afterDot = str.slice(lastIndexOfDot);  
        beforeDot = beforeDot + (lastIndexOfDot > 30 ? '···' : '');
      
        let newStr = beforeDot + afterDot;  
        console.log(newStr); // 输出：2019_12_09_d7a78525ab7441b4bb70e224b208eb4c.jpeg（如果不需要省略号）  
        return newStr;
      }
    },
    async uploadFile(file, fileUrl) {
      let params = Object.assign({}, {
        type: 15,
        fileSize: file.raw.size,
        file: file.raw,
        fileUrl: fileUrl,
        timestamp: new Date().getTime(),
        sign: new Date().getTime(),
        format: 'json'
      });
      let res = await zyImgUpload(params);
      return res;
    },
    handleFileUrl(file, name){
      let url = 'zhongyuan/contract/';
      let date = new Date().getFullYear() + ((new Date().getMonth() + 1) < 10 ? '0' + (new Date().getMonth() + 1) : (new Date().getMonth() + 1)) + new Date().getDate();
      let time = new Date().getHours() + '' + new Date().getMinutes() + '' + new Date().getSeconds();
      // let fMap = new Map([
      //   ['contract', 'contract_attachment/'],
      // ]);
      url = url + date + '/' + this.currentInfo.contractNo + '/' + time + '_' + file.name;
      console.log(url);
      return url;
    },
    async onUploadChange(file, fileList, name){
      const typeArr = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
      const isJPG = typeArr.indexOf(file.raw.type) !== -1;
      const isLt2M = file.size / 1024 / 1024 < 1;
      if (!isJPG) {
        this.$message.warning('只能是jpg、png或pdf格式!');
        this.$refs.contract.clearFiles();
        return;
      }
      // if (!isLt2M) {
      //   this.$message.warning('上传图片大小不能超过 2MB!');
      //   this.$refs.contract.clearFiles();
      //   return;
      // }
      let fileUrl = this.handleFileUrl(file, name);
      let res = await this.uploadFile(file, fileUrl);
      this.handleAvatarSuccessPDF(res, file, name, { type: '', ocr: false });
    },
    // 上传成功回调PDF
    handleAvatarSuccessPDF(res, file, name, obj) {
      let self = this;
      if (res.code == 9091 && res.subCode == 10002) {
        this.fileList = [];
        let obj = {name: file.name, fileUrl: res.data, isHover: false};
        this.fileList.push(obj);
      } else {
        self.$message.warning(res.subMessage);
      }
      self.$refs[name].clearFiles();
    },

    handleMouseover(obj){
      this.$set(obj, 'isHover', true);
    },
    handleMouseleave(obj){
      this.$set(obj, 'isHover', false);
    },
    handleView(obj){
      let fileUrl = obj.fileUrl.indexOf("http://") > -1 || obj.fileUrl.indexOf("https://") > -1 ? obj.fileUrl : this.baseUrl + obj.fileUrl;
      window.open(fileUrl, "_blank");
    },
    handleDelete(){
      this.fileList = [];
      this.$refs.contract.clearFiles();
    },
    // 保存
    handleSave() {
      if(!this.fileList || this.fileList.length == 0){
        this.$message.error('请上传合同附件');
        return;
      }
      let params = {
        id: this.currentInfo.attachmentDo &&this.currentInfo.attachmentDo.id || null,
        contractNo: this.currentInfo.contractNo,
        orderNo: this.currentInfo.orderNo,
        contractType: 5,
        contractUrl: this.fileList[0].fileUrl,
        contractTypeName: '商标转让协议模板',
        roleType: 1,
      };
      this.loading = true;
      saveOneContractFile(params).then(res=>{
        this.loading = false;
        if(res.code=='00000'){
          this.$message.success('上传成功');
          this.$emit('updateSuccess');
          this.handleCloseDialog();
        }
      })
    },
    
    // 关闭弹窗
    handleCloseDialog() {
      this.fileList = [];
      this.showRemark = false;
      this.$refs.contract.clearFiles();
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
      .btn {
        width: 100px;
        font-size: 14px;
      }
    }
    .upload-item {
      width: 418px;
      height: 100px;
      background: #FFFFFF;
      border: 1px dashed #D5D5D5;
      border-radius: 2px;

      .upload-item-no {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 400;
        color: #d2d2d2;

        .icon-add {
          width: 22px;
          margin-bottom: 8px;
        }
        .tips{
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #CCCCCC;
          span{
            color: #ff7200;
            margin-right: 5px;
          }
        }
      }
    }
  }
  .uploadWra{
    height: 240px;
    .fileWra{
      margin-top: 12px;
      .file-item{
        padding: 0 8px;
        height: 36px;
        background: #ffffff;
        border-radius: 2px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        &:hover{
          background: #F5F5F5;
        }
        .fileL{
          display: flex;
          align-items: center;
          font-family: MicrosoftYaHei;
          font-weight: 400;
          font-size: 13px;
          color: #333333;
          img{
            width: 14px;
            height: 14px;
            margin-right: 8px;
          }
        }
        .fileR{
          display: flex;
          align-items: center;
          font-family: MicrosoftYaHei;
          font-weight: 400;
          font-size: 12px;
          .ck{
            color: #333333;
            text-decoration: underline;
            cursor: pointer;
          }
          .sc{
            color: #FF4422;
            text-decoration: underline;
            cursor: pointer;
            margin-left: 18px;
          }
        }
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