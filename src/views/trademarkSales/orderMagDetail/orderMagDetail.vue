<template>
  <div id="orderMagDetail" v-loading="loading" v-if="detailInfo.order">
    <div class="steps">
      <span class="stepsItem" :class="stepsNo<1?'':'active'">
        <span class="numIcon">1</span>
        <span class="steppsText">协议签署</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem" :class="stepsNo<2?'':'active'">
        <span class="numIcon">2</span>
        <span class="steppsText">转让付款</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem" :class="stepsNo<3?'':'active'">
        <span class="numIcon">3</span>
        <span class="steppsText">公证办理</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem" :class="stepsNo<4?'':'active'">
        <span class="numIcon">4</span>
        <span class="steppsText">转让交官</span>
      </span>
      <span class="dashed"></span>
      <span class="stepsItem" :class="stepsNo<5?'':'active'">
        <span class="numIcon">5</span>
        <span class="steppsText">交官完成</span>
      </span>
    </div>
    <div class="main">
      <div class="tips" v-if="true">
        <div class="warning" v-if="stepsNo<5">
          <img src="@/assets/images/tradeMarkSales/icon-warn-st.png" alt="" />
          <span class="tipsText">
            {{tipsTextInfoMap[stepsNo].textA}}<span
              class="info">{{tipsTextInfoMap[stepsNo].textB}}</span>{{tipsTextInfoMap[stepsNo].textC}}
          </span>
        </div>
        <div class="success" v-if="stepsNo==5">
          <img src="@/assets/images/tradeMarkSales/icon-success-st.png" alt="" />
          <span class="tipsText">
            您已成功完成该笔交易
          </span>
        </div>
        <div class="statusTips" v-if="stepsNo==5">
          <img src="@/assets/images/tradeMarkSales/success-large.png" alt="" />
          <span class="tipsText">恭喜，商标转让已完成！</span>
        </div>
        <div class="statusTips" v-if="stepsNo ==6" style="display: flex;justify-content: center;flex-direction: row;">
          <img src="@/assets/images/tradeMarkSales/fail-large.png" alt="" />
          <span class="tipsText"
            style="line-height: normal;text-align: left;display: flex;flex-direction: column;justify-content: space-evenly;">
            <p style="height: 20px;">订单已取消</p>
            <p style="color: #FF6655;font-size: 12px;font-weight: normal;line-height: 20px;">
              {{ detailInfo.order.orderCancelReason }}</p>
          </span>
        </div>
      </div>
      <div class="content">
        <!-- 商标转让协议 -->
        <tm-transfer-agmt class="contentItem" v-if="stepsNo == 1" :detailInfo="detailInfo"
          @getOrderDetail="getOrderDetail"></tm-transfer-agmt>
        <!-- 商标公证信息 -->
        <tm-notary-data v-if="detailInfo.order.notarizationType != 0 && stepsNo == 3" class="contentItem"
          :detailInfo="detailInfo" @getOrderDetail="getOrderDetail">
        </tm-notary-data>
        <!-- 商标转让信息 -->
        <tm-transfer-data v-if="stepsNo == 4" class="contentItem" :stepsNo="stepsNo" @getOrderDetail="getOrderDetail"
          ref="tmtransferdata" :detailInfo="detailInfo"></tm-transfer-data>
        <!-- 订单信息 -->
        <order-info @getOrderDetail="getOrderDetail" class="contentItem" :detailInfo="detailInfo"></order-info>
        <!-- 转让商标信息 -->
        <transferred-tm class="contentItem" :detailInfo="detailInfo"></transferred-tm>
        <!-- 买卖方信息 -->
        <buyer-seller-info class="contentItem" :detailInfo="detailInfo"></buyer-seller-info>
        <!-- 相关文件展示 -->
        <docs-exhibition v-if="orderFileList.length>0" class="contentItem" @getOrderDetail="getOrderDetail"
          :detailInfo="detailInfo" :stepsNo="stepsNo">
        </docs-exhibition>
        <!-- 商标转让信息 -->
        <tm-transfer-data v-if="stepsNo == 5|| stepsNo == 6" :stepsNo="stepsNo" class="contentItem"
          @getOrderDetail="getOrderDetail" :detailInfo="detailInfo">
        </tm-transfer-data>
      </div>
    </div>
    <div class="bottomBox">
      <el-button class="goBack" @click="goBack">返回</el-button>
      <el-button class="modifyContractData"
        v-if="from=='list'&& rolePermissionList.some(obj => obj.code == 'brand_sell_order_update_contract') &&stepsNo < 5"
        @click="modifyContractData">修改合同信息
      </el-button>
      <el-button class="nextStep" v-if="from=='list'&&stepsNo < 5" @click="nextStep">下一步</el-button>
    </div>
    <cancel-order :cancelOrderChange="cancelOrderChange" :cancelOrderId="cancelOrderId"></cancel-order>
  </div>
</template>

