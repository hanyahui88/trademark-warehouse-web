<template>
  <!-- 商标转让信息 -->
  <div id="tmTransferData">
    <div class="itemTitle">
      <span class="title">商标转让信息</span>
      <div class="tip tipStyC" v-if="false">
        <img src="@/assets/images/common/warning04.png" alt="" />
        请上传公证书
        <span class="tipStyA">上传文件 2M 以内，支持PNG、JPG、PDF格式，如有多份请自行添加上传</span>
      </div>
      <div class="tip tipStyC" v-if="false">
        <img src="@/assets/images/common/warning04.png" alt="" />
        请上传《商标转让申请受理通知书》
        <span class="tipStyA">上传文件 2M 以内，支持PNG、JPG、PDF格式</span>
        <span class="tipStyB" style="text-decoration: underline;margin-left: 10px;cursor: pointer;">查看示例</span>
      </div>
      <div class="tip tipStyC" style="margin-left: 10px;" v-if="true">
        《商标转让申请受理通知书》
      </div>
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
  @import './orderMagDetail.scss';
</style>