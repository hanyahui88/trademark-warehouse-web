<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showDialogVisible" top="25vh" width="700px" title="图形检索"
    :show-close="true" :append-to-body="false" :close-on-click-modal="false" class="dialogWrapper"
    @close="handleCloseDialog">
    <div class="dialogContent">
      <div class="tit">1.请点击下方加号上传需检索的图形</div>
      <div class="tit">2.选择该图形中需检索的图案（如检索整张图则忽略本条）</div>
      <div class="tit">3.立即开始检索</div>
      <div class="operate-picture">
        <el-upload
          v-show="!initialImg"
           class="noImgBox"
          ref="qlUpload"
          action=""
          :auto-upload="false"
          :on-change="onCertificateChange"
          :show-file-list="false"
        >
          <div class="noImg">
            <img src="@/assets/images/common/addB.png" alt="" />
          </div>
        </el-upload>
        <div v-show="initialImg" class="cropper" style="height: 300px">
          <img ref="image" :src="initialImg" alt="" />
        </div>
        <div v-if="moreBtn" class="operate-button">
          <el-button class="common-button blue-border" size="small" @click="rotateLeft">向左旋转</el-button>
          <el-button class="common-button blue-border" size="small" @click="rotateRight">向右旋转</el-button>
          <el-button class="common-button blue-border" size="small" @click="zoom(1)">放大</el-button>
          <el-button class="common-button blue-border" size="small" @click="zoom(-1)">缩小</el-button>
          <el-button class="common-button blue-border" size="small" @click="download">下载图片</el-button>
        </div>
      </div>
      <div class="footer">
        <el-button class="btn normalBtn" size="small" @click="handleReChoose()">重新选择</el-button>
        <!-- <el-button class="btn mainBtn" size="small" @click="handleSubmit()">确认</el-button> -->
        <el-button class="btn mainBtn" size="small" @click="sureSava()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