<script>
  import * as type from "@/store/mutation-types";
  import tmTransferAgmt from './components/tmTransferAgmt'
  import tmNotaryData from './components/tmNotaryData'
  import tmTransferData from './components/tmTransferData'
  import orderInfo from './components/orderInfo'
  import transferredTm from './components/transferredTm'
  import buyerSellerInfo from './components/buyerSellerInfo'
  import docsExhibition from './components/docsExhibition'
  import cancelOrder from './components/cancelOrder.vue'
  import {
    getOrderDetail,
    updateOrderStatus
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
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
        loading: false,
        cancelOrderChange: 0,
        cancelOrderId: '',
        detailInfo: {},
        stepsNo: 2,
        from: null,
        orderFileList: [],
        stateMap: {
          10: 1,
          20: 2,
          30: 3,
          40: 4,
          50: 5,
          70: 6
        },
        tipsTextInfoMap: {
          1: {
            textA: '请发送',
            textB: '商标转让协议',
            textC: '并通知买方完成协议签署',
          },
          2: {
            textA: '请发送',
            textB: '商标转让付款单',
            textC: '给买方尽快完成付款',
          },
          3: {
            textA: '请尽快上传',
            textB: '商标公证书',
            textC: '，完成后发买方支付尾款',
          },
          4: {
            textA: '请尽快上传',
            textB: '商标转让申请受理通知书',
            textC: '以便完成转让交官',
          },
        }
      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    watch: {},
    created() {},
    mounted() {
      window.addEventListener('visibilitychange', this.handleWindowFocus);
      this.from = this.$route.query.from
      this.getOrderDetail()
    },
    methods: {
      async getOrderDetail() {
        this.loading = true
        await getOrderDetail({
          orderNo: this.$route.query.orderNo
        }).then(res => {
          this.loading = false
          if (res.success) {
            this.detailInfo = res.data
            this.stepsNo = this.stateMap[res.data.order.flow2State]
            this.detailInfo.orderFileList.forEach(element => {
              if ([110, 115, 125, 25, 45].indexOf(element.contractType) > -1) {
                this.orderFileList.push(element)
              }
            });
          }
        })
      },
      cancelOrder(row) {
        this.cancelOrderChange++
        this.cancelOrderId = ''
      },
      goBack() {
        this.$router.go(-1)
      },
      modifyContractData() {
        this.$store.commit(`userInfo/${type.setCurPagePath}`, 'brand_sell_contract');
        this.$router.push({
          path: '/contractGenerate',
          query: {
            contractNo: this.detailInfo.order.contractNo,
            type: 'edit'
          }
        })
      },
      nextStep() {
        // 合同审核状态是3则可以提交
        if (this.detailInfo.order.status != 3) {
          this.$message.warning('合同审核状态不是已通过')
          return
        }
        // 商标转让协议
        if (this.stepsNo == 1) {
          let fileNum = 0
          this.detailInfo.orderFileList.forEach(element => {
            if (element.contractType == 25) {
              fileNum++
            }
          });
          if (fileNum == 0) {
            this.$message.warning('请上传商标转让协议文件')
            return
          }
        }
        // 是否上传公证书
        if (this.stepsNo == 3 && this.detailInfo.order.notarizationType != 0) { //首尾款校验尾款
          let fileNum = 0
          this.detailInfo.orderFileList.forEach(element => {
            if (element.contractType == 45) {
              fileNum++
            }
          });
          if (fileNum == 0) {
            this.$message.warning('请上传公证书文件')
            return
          }
        }
        // 是否核款
        if (this.stepsNo == 2) { //全款必交 首尾款只校验首款
          if (this.detailInfo.payOrder[0].verificationState != 1) {
            if (this.detailInfo.payOrder.length > 1) {
              this.$message.warning('当前首款尚未核款')
              return
            } else if (this.detailInfo.payOrder.length == 1) {
              this.$message.warning('当前订单尚未核款')
              return
            }
          }
        }
        if (this.stepsNo == 3) { //首尾款校验尾款
          if (this.detailInfo.payOrder.length > 1) {
            if (this.detailInfo.payOrder[1].verificationState != 1) {
              this.$message.warning('当前尾款尚未核款')
              return
            }
          }
        }
        this.updateOrderStatus()
        document.documentElement.scrollTop = document.body.scrollTop = 0;
        // 《商标转让申请受理通知书》必须全部上传完成
        // if (this.stepsNo == 4) {
        //   let fileNum = 0
        //   let fileNumNew = 0
        //   this.detailInfo.order.showDtoList.forEach(element => {
        //     element.tmInfoList.forEach(el => {
        //       fileNum++
        //     });
        //   });
        //   this.detailInfo.orderFileList.forEach(element => {
        //     if (element.contractType == 85) {
        //       fileNumNew++
        //     }
        //   });
        //   if (fileNum == fileNumNew) {
        //     this.updateOrderStatus()
        //   } else {
        //     this.$message.warning('必须上传所有商标的《商标转让申请受理通知书》')
        //   }
        // }
      },
      handleWindowFocus() {
        this.getOrderDetail()
      },
      async updateOrderStatus() {
        this.loading = true
        await updateOrderStatus({
          orderNo: this.$route.query.orderNo
        }).then(res => {
          this.loading = false
          if (res.success) {
            this.$message.success('操作成功')
            this.getOrderDetail()
          }
        })
      }
    },
    beforeDestroy() {
      window.removeEventListener('visibilitychange', this.handleWindowFocus)
    }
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
          font-size: 12px;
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
          margin-bottom: 10px;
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
          margin-bottom: 10px;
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
          margin-bottom: 10px;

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
          box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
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

      .goBack {
        border: 1px solid #CCCCCC;
        background: #fff;
        color: #333;
      }

      .goBack:hover {
        background: #FFF7F1;
        border-radius: 2px;
        border: 1px solid #FFDCC0;
        color: #ff7200;
      }
    }
  }
</style>