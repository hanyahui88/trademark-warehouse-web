<template>
  <div id="orderMagDetail">
    <div class="steps">
      <span class="stepsItem active">
        <span class="numIcon">1</span>
        <span class="steppsText">协议签署</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem">
        <span class="numIcon">2</span>
        <span class="steppsText">转让付款</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem">
        <span class="numIcon">3</span>
        <span class="steppsText">公证办理</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem">
        <span class="numIcon">4</span>
        <span class="steppsText">转让交官</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem">
        <span class="numIcon">5</span>
        <span class="steppsText">交官完成</span>
      </span>
    </div>
    <div class="main">
      <div class="tips" v-if="false">
        <div class="warning">
          <img src="@/assets/images/tradeMarkSales/icon-warn-st.png" alt="" />
          <span class="tipsText">
            请发送<span class="info">商标转让协议</span>并通知买方完成协议签署
          </span>
        </div>
        <div class="success">
          <img src="@/assets/images/tradeMarkSales/icon-success-st.png" alt="" />
          <span class="tipsText">
            您已成功完成该笔交易
          </span>
        </div>
        <div class="statusTips">
          <img src="@/assets/images/tradeMarkSales/success-large.png" alt="" />
          <span class="tipsText">恭喜，商标转让已完成！</span>
        </div>
        <div class="statusTips">
          <img src="@/assets/images/tradeMarkSales/fail-large.png" alt="" />
          <span class="tipsText">订单已取消</span>
        </div>
      </div>
      <div class="content">
        <!-- 商标转让协议 -->
        <tm-transfer-agmt class="contentItem"></tm-transfer-agmt>
        <!-- 商标公证信息 -->
        <tm-notary-data class="contentItem"></tm-notary-data>
        <!-- 商标转让信息 -->
        <tm-transfer-data class="contentItem"></tm-transfer-data>
        <!-- 订单信息 -->
        <order-info class="contentItem"></order-info>
        <!-- 转让商标信息 -->
        <transferred-tm class="contentItem"></transferred-tm>
        <!-- 买卖方信息 -->
        <buyer-seller-info class="contentItem"></buyer-seller-info>
        <!-- 相关文件展示 -->
        <docs-exhibition class="contentItem"></docs-exhibition>
      </div>
    </div>
    <div class="bottomBox">
      <!-- <el-button class="cancelOrder" @click="cancelOrder">取消订单</el-button> -->
      <el-button class="modifyContractData" @click="modifyContractData">修改合同信息</el-button>
      <el-button class="nextStep" @click="nextStep">下一步</el-button>
    </div>
    <cancel-order :cancelOrderChange="cancelOrderChange" :cancelOrderId="cancelOrderId"></cancel-order>
  </div>
</template>

<script>
  import tmTransferAgmt from './components/tmTransferAgmt'
  import tmNotaryData from './components/tmNotaryData'
  import tmTransferData from './components/tmTransferData'
  import orderInfo from './components/orderInfo'
  import transferredTm from './components/transferredTm'
  import buyerSellerInfo from './components/buyerSellerInfo'
  import docsExhibition from './components/docsExhibition'
  import cancelOrder from './components/cancelOrder.vue'
  export default {
    name: '',
    components: {
      tmTransferAgmt,
      tmNotaryData,
      tmTransferData,
      orderInfo,
      transferredTm,
      buyerSellerInfo,
      docsExhibition,
      cancelOrder,
    },
    data() {
      return {
        cancelOrderChange: 0,
        cancelOrderId: '',
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      cancelOrder(row) {
        this.cancelOrderChange++
        this.cancelOrderId = '1111111111111111111'
      },
      modifyContractData() {},
      nextStep() {},
    },
  }
</script>

<style lang='scss' scoped>
  #orderMagDetail {
    box-sizing: border-box;
    padding: 10px;

    .steps {
      width: 100%;
      height: 52px;
      background: #FFFFFF;
      box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
      border-radius: 4px;
      box-sizing: border-box;
      padding: 0 200px;
      display: flex;
      flex-direction: row;
      justify-content: space-evenly;
      align-items: center;

      .stepsItem {
        .numIcon {
          display: inline-block;
          width: 20px;
          line-height: 20px;
          text-align: center;
          background: #F4F4F4;
          border-radius: 50%;
          color: #CCCCCC;
        }

        .steppsText {
          font-family: MicrosoftYaHei;
          font-size: 14px;
          color: #999999;
          margin-left: 6px;
        }
      }

      .active {
        .numIcon {
          background: #FF7200;
          color: #fff;
        }

        .steppsText {
          color: #222222;
        }
      }

      .dashed {
        display: inline-block;
        width: 8%;
        border-bottom: 1px dashed #ccc;
      }
    }

    .main {
      margin-bottom: 56px;
      margin-top: 10px;

      .tips {
        .tipsText {
          color: #3f3f3f;
        }

        .info {
          color: #FF9900;
        }

        .warning {
          height: 30px;
          line-height: 30px;
          text-align: center;
          background: #FFF1E6;
          border-radius: 2px;
          margin-bottom: 5px;
          font-size: 12px;
          color: #3F3F3F;

          img {
            vertical-align: sub;
            margin-right: 4px;
            display: inline-block;
            width: 14px;
            height: 14px;
          }
        }

        .success {
          height: 30px;
          line-height: 30px;
          text-align: center;
          background: #E7F9E5;
          border-radius: 2px;
          margin-bottom: 5px;
          font-size: 12px;
          color: #3F3F3F;

          img {
            vertical-align: sub;
            margin-right: 4px;
            display: inline-block;
            width: 14px;
            height: 14px;
          }
        }

        .statusTips {
          display: inline-block;
          box-sizing: border-box;
          width: 100%;
          text-align: center;
          padding: 24px;
          background: #FFFFFF;
          box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
          border-radius: 4px;
          margin-bottom: 5px;

          img {
            display: inline-block;
            width: 80px;
            height: 80px;
            vertical-align: middle;
          }

          .tipsText {
            font-weight: bold;
            font-size: 14px;
            color: #222222;
            line-height: 80px;
            display: inline-block;
            margin-left: 16px;
          }
        }
      }

      .content {
        .contentItem {
          box-sizing: border-box;
          padding: 16px 30px 24px;
          background: #fff;
          margin-bottom: 10px;
        }

        #tmNotaryData {
          padding-bottom: 14px;
        }
      }
    }

    .bottomBox {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      display: inline-block;
      height: 56px;
      background: #FFFFFF;
      box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
      padding: 12px 40px;
      box-sizing: border-box;
      text-align: right;

      .el-button {
        width: 140px;
        height: 32px;
        line-height: 32px;
        padding: 0;
        border: none;
      }

      .cancelOrder {
        background: rgba(255, 102, 85, 0.1);
        color: #FF6655;
      }

      .cancelOrder:hover {
        background: #FF6655;
        color: #FFFFFF;
      }

      .modifyContractData {
        background: rgba(255, 114, 0, 0.12);
        color: #FF7200;
      }

      .modifyContractData:hover {
        background: #FF9900;
        color: #FFFFFF;
      }

      .nextStep {
        background: #FF7200;
        color: #fff;
      }

      .nextStep:hover {
        background: #FF7200;
        opacity: 0.8;
        color: #fff;
      }
    }
  }
</style>