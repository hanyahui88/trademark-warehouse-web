<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="570px"
    top="25vh"
    title="批量导入"
    :show-close="true"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <!-- <div class="successWra" v-if="innerVisible">
      <div class="innerTit">
        文件处理中
        <img class="delImg" @click="delImg()" src="@/assets/images/trademarkWarehouse/icon-del.png" alt="" />
      </div>
      <div class="innerContent">
        <div class="con">导入数据处理中，请稍后刷新页面查看数据处理结果。</div>
      </div>
    </div> -->
    <el-dialog
      width="570px"
      title=""
      top="25vh"
      :visible.sync="innerVisible"
      class="innerDialogWrapper"
      @close="delImg"
      :show-close="false"
      :close-on-click-modal="false"
      append-to-body>
      <div class="successWra">
        <div class="innerTit">
          文件处理中
          <img class="delImg" @click="delImg()" src="@/assets/images/trademarkWarehouse/icon-del.png" alt="" />
        </div>
        <div class="innerContent">
          <div class="con">导入数据处理中，请稍后刷新页面查看数据处理结果。</div>
        </div>
      </div>
    </el-dialog>
    <div class="dialogContent">
      <div class="tipInfo">
        <div class="tipTit">
          <img src="@/assets/images/trademarkWarehouse/icon-tishi.png" alt="" /> 导入须知
        </div>
        <div >
          <p>1、下载模板并根据模板要求填写内容;</p>
          <p>2、保存填好的内容表格，将保存的表格上传;</p>
          <p>3、上传文件小于500K；</p>
        </div>
      </div>
      <div class="footer">
        <span></span>
        <span style="display: flex;">
          <a :href="downloadTemplateUrl" >
            <el-button class="normalBtn btn" size="small" > 下载模板 </el-button>
          </a>
          <el-upload
            ref="upload"
            class="upload-demo"
            action="doUpload"
            :limit="1"
            :disabled="requested"
            :file-list="templateFileList"
            :before-upload="uploadRecord"
            >
            <el-button slot="trigger" v-preventReClick="2000" :loading="requested" class="mainBtn btn" size="small">上传</el-button>
          </el-upload>
      </span>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { mapState } from 'vuex';
import { batchImportDirection } from "@/apis/trademarkPlan/trademarkPlan.js";
import { getImportTemplate } from "@/apis/common/common";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      loading: false,
      showRemark: false,

      innerVisible: false,
      downloadTemplateUrl: '',

      requested: false,
      templateFileList: [],
      fileName: '',
      tempFiles: null,
    }
  },
  computed: {
      ...mapState('userInfo', {
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if(val){
        this.getDownloadTemplateFile();
      }
    }
  },
  methods: {
    getDownloadTemplateFile() {
      getImportTemplate({importType: 1}).then(res=>{
        if (res.code == "00000") {
          this.downloadTemplateUrl = res.data && res.data.importUrl ? res.data.importUrl : '';
        }
      })
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.$emit('closeUploadDialog');
    },
    uploadRecord(file){
      var that = this;
      this.requested = true;
      let ext = file.name.split('.').pop();
      let brandExt = ['xls', 'xlsx'];

      const isLt3M = file.size / 1024 < 500; // 500kb
      
      if (!brandExt.includes(ext)) {
        that.$message.warning(`上传模板只能是 ${brandExt.join(",")}格式!`)
        this.requested = false
        return false;
      }
      if ((ext=='xls' || ext=='xlsx') && !isLt3M) {
        that.$message.warning('Excel文件模板大小不能超过 500KB!')
        this.requested = false
        return false;
      }
      this.fileName = file.name;
      this.tempFiles = file;
      setTimeout(() => {
        this.submitUpload();
      },500);
      return false; // 返回false不会自动上传
    },
    submitUpload(){
      var that = this;
      if(that.fileName == ""){
        that.$message.warning('请选择要上传的文件！')
        return false
      }
      that.loading = true;
      // TODO
      batchImportDirection({
        userId: that.warehouseLoginInfoOffice.userId,
        file: that.tempFiles
      }).then(res=>{
        that.loading = false;
        that.requested = false;
        if(res.code=='00000'){
          that.$message.success('上传成功，请稍后刷新查看');
          that.showRemark = true;
          that.innerVisible = true;
        } else {
          that.$message.error("文件上传失败，请重新上传");
        }
      }).catch((e) => {
        that.requested = false
        that.$message.error("文件上传失败，请重新上传");
      })
    },
    delImg(){
      var that = this;
      that.innerVisible = false;
      this.$emit('closeUploadDialog','refresh');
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
  .normalBtn{
    color: #FF7200;
    border-color: #FF7200;
    background-color: #FFF1E6;
    a{
      color: #FF7200;
    }
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
    }
    &:hover a{
      color: #FFFFFF;
    }
  }
  .mainBtn{
    color: #FFFFFF;
    border-color: #FF7200;
    background-color: #FF7200;
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
      opacity: 0.8;
    }
  }

  .tipInfo{
    padding: 12px 15px;
    width: 100%;
    box-sizing: border-box;
    background: #FFF6EF;
    border-radius: 4px;
    font-size: 12px;
    font-family: MicrosoftYaHei;
    color: #666666;
    .tipTit{
      font-size: 13px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      color: #FF7200;
      display: flex;
      align-items: center;
      line-height: 28px;
      img{
        width: 12px;
        margin-right: 5px;
      }
    }
    p{
      line-height: 20px;
    }
  }

  .footer{
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
    .btn{
      width: 120px;
      margin-left: 15px;
    }
  }
  
}
.innerDialogWrapper{
  ::v-deep .el-dialog__header {
    padding: 0;
  }
  ::v-deep .el-dialog__body {
    padding: 0;
  }
  .successWra{
    width: 570px;
    height: 300px;
    background: #fff;
    .innerTit{
      text-align: center;
      position: relative;
      font-weight: bold;
      font-size: 16px;
      color: #222222;
      line-height: 26px;
      height: 26px;
      padding: 20px;
      box-sizing: border-box;
      .delImg{
        width: 16px;
        height: 16px;
        position: absolute;
        right: 20px;
        top: 25px;
        cursor: pointer;
      }
    }
    .innerContent{
      padding: 20px;
      box-sizing: border-box;
      .con{
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        margin-top: 40px;
        padding-left: 40px;
      }
    }
  }
}
</style>