// import { addRemark } from '@/apis/trademarkWarehouse/trademarkWarehouse';
// import PictureCropper from '@/components/pictureCropper.vue'
import { imgUpload, getRegNosByBase64 } from '@/apis/common/common';
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css'
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    moreBtn: {
      type: Boolean,
      default: false
    },
  },
  components: {
    // PictureCropper,
  },
  data() {
    return {
      prefix: 'https://tm-files.oss-cn-beijing.aliyuncs.com/',
      loading: false,
      showDialogVisible: false,
      previews: {},
      cropperHeight: '300px', // 裁剪图片容器高度
      cropperWidth: '660px', // 裁剪图片容器宽度
      autoCropWidth: 300,
      autoCropHeight: 300,

      myCropper: null,
      afterImg: '',
      ScaleX: 1,
      ScaleY: 1,
      fixed: false,
      fixedBox: false,
      inputRotate: 0,
      isDisabled: false,
      initialImg: '',
      fileRawSize: 0,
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
    showVisible(val) {
      this.showDialogVisible = val;
      if (val) {
        this.$nextTick(() => {
          this.init()
        })
      }
    }
  },
  mounted() {
    // this.init()
  },
  methods: {
    init() {
      if (this.myCropper) {
        this.myCropper.destroy()
      }
      this.myCropper = new Cropper(this.$refs.image, {
        viewMode: 1,
        dragMode: 'move',
        autoCropArea: 1,
        zoomOnWheel: true,
        crop: this.handleCrop
      })
    },
    handleCrop(e) {
      this.position = `${e.detail.x},${e.detail.y},${e.detail.width},${e.detail.height}`;
    },
    picturePreview(data) {
      this.previews = data
    },
    // 向左旋转
    rotateLeft() {
      this.$refs.picture.rotateLeft()
    },
    // 向左旋转
    rotateRight() {
      this.$refs.picture.rotateLeft()
    },
    // 放大、缩小
    zoom(num) {
      num = num || 1
      this.$refs.picture.changeScale(num)
    },
    // 下载图片
    async download() {
      let aLink = document.createElement('a')
      aLink.download = '下载裁剪图片'
      let data = await this.$refs.picture.getBase64()
      aLink.href = data
      aLink.click()
    },
    async handleSubmit() {
      let data = await this.$refs.picture.getBase64()
      this.uploadFile(data)
    },
    sureSava() {
      this.afterImg = this.myCropper.getCroppedCanvas({imageSmoothingQuality: 'high'}).toDataURL('image/jpeg')
      this.handleCutPicture(this.afterImg)
    },
    base64ToBlob(code) {
      const parts = code.split(';base64,')
      const contentType = parts[0].split(':')[1]
      const raw = window.atob(parts[1])
      const rawLength = raw.length

      const uInt8Array = new Uint8Array(rawLength)

      for (let i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i)
      }
      return new Blob([uInt8Array], {
        type: contentType
      })
    },
    handleReChoose() {
      this.$refs["qlUpload"].$refs["upload-inner"].handleClick();
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.$emit('closeDialog');
    },
    async onCertificateChange(file) {
      let type = ["jpg", "jpeg", "png"];
      const suffix = file.name.substring(file.name.lastIndexOf(".") + 1);
      const isType = type.includes(suffix);
      const isLimit = file.size / 1024 < 300; //小于300kb,参照权搜
      if (!isType) {
        this.$toast.showToast(`上传文件只能是 ${type.join(",")} 格式!`);
        return
      }
      if (!isLimit) {
        this.$toast.showToast(`请上传小于300KB的图片!`);
        return
      }
      let {
        code,
        subCode,
        data,
        subMessage
      } = await this.uploadFile(file);
      if (code == 9091 && subCode == 10002) {
        if (data.urls[0].length > 0) {
          this.showImageCropper = true;
          this.initialImg = this.prefix + data.urls[0];
          this.$nextTick(() => {
            this.init()
          })
        } else {
          this.$toast.showToast("上传失败");
        }
      } else {
        this.$toast.showToast(subMessage);
      }
    },
    async uploadFile(file) {
      if(file.raw){
        this.fileRawSize = file.raw.size;
      }
      let params = Object.assign({}, this.baseQueryParams, {
        chunk: 0,
        chunks: 1,
        type: 15,
        name: file.name,
        fileSize: this.fileRawSize,
        file: file.raw,
        timestamp: new Date().getTime(),
        sign: new Date().getTime()
      });
      let res = await imgUpload(params);
      return res;
    },
    handleCutPicture(data){
      this.searchBrandByPicture(data)
      this.showImageCropper = false;
    },
    async searchBrandByPicture(img){
      this.$emit("changeImgStr",img)
      // TODO
      let params = Object.assign({}, this.baseQueryParams, {
        chunk: 0,
        chunks: 1,
        "imageData": img.split(";base64,")[1],
        '检索模型': this.modalType,
        "topN": 500,
        "是否为标源检索": 1,
        timestamp: new Date().getTime(),
        sign: new Date().getTime()
      });
      let regRes = await getRegNosByBase64(params)
      let arr = [];
      if(regRes.code=='9091' && regRes.data && regRes.data.list){
        regRes.data.list.forEach(item=>{
          arr.push(item.tmId);
        })
        this.$nextTick(()=>{
          this.imageRegNos = arr.join(',');
          this.reSetPaginationParams();
          this.queryBrandSourceList(
            Object.assign({}, this.checkedConditionObj, {
              vague: this.tempVague,
              goods: this.tempGoods,
              pageNo: 1,
              pageSize: this.paginationParams.pageSize,
            })
          );
        })
      } else {
        this.$toast.showToast(regRes.subMessage)
      }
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

  ::v-deep .el-dialog__header {
    padding: 0;
  }

  ::v-deep .el-dialog__body {
    padding-top: 20px;
  }

  .tit {
    text-align: left;
    font-size: 12px;
    color: #666666;
    line-height: 20px;
  }

  .operate-picture {
    margin: 15px 0;

    .noImgBox {
      width: 100%;
      height: 288px;
      background: #F8F9F9;
      border-radius: 4px;
      border: 1px solid #F0F0F0;
      cursor: pointer;
      .noImg{
        display: inline-block;
        width: 600px;
        height: 300px;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      img {
        display: inline-block;
        width: 22px;
        height: 22px;
      }
    }
  }

  .operate-button {
    margin-top: 15px;
  }

  .footer {
    text-align: center;
    margin-top: 15px;

    .btn {
      width: 80px;
    }
  }

  .normalBtn {
    color: #FF7200;
    border-color: #FF7200;
    background-color: #FFF1E6;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;

    &:hover {
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
    }
  }

  .mainBtn {
    color: #FFFFFF;
    border-color: #FF7200;
    background-color: #FF7200;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;

    &:hover {
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
      opacity: 0.8;
    }
  }
}

::v-deep .el-dialog__headerbtn {
  top: 14px;
}
</style>