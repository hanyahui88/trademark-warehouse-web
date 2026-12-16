<template>
  <div
    class="detail-upload"
  >
    <el-upload
      ref="upload"
      action="#"
      :accept="accept.join(',')"
      list-type="picture"
      :auto-upload="false"
      :file-list="uploadFileList"
      :on-change="onCoverChange"
      class="upload-payload"
    >
      <div
        :id="'reUploadCover' + regNo"
        class="before-upload"
      >
        <i
          slot="default"
          class="el-icon-plus"
        ></i>
      </div>
      <div
        slot="file"
        slot-scope="{file}"
        class="upload-payload"
        @mouseover="handleMouseover"
        @mouseleave="handleMouseleave"
      >
        <span
          v-if="showHoverPayload"
          class="hover-delete"
        >
          <img
            src="@/assets/images/common/icon-delete.png"
            alt=""
            @click="remove"
          />
        </span>
        <img
          alt=""
          :src="prefix + file.url"
        />
        <div
          v-if="showHoverPayload"
          class="upload-hover"
        >
          <div
            slot="trigger"
            class="hover-reload"
            @click="reUploadCover"
          >
            重新上传
          </div>
          <!-- <div
            slot="trigger"
            class="hover-zoom"
            @click="preview(file)"
          >
            查看大图
          </div> -->
        </div>
      </div>
    </el-upload>

    <el-dialog
      v-dialogDrag
      :visible.sync="dialogVisible"
      width="500px"
    >
      <img
        width="100%"
        :src="dialogImageUrl"
        class="avatar"
        alt=""
      />
    </el-dialog>
  </div>
</template>

<script>
import {imgUpload} from '@/apis/common/common'
export default {
  props: {
    regNo: {
      type: String,
      required: true
    },
    covers: {
      type: Array,
      default: ()=>[]
    }
  },
  data() {
    return {
      prefix: 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/',
      userId: this.$store.state.userInfo.warehouseLoginInfoOffice.userId,
      dialogVisible: false,
      showHoverPayload: false,
      uploadFileList: [],
      dialogImageUrl: '',
      accept: ['image/jpg', 'image/jpeg', 'image/png'],
      baseQueryParams: {
        appKey: 'quandashi4106565062',
        signMethod: 'md5',
        inputType: 1,
        v: '1.0',
        executor: "140fcf1dfb9b6368d33e1d16d14fcad3",
        inputType: 1,
        format: 'json',
      },
    }
  },

  watch: {
    uploadFileList(val) {
      let params = {
        regNo: this.regNo,
        coverImg: val
      }
      this.$emit('updateCoverImg',params)
    }
  },
  mounted(){
    this.uploadFileList = this.covers?this.covers: []
  },
  methods: {
    async uploadFile(file) {
      let params = Object.assign({}, this.baseQueryParams, {
        chunk: 0,
        chunks: 1,
        type: 18,
        name: file.name,
        fileSize: file.raw.size,
        agentId: this.userId,
        file: file.raw,
        timestamp: new Date().getTime(),
        sign: new Date().getTime()
      });
      let res = await imgUpload(params);
      return res;
    },
    async onCoverChange(file) {
      const typeArr = ['image/png', 'image/jpeg', 'image/jpg'];
      const isJPG = typeArr.indexOf(file.raw.type) !== -1;
      const isLt2M = file.size / 1024 / 1024 < 1;
      if (!isJPG) {
        this.$message.warning('只能是jpg或者png格式!');
        this.$refs.upload.clearFiles();
        return;
      }
      if (!isLt2M) {
        this.$message.warning('上传图片大小不能超过 1MB!');
        this.$refs.upload.clearFiles();
        return;
      }
      let { code, subCode, data, subMessage } = await this.uploadFile(file);
      if (code == 9091 && subCode == 10002) {
        if (data.urls[0].length > 0) {
          this.showHoverPayload = false;
          this.$message.success("上传成功");
          this.uploadFileList = [{
            name: data.urls[0],
            url: data.urls[0]
          }];
        } else {
          this.$message.error("上传失败");
        }
      } else {
        this.$message.error(subMessage);
      }
    },
    // 重新上传
    reUploadCover() {
      let queryId = `reUploadCover${this.regNo}`;
      document.getElementById(queryId).click();
    },
    preview(file){
      this.dialogVisible = true;
      // 后端可能直接返回完整地址，只有相对路径才拼前缀
      this.dialogImageUrl = file.url.indexOf('http') > -1 ? file.url : this.prefix + file.url
    },
    remove(){
      this.uploadFileList = [];
    },
    handleMouseover() {
      this.showHoverPayload = true;
    },
    handleMouseleave() {
      this.showHoverPayload = false;
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-upload-list__item {
  transition: none !important;
}
  .el-button.is-plain:focus, .el-button.is-plain:hover{
    border-color: #ff7200;
    color: #ff7200;
  }
  .detail-upload {
    ::v-deep .el-upload-list.el-upload-list--picture li.is-ready:not(:first-child){
      display: none!important;;
    }
    position: relative;
    ::v-deep .el-upload {
      width: 310px;
      height: 60px;
    }
    ::v-deep .el-upload-list.el-upload-list--picture {
      display: flex;
      flex-direction: row;
      position: absolute;
      top: 0;
      left: 0;
      height: 62px;
      li {
        height: 100%;
        margin: 0;
        padding: 0;
        border-radius: 0;
      }
    }
  }
  .before-upload {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 310px;
    height: 60px;
    border: 1px solid #ebebeb;
    i {
      font-size: $font-size-large-x;
    }
    .before-upload-tip {
      height: 20px;
      line-height: 20px;
      color: #d2d2d2;
      font-size: $font-size-small;
    }
  }
  .upload-payload {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    img {
      display: inline-block;
      width: 310px;
      height: 60px;
      background-color: #FFF;
    }
    .hover-delete{
      position: absolute;
      right: -2px;
      top: -2px;
      width: 16px;
      height: 16px;
      z-index: 99;
      cursor: pointer;
      img{
          width: 100%;
          height: 100%;
      }
    }
    .upload-hover {
      display: flex;
      flex-direction: column;
      justify-content: center;
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, .6);
      .hover-reload, .hover-zoom {
        width: 100%;
        height: 100%;
        height: 20px;
        line-height: 20px;
        color: #fff;
        font-size: $font-size-small;
        text-align: center;
        text-decoration: underline;
        cursor: pointer;
      }
    }
  }
  .saveBtn{
    width: 100px;
    color: #fff;
    background-color: #ff7200;
    border: 1px solid #ff7200;
    border-radius: 2px;
  }
  .loadPlainBtn{
    width: 100px;
    color: #ff7200;
    background: #FFFFFF;
    border: 1px solid #ff7200;
    border-radius: 2px;
  }
  .removeDialog{
    ::v-deep .el-dialog__body{
      padding: 0 25px;
      text-align: center;
      line-height: 30px;
    }
    ::v-deep .el-dialog__footer{
      padding: 0 20px 10px;
    }
  }
</style>
