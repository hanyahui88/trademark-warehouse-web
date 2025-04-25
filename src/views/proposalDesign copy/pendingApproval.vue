<template>
  <div id="pendingApproval">
    <serchContent :isPendingApproval="true" :page="'pendingApproval'" ></serchContent>
    <div class="bottom-section">
      <div style="background-color: #fff;box-sizing: border-box;padding: 20px;">
        <div class="right-btn">
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量审核
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import serchContent from './components/serchContent.vue'
  import {
    mapState
  } from 'vuex';
  export default {
    name: '',
    components: {
      serchContent,
    },
    data() {
      return {

      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
    watch: {},
    created() {},
    mounted() {},

    methods: {

    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #pendingApproval {
    .bottom-section {
      height: calc(100vh - 254px);
      box-sizing: border-box;
      padding: 13px;
      background-color: #f5f5f5;

      .right-btn {
        text-align: right;

        button {
          background-color: #ff7200;
          font-size: 13px;
          color: #fff;
          width: 100px;
          height: 32px;
          padding: 8px;

          .addA {
            display: inline-block;
            width: 12px;
            height: 12px;
            background: url(@/assets/images/common/addA.png);
            background-size: 100% 100%;
            vertical-align: top;
          }
        }
      }
    }
  }
</style>