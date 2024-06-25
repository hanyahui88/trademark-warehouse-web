<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showDialogVisible"
    top="25vh"
    width="700px"
    title=""
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="tit">把不必要的部分裁剪掉，以保证搜索结果的准确性</div>
      <div class="operate-picture">
        <!-- <PictureCropper
          ref="picture"
          :initial-img="initialImg"
          :cropper-height="cropperHeight"
          :cropper-width="cropperWidth"
          :auto-crop-width="autoCropWidth"
          :auto-crop-height="autoCropHeight"
          @picturePreview="picturePreview"
        ></PictureCropper> -->
        <div class="cropper" style="height: 300px">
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
    initialImg: {
      type: String,
      default: ''
    },
  },
  components: {
    // PictureCropper,
  },
  data() {
    return {
      loading: false,
      showDialogVisible: false,
      previews: {},
      cropperHeight: '300px',  // 裁剪图片容器高度
      cropperWidth: '660px',   // 裁剪图片容器宽度
      autoCropWidth: 300,
      autoCropHeight: 300,

      myCropper: null,
      afterImg: '',
      ScaleX: 1,
      ScaleY: 1,
      fixed: false,
      fixedBox: false,
      inputRotate: 0,
      isDisabled: false
    }
  },
  watch: {
    showVisible(val) {
      this.showDialogVisible = val;
      if(val){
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
    picturePreview(data){
      this.previews = data
    },
    // 向左旋转
    rotateLeft(){
      this.$refs.picture.rotateLeft()
    },
    // 向左旋转
    rotateRight(){
      this.$refs.picture.rotateLeft()
    },
    // 放大、缩小
    zoom(num){
      num = num || 1
      this.$refs.picture.changeScale(num)
    },
    // 下载图片
    async download(){
      let aLink = document.createElement('a')
      aLink.download = '下载裁剪图片'
      let data = await this.$refs.picture.getBase64()
      aLink.href = data
      aLink.click()
    },
    async handleSubmit(){
      let data = await this.$refs.picture.getBase64()
      this.$emit('updateSuccess', data);
    },
    sureSava() {
      this.afterImg = this.myCropper
        .getCroppedCanvas({
          imageSmoothingQuality: 'high'
        })
        .toDataURL('image/jpeg')
      this.$emit('updateSuccess', this.afterImg);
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
    handleReChoose(){
      this.$emit('reChoosePic')
    },
    // 关闭弹窗
    handleCloseDialog() {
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
  ::v-deep .el-dialog__header{
    box-shadow: none !important;
    padding: 0;
  }
  ::v-deep .el-dialog__body {
    padding-top: 20px;
  }
  .tit{
    font-size: 14px;
    text-align: center;
  }
  .operate-picture{
    margin: 15px 0;
  }
  .operate-button{
    margin-top: 15px;
  }

  .footer{
    text-align: center;
    margin-top: 15px;
    .btn{
      width: 80px;
    }
  }
  .normalBtn{
    color: #FF7200;
    border-color: #FF7200;
    background-color: #FFF1E6;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
    }
  }
  .mainBtn{
    color: #FFFFFF;
    border-color: #FF7200;
    background-color: #FF7200;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
      opacity: 0.8;
    }
  }
}
</style>