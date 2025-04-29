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
      <div class="btn downLoad" @click="cancelDialog()">下载模板</div>
      <div class="btn" @click="reviewSubmit()">上 传</div>
    </div>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {

      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {},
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
    }
  }
</style>