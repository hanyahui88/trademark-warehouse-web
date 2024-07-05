<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="570px"
    top="25vh"
    :title="fileType=='image' ? '批量导入图片' : '批量导入商标'"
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
        <div v-if="fileType=='image'">
          <p>1、图样效果图：放置在【pattern】文件夹下并用商标号命名(如47836782.jpg);</p>
          <p>2、应用效果图：放置在【application】文件夹下并用商标号命名(如47836782.jpg);</p>
          <p>3、图样效果图源文件：放置在【pattern-src】文件夹下并用商标号命名(如47836782.ai);</p>
          <p>4、应用效果图源文件：放置在【application-src】文件夹下并用商标号命名(如47836782.ai);</p>
          <p>5、纸质版注册证：放置在【certificate】文件夹下并用商标号命名(如47836782.jpg);</p>
          <p>6、电子版注册证：放置在【elecertificate】文件夹下并用商标号命名(如47836782.pdf);</p>
          <p>7、以压缩包的方式导入，支持ZIP格式;</p>
          <p>8、图片格式支持：JPG、PNG。</p>
        </div>
        <div v-if="fileType=='brand'">
          <p>1、下载模板并根据模板要求填写内容;</p>
          <p>2、如需上传图片，请使用模板压缩包方式上传，包括Excel和对应需上传的图片;</p>
          <p>3、如无需上传图片，可直接上传Excel文件，为保证导入效率；</p>
          <p>4、单张图片文件需小于2M，Excel文件需小于3M，单次上传压缩包文件需小于50M,为保障导入效率，建议单张样图200K以下，200张左右，Excel建议在1000条以下。</p>
        </div>
      </div>
      <div class="footer">
        <span class="batchUplBtn" @click="batchUpl">导入历史</span>
        <span style="display: flex;">
          <el-button class="normalBtn btn" size="small" @click="handleCloseDialog()">
            <a :href="downloadTemplateUrl"> 下载模板</a>
            </el-button>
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
import { sysDict } from '@/apis/common/common';
import { batchImportImage, batchImport } from '@/apis/trademarkWarehouse/trademarkWarehouse';
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    fileType: {
      type: String,
      default: ''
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
      let dictType = this.fileType == 'brand'? 'warehouse_import_brand' : 'warehouse_import_picture';
      sysDict({ dictType: dictType }).then((res) => {
        if (res.code == "00000") {
          this.downloadTemplateUrl = res.data && res.data.length > 0 ? res.data[0].dictValue : '';
        }
      });
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.$emit('closeUploadDialog');
    },
    uploadRecord(file){
      var that = this;
      this.requested = true;
      let ext = file.name.split('.').pop();
      let pictExt = ['zip'];
      let brandExt = ['xls', 'xlsx', 'zip'];

      const isLt50M = file.size / 1024 / 1024 < 50;
      const isLt3M = file.size / 1024 / 1024 < 3;
      if (this.fileType == 'image' && !pictExt.includes(ext)) {
        that.$message.warning(`上传模板只能是 ${pictExt.join(",")}格式!`)
        this.requested = false
        return false;
      }
      if (this.fileType == 'brand' && !brandExt.includes(ext)) {
        that.$message.warning(`上传模板只能是 ${brandExt.join(",")}格式!`)
        this.requested = false
        return false;
      }
      if (ext=='zip' && !isLt50M) {
        that.$message.warning('zip文件模板大小不能超过 50MB!')
        this.requested = false
        return false;
      }
      if ((ext=='xls' || ext=='xlsx') && !isLt3M) {
        that.$message.warning('Excel文件模板大小不能超过 3MB!')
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
      if(that.fileType=='image'){
        // 执行上传excel
        batchImportImage({
          userId: that.warehouseLoginInfoOffice.userId,
          file: that.tempFiles
        }).then(res=>{
          that.loading = false;
          that.requested = false;
          if(res.code=='00000'){
            that.showRemark = false;
            that.$message.success('上传成功');
            that.innerVisible = true;
          }
        }).catch((e) => {
          that.requested = false
          that.$message.error("文件上传失败，请重新上传");
        })
      } else if(that.fileType=='brand'){
        batchImport({
          userId: that.warehouseLoginInfoOffice.userId,
          file: that.tempFiles
        }).then(res=>{
          that.loading = false;
          that.requested = false;
          if(res.code=='00000'){
            that.$message.success('上传成功');
            that.showRemark = true;
            that.innerVisible = true;
          }
        }).catch((e) => {
          that.requested = false
          that.$message.error("文件上传失败，请重新上传");
        })
      }
    },
    delImg(){
      var that = this;
      that.innerVisible = false;
      this.$emit('closeUploadDialog','refresh');
    },
    batchUpl(){
      var that = this;
      this.$emit('openImportHistoryListDia',that.fileType);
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
    .batchUplBtn{
      margin-left: 10px;
      color: #999;
      text-decoration: underline;
      position: relative;
      top: 10px;
      cursor: pointer;
    }
    .batchUplBtn:hover{
      color: #ff7200;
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