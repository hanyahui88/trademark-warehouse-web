<template>
  <div id="batchUploadDialog">
    <div class="batchUploadTip">
      <div class="batchUploadTipTitle">
        <img src="@/assets/images/common/warning03.png" alt="" />
        上传须知
      </div>
      <div class="batchUploadTipItem">
        <p>1.按下方对应关系，将待上传文件放入对应文件夹</p>
        <p>2.文件按【提案编号】方式命名（如T250328011.jpg）</p>
        <p>3.以压缩包方式上传，支持ZIP格式，单次上传小于50M</p>
        <p>4.图片格式支持：JPG、PNG</p>
      </div>
    </div>
    <div class="batchUploadTable">
      <el-descriptions title="" direction="horizontal" :column="2" border>
        <el-descriptions-item label="图样效果图">pattern</el-descriptions-item>
        <el-descriptions-item label="VI效果图">vishow</el-descriptions-item>
        <el-descriptions-item label="图样效果图源件">pattern-src</el-descriptions-item>
        <el-descriptions-item label="VI效果图源件">vishow-src</el-descriptions-item>
        <el-descriptions-item label="应用效果图">application</el-descriptions-item>
        <el-descriptions-item label="应用效果图源件">application-src</el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="btn-wrapper">
      <el-button class="normalBtn btn" style="margin-right: 10px;" size="small" @click="handleCloseDialog()">
        <a :href="downloadTemplateUrl"> 下载模板</a>
      </el-button>
      <el-upload ref="upload" class="upload-demo" action="doUpload" :limit="1" :disabled="requested"
        :file-list="templateFileList" :before-upload="uploadRecord">
        <el-button slot="trigger" v-preventReClick="2000" :loading="requested" class="mainBtn btn" size="small">上传
        </el-button>
      </el-upload>
    </div>
    <!-- <el-dialog width="570px" title="" top="25vh" :visible.sync="innerVisible" class="innerDialogWrapper" @close="delImg"
      :show-close="false" :close-on-click-modal="false" append-to-body>
      <div class="successWra">
        <div class="innerTit">
          文件处理中
          <img class="delImg" @click="delImg()" src="@/assets/images/trademarkWarehouse/icon-del.png" alt="" />
        </div>
        <div class="innerContent">
          <div class="con">导入数据处理中，请稍后刷新页面查看数据处理结果。</div>
        </div>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
  import {
    mapState
  } from 'vuex';
  import {
    sysDict
  } from '@/apis/common/common';
  import {
    batchImportImage,
  } from '@/apis/proposal/proposal';
  export default {
    name: '',
    components: {},
    props: {
      batchUploadDialogShow: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        loading: false,
        innerVisible: false,
        downloadTemplateUrl: '',
        requested: false,
        templateFileList: [],
        fileName: '',
        tempFiles: null,
      };
    },
    computed: {
      ...mapState('userInfo', {
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
    watch: {
      batchUploadDialogShow(val) {
        if (val) {
          this.getDownloadTemplateFile();
        }
      }
    },
    created() {},
    mounted() {
      this.getDownloadTemplateFile();
    },
    methods: {
      getDownloadTemplateFile() {
        let dictType = 'warehouse_import_picture';
        sysDict({
          dictType: dictType
        }).then((res) => {
          if (res.code == "00000") {
            this.downloadTemplateUrl = res.data && res.data.length > 0 ? res.data[0].dictValue : '';
          }
        });
      },
      uploadRecord(file) {
        console.log("🚀 ~ uploadRecord ~ file:", file)
        var that = this;
        this.requested = true;
        let ext = file.name.split('.').pop();
        let pictExt = ['zip'];

        const isLt50M = file.size / 1024 / 1024 < 50;
        if (!pictExt.includes(ext)) {
          that.$message.warning(`上传模板只能是 ${pictExt.join(",")}格式!`)
          this.requested = false
          return false;
        }
        if (ext == 'zip' && !isLt50M) {
          that.$message.warning('zip文件模板大小不能超过 50MB!')
          this.requested = false
          return false;
        }
        this.fileName = file.name;
        this.tempFiles = file;
        setTimeout(() => {
          this.submitUpload();
        }, 500);
        return false; // 返回false不会自动上传
      },
      submitUpload() {
        var that = this;
        if (that.fileName == "") {
          that.$message.warning('请选择要上传的文件！')
          return false
        }
        that.loading = true;
        console.log({
          userId: that.warehouseLoginInfoOffice.userId,
          file: that.tempFiles
        });
        batchImportImage({
          userId: that.warehouseLoginInfoOffice.userId,
          file: that.tempFiles
        }).then(res => {
          that.loading = false;
          that.requested = false;
          if (res.code == '00000') {
            that.$message({
              message: '导入中，请稍后刷新页面查看数据处理结果',
              type: 'success',
              duration: 5000
            });
            that.innerVisible = true;
          }
        }).catch((e) => {
          that.requested = false
          that.$message.error("文件上传失败，请重新上传");
        })
      },
      delImg() {
        var that = this;
        that.innerVisible = false;
        this.$emit('cancelDialog', 'refresh');
      },
      // 关闭弹窗
      handleCloseDialog() {
        this.$emit('cancelDialog');
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #batchUploadDialog {
    .batchUploadTip {
      width: 100%;
      background: #FFF6EF;
      border-radius: 4px;
      box-sizing: border-box;
      padding: 12px 14px;

      .batchUploadTipTitle {
        font-weight: bold;
        font-size: 13px;
        color: #FF7200;
        line-height: 20px;

        img {
          display: inline-block;
          width: 12px;
          height: 12px;
        }
      }

      .batchUploadTipItem {
        font-size: 12px;
        color: #666666;
        line-height: 22px;
      }
    }

    .batchUploadTable {
      margin-top: 10px;
      margin-bottom: 66px;
    }

    .btn-wrapper {
      .btn {
        width: 120px;
        border-radius: 2px;
      }

      .downLoad {
        background: rgba(255, 114, 0, 0.1);
        border: 1px solid #FF7200;
        color: #FF7200;

        &:hover {
          background: rgba(255, 114, 0, 0.2);
        }
      }

      .normalBtn {
        color: #FF7200;
        border-color: #FF7200;
        background-color: #FFF1E6;

        a {
          color: #FF7200;
        }

        &:hover {
          color: #FFFFFF;
          border-color: #FF7200;
          background-color: #FF7200;
        }

        &:hover a {
          color: #FFFFFF;
        }
      }

      .mainBtn {
        color: #FFFFFF;
        border-color: #FF7200;
        background-color: #FF7200;

        &:hover {
          color: #FFFFFF;
          border-color: #FF7200;
          background-color: #FF7200;
          opacity: 0.8;
        }
      }
    }
  }
</style>