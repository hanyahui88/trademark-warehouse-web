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
          <span class="tipsText" style="line-height: 60px;text-align: left;">
            <p style="height: 20px;">订单已取消</p>
            <p style="height: 20px;color: #FF6655;font-size: 12px;font-weight: normal;">取消原因取消原因取消原因取消原因</p>
          </span>
        </div>
      </div>
      <div class="content">
        <!-- 商标转让协议 -->
        <tm-transfer-agmt class="contentItem" v-if="stepsNo == 1" :detailInfo="detailInfo"></tm-transfer-agmt>
        <!-- 商标公证信息 -->
        <tm-notary-data v-if="detailInfo.order.notarizationType != 0 && stepsNo == 3" class="contentItem"
          :detailInfo="detailInfo">
        </tm-notary-data>
        <!-- 商标转让信息 -->
        <tm-transfer-data v-if="stepsNo == 4" class="contentItem" :detailInfo="detailInfo"></tm-transfer-data>
        <!-- 订单信息 -->
        <order-info @getOrderDetail="getOrderDetail" class="contentItem" :detailInfo="detailInfo"></order-info>
        <!-- 转让商标信息 -->
        <transferred-tm class="contentItem" :detailInfo="detailInfo"></transferred-tm>
        <!-- 买卖方信息 -->
        <buyer-seller-info class="contentItem" :detailInfo="detailInfo"></buyer-seller-info>
        <!-- 相关文件展示 -->
        <docs-exhibition v-if="detailInfo.orderFileList.length>0" class="contentItem" :detailInfo="detailInfo">
        </docs-exhibition>
        <!-- 商标转让信息 -->
        <tm-transfer-data v-if="stepsNo == 5|| stepsNo == 6" class="contentItem" :detailInfo="detailInfo">
        </tm-transfer-data>
      </div>
    </div>
    <div class="bottomBox" v-if="stepsNo<5">
      <!-- <el-button class="cancelOrder" @click="cancelOrder">取消订单</el-button> -->
      <el-button class="modifyContractData" v-if="detailInfo.isEdit" @click="modifyContractData">修改合同信息</el-button>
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
  import {
    getOrderDetail,
    updateOrderStatus
  } from '@/apis/trademarkSales/consultMag';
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
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.getOrderDetail()
    },

    methods: {
      async getOrderDetail() {
        // this.loading = true
        // await getOrderDetail({
        //   orderNo: this.$route.query.orderNo
        // }).then(res => {
        //   this.loading = false
        //   if (res.success) {

        //   }
        // })





        let res = {
          "msg": "",
          "code": "",
          "data": {
            "order": {
              "contractNo": "123123",
              "orderNo": "123123",
              "total": 321321,
              "agentIncome": 321321,
              "sellerFirstCharge": 321321,
              "sellerFinalCharge": 321321,
              "payType": 2,
              "flowState": 321321,
              "flow2State": 20,
              "flowStateName": "123123",
              "flow2StateName": "123123",
              "transferType": 321321,
              "transferAgencyName": "123123",
              "notarizationType": 1,
              "createTime": "123123",
              "finishTime": "123123",
              "tmInfo": "123123",
              "tmInfoList": [{
                "tmName": "123123",
                "regNo": "123123",
                "intCls": "123123",
                "intClsName": "123123",
                "statusName": "123123",
                "regDate": "123123",
                "goods": "123123",
                "goodsStr": "123123",
                "privateDateStart": "123123",
                "privateDateEnd": "123123",
                "encryptionKey": "123123",
                "announcemenIssue": "123123",
                "announcemenIssueUrl": "123123",
                "announcementDate": "123123",
                "regIssue": "123123",
                "regIssueUrl": "123123",
                "appDate": "123123",
                "sourceGoods": "123123",
                "sourceGoodList": [{
                  "code": "123123",
                  "name": "123123",
                  "status": "123123"
                }],
                "lastFlows": "123123",
                "applicant": "123123",
                "offerPrice": 321321
              }],
              "showDtoList": [{
                "tmName": "123123",
                "regNo": "123123",
                "applicant": "123123",
                "logo": "123123",
                "tmInfoList": [{
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }]
              }, {
                "tmName": "123123",
                "regNo": "123123",
                "applicant": "123123",
                "logo": "123123",
                "tmInfoList": [{
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }, {
                  "tmName": "123123",
                  "regNo": "123123",
                  "intCls": "20",
                  "intClsName": "123123",
                  "statusName": "123123",
                  "regDate": "123123",
                  "goods": "123123",
                  "goodsStr": "123123",
                  "privateDateStart": "123123",
                  "privateDateEnd": "123123",
                  "encryptionKey": "123123",
                  "announcemenIssue": "123123",
                  "announcemenIssueUrl": "123123",
                  "announcementDate": "123123",
                  "regIssue": "123123",
                  "regIssueUrl": "123123",
                  "appDate": "123123",
                  "sourceGoods": "123123",
                  "sourceGoodList": [{
                    "code": "123123",
                    "name": "123123",
                    "status": "123123"
                  }],
                  "lastFlows": "123123",
                  "applicant": "123123",
                  "offerPrice": 321321
                }]
              }],
              "tmName": "123123",
              "applicant": "123123",
              "applicantShow": "123123",
              "logoUrl": "123123",
              "isAfterTransfer": 321321,
              "isAfterOfferInvoice": 321321,
              "isWithdrawFinalCharge": 321321,
              "materialServiceCharge": 321321,
              "isSellerInvoice": 321321,
              "agencyId": 321321,
              "agencyName": "123123",
              "couponCharge": 321321,
              "differenceCharge": 321321,
              "regNos": [
                "123123"
              ],
              "tmStr": "123123",
              "regStr": "123123",
              "regNum": 321321,
              "receiveName": "123123"
            },
            "isEdit": 1,
            "payOrder": [{
              "orderNo": "123123",
              "payType": 321321,
              "payTime": "123123",
              "payState": 0,
              "total": 321321,
              "invoiceCharge": 321321,
              "otherCost": 321321,
              "receiveId": 321321,
              "receiveName": "123123",
              "orderType": 321321,
              "couponCharge": 321321,
              "actualCharge": 321321
            }, {
              "orderNo": "123123",
              "payType": 321321,
              "payTime": "123123",
              "payState": 0,
              "total": 321321,
              "invoiceCharge": 321321,
              "otherCost": 321321,
              "receiveId": 321321,
              "receiveName": "123123",
              "orderType": 321321,
              "couponCharge": 321321,
              "actualCharge": 321321
            }],
            "seller": {
              "ownerType": 0,
              "name": "123123",
              "address": "123123",
              "contactName": "123123",
              "contactTel": "123123",
              "contactEmail": "123123",
              "idCard": "123123",
              "unifiedSocialCreditCode": "123123",
              "bank": "123123",
              "bankName": "123123",
              "bankUserName": "123123",
              "bankCardNo": "123123",
              "postcode": "123123",
              "isProvideInvoice": 321321,
              "updateInfos": "123123",
              "legalPerson": "123123",
              "provId": 321321,
              "provName": "123123",
              "cityId": 321321,
              "cityName": "123123",
              "areaId": 321321,
              "areaName": "123123",
              "bankReservedTel": "123123"
            },
            "buyer": {
              "ownerType": 1,
              "name": "123123",
              "address": "123123",
              "contactName": "123123",
              "contactTel": "123123",
              "contactEmail": "123123",
              "idCard": "123123",
              "unifiedSocialCreditCode": "123123",
              "bank": "123123",
              "bankName": "123123",
              "bankUserName": "123123",
              "bankCardNo": "123123",
              "postcode": "123123",
              "isProvideInvoice": 321321,
              "updateInfos": "123123",
              "legalPerson": "123123",
              "provId": 321321,
              "provName": "123123",
              "cityId": 321321,
              "cityName": "123123",
              "areaId": 321321,
              "areaName": "123123",
              "bankReservedTel": "123123"
            },
            "orderFileList": [{
              "id": "123123",
              "contractNo": "123123",
              "contractUrl": "123123",
              "contractType": 321321,
              "contractTypeName": "123123",
              "regNo": "123123",
              "orderNo": "123123"
            }, {
              "id": "123123",
              "contractNo": "123123",
              "contractUrl": "123123",
              "contractType": 321321,
              "contractTypeName": "123123",
              "regNo": "123123",
              "orderNo": "123123"
            }]
          }
        }

        this.detailInfo = res.data
        this.stepsNo = this.stateMap[res.data.order.flow2State]
      },
      cancelOrder(row) {
        this.cancelOrderChange++
        this.cancelOrderId = ''
      },
      modifyContractData() {},
      nextStep() {
        this.updateOrderStatus()
      },
      async updateOrderStatus() {
        this.loading = true
        await updateOrderStatus({
          orderNo: this.$route.query.orderNo
        }).then(res => {
          this.loading = false
          if (res.code === 200) {
            this.getOrderDetail()
            this.$message.success('操作成功')
          }
        })
      }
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