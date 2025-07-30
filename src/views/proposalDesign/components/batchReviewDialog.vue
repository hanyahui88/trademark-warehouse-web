<template>
  <div id="batchReviewDialog" class="confirmDialog">
    <div class="content-wrapper">
      <img src="@/assets/images/common/warning.png" alt="" />
      <div>
        <div class="title">审核设计总量：<span style="color: #FF7200;">{{ batchReviewDialogArr.length }}</span></div>
        <div class="text">确认提交后，提案设计完成，黑白图样将不可修改，同时该提案将进入注册环节，确认提交？</div>
      </div>
    </div>
    <div class="btn-wrapper">
      <div class="btn cancel" @click="cancelDialog()">取 消</div>
      <el-button v-preventReClick="2000" :loading="requested" class="mainBtn btn" size="small" @click="reviewSubmit()">确 认</el-button>
    </div>
  </div>
</template>

<script>
  import {
    batchAudit,
  } from '@/apis/proposal/proposal';
  export default {
    props: {
      batchReviewDialogArr: {
        type: Array,
        default: null
      }
    },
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

    methods: {
      cancelDialog() {
        this.$emit('cancelDialog')
      },
      reviewSubmit() {
        batchAudit({
          auditStatus:1,
          idStrList: this.batchReviewDialogArr
        }).then(res => {
          if (res.code == '00000') {
            this.$message.success('审核成功');
            this.$emit('submited')
          }
        })
      }
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #batchReviewDialog {
    .title {
      font-size: 14px;
      color: #222222;
      line-height: 19px;
    }

    .text {
      font-size: 12px;
      color: #666666;
      line-height: 20px;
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
</style>