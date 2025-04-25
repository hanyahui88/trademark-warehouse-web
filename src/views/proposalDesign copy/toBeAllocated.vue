<template>
  <div id="toBeAllocated">
    <serchContent :isPendingApproval="false" @setTableHeight="setTableHeight"></serchContent>
    <div class="bottom-section">
      <div style="background-color: #fff;box-sizing: border-box;padding: 20px;">
        <div class="right-btn">
          <el-button type="primary" class="plainBtn"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量分配
          </el-button>
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">新增设计
          </el-button>
        </div>
        <designTable ref="designtable"></designTable>
      </div>
    </div>
  </div>
</template>

<script>
  import serchContent from './components/serchContent.vue'
  import designTable from './components/designTable.vue'
  import {
    mapState
  } from 'vuex';

  export default {
    name: '',
    components: {
      serchContent,
      designTable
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
      setTableHeight(type) {
        if (this.$refs.designtable) {
          this.$refs.designtable.setTableHeight(type)
        }
      },
      setCurSelectNull() {
        if (this.$refs.designtable) {
          this.$refs.designtable.setCurSelectNull()
        }
      },
      confirmDiyMulPop(column) {
        if (this.$refs.serchContent) {
          this.$refs.serchContent.confirmDiyMulPop(column)
        }
      },
      handleCloseCon(lType, isCou) {
        if (this.$refs.serchContent) {
          this.$refs.serchContent.handleCloseCon(lType, isCou)
        }
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #toBeAllocated {
    .bottom-section {
      box-sizing: border-box;
      padding: 13px;
      background-color: #f5f5f5;

      .right-btn {
        text-align: right;
        display: flex;
        justify-content: flex-end;
        align-items: center;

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
        .plainBtn {
          color: #FF7200;
          border-color: #FF7200;
          background-color: #FFFFFF;
          width: auto !important;
          padding: 10px !important;
          min-width: 80px;
          height: 32px;

          &:hover {
            color: #FF7200;
            border-color: #FF7200;
            background-color: #FFF1E6;
          }
        }
      }
    }
  }
</style>