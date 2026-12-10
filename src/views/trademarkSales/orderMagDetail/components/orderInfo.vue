<template>
  <!-- 订单信息 -->
  <div id="orderInfo" v-if="detailInfo.order">
    <div class="itemTitle">
      <span class="title">订单信息</span>
      <div class="tip tipStyB">
        <img src="@/assets/images/common/warning03.png" alt="" />
        请注意：该订单<span v-if="detailInfo.order.notarizationType == 0">不</span>包公证，
        <span v-if="detailInfo.order.taxationType == 0">不</span>包税费，
        <span v-if="detailInfo.order.transferFeeType == 0">不</span>包转让费
      </div>
      <div class="orderInfoTitleR">
        <span>{{ encrptPhone(detailInfo.order.phone) }}</span>
        <span>{{ detailInfo.order.createTime }}</span>
        <span>{{ detailInfo.order.orderNo }}</span>
      </div>
    </div>
    <div class="content" v-if="key">
      <div class="contL">
        <span v-if="detailInfo.order.payType == 2">
          <div class="contLItem">
            <div class="CLItitle" v-if="detailInfo.payOrder[0].payState==0">买方首款应付：</div>
            <div class="CLItitle" v-if="detailInfo.payOrder[0].payState==1">买方首款已付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">
                {{detailInfo.payOrder[0].total?'￥'+detailInfo.payOrder[0].total/100:'--'}}</div>
              <div class="uploadFile" @click="uploadFile(detailInfo, 110, false)"
                v-if="from == 'list' && detailInfo.payOrder[0].payState == 0 && detailInfo.payOrder[0].contractUrl == null">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
              <div class="reloadFile" style="cursor: default;" v-if="detailInfo.payOrder[0].payState == 1">
                <img src="@/assets/images/tradeMarkSales/money.png" alt="" />
                <span class="payTime">{{detailInfo.payOrder[0].paymentTime}} 买方已付</span>
              </div>
              <span
                v-if="from == 'list' && detailInfo.payOrder[0].contractUrl != null && detailInfo.payOrder[0].payState == 0 "
                @click="uploadFile(detailInfo, 110, true, detailInfo.payOrder[0].id)" class="reload">重新上传</span>
            </div>
          </div>
          <div class="contLItem">
            <div class="CLItitle" v-if="detailInfo.payOrder[1].payState == 0">买方尾款应付：</div>
            <div class="CLItitle" v-if="detailInfo.payOrder[1].payState == 1">买方尾款已付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">
                {{detailInfo.payOrder[1].total?'￥'+detailInfo.payOrder[1].total/100:'--'}}</div>
              <div @click="uploadFile(detailInfo, 115, false)" class="uploadFile"
                v-if="from == 'list' && detailInfo.payOrder[0].payState == 1 && detailInfo.payOrder[1].payState == 0 && detailInfo.payOrder[1].contractUrl == null">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
              <div class="reloadFile" style="cursor: default;" v-if="detailInfo.payOrder[1].payState == 1">
                <img src="@/assets/images/tradeMarkSales/money.png" alt="" />
                <span class="payTime">{{detailInfo.payOrder[1].paymentTime}} 买方已付</span>
              </div>
              <span
                v-if="from == 'list' && detailInfo.payOrder[0].payState == 1 && detailInfo.payOrder[1].contractUrl != null && detailInfo.payOrder[1].payState == 0"
                @click="uploadFile(detailInfo, 115, true, detailInfo.payOrder[1].id)" class="reload">重新上传</span>
            </div>
          </div>
        </span>
        <span v-if="detailInfo.order.payType == 1">
          <div class="contLItem" style="line-height: 50px;">
            <div class="CLItitle">买方全款应付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">{{ detailInfo.payOrder[0].total ? '￥' + detailInfo.payOrder[0].total / 100 : '--' }}
              </div>
              <div @click="uploadFile(detailInfo, 125, false)" class="uploadFile"
                v-if="from == 'list' && detailInfo.payOrder[0].payState == 0 && detailInfo.payOrder[0].contractUrl == null">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
              <div class="reloadFile" v-if="detailInfo.payOrder[0].payState == 1">
                <img src="@/assets/images/tradeMarkSales/money.png" alt="" />
                <span class="payTime">{{detailInfo.payOrder[0].paymentTime}} 买方已付</span>
              </div>
              <span
                v-if="from == 'list' && detailInfo.payOrder[0].payState == 0 &&detailInfo.payOrder[0].contractUrl != null"
                @click="uploadFile(detailInfo, 125, true, detailInfo.payOrder[0].id)" class="reload">重新上传</span>
            </div>
          </div>
        </span>
      </div>
      <div class="contR">
        <div class="contLItem">
          <div class="CLItitle">订单总额：</div>
          <div class="CLIinfo">
            <div class="CLIMoney">{{ detailInfo.order.total ? '￥' + detailInfo.order.total / 100 : '--' }}</div>
          </div>
        </div>
        <div class="contLItem">
          <div class="CLItitle">已付金额：</div>
          <div class="CLIinfo">
            <div class="CLIMoney">{{ paidAmount }}
              <div class="info">{{ paidAmountInfo }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog class="uploadOrderfile" :visible.sync="uploadOrderfileShow" width="520px" height="562px"
      :title="dialogTitle" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <upload-orderfile v-if="uploadOrderfileShow" :upload-row="uploadRow" :upload-type="uploadType" :upload-id="uploadId"
        @closeDialog="closeDialog">
      </upload-orderfile>
    </el-dialog>
  </div>
</template>

<script>
  import uploadOrderfile from '../../orderMag/uploadOrderFile.vue'
  export default {
    props: {
      detailInfo: {
        type: Object,
        default: () => {
          return {}
        }
      }
    },
    name: '',
    components: {
      uploadOrderfile,
    },
    data() {
      return {
        uploadOrderfileShow: false,
        dialogTitle: '',
        key: 1,
        from: '',
        fileId:0,
      };
    },
    computed: {
      paidAmount() {
        if (this.detailInfo.order.payType == 1) {
          if (this.detailInfo.payOrder[0].payState == 1) {
            return '￥' + this.detailInfo.payOrder[0].total / 100
          } else {
            return '0'
          }
        } else if (this.detailInfo.order.payType == 2) {
          if (this.detailInfo.payOrder[0].payState == 1) {
            if (this.detailInfo.payOrder[1].payState == 1) {
              return '￥' + (Number(this.detailInfo.payOrder[0].total) + Number(this.detailInfo.payOrder[1].total)) / 100
            } else {
              return '￥' + this.detailInfo.payOrder[0].total / 100
            }
          } else {
            return '0'
          }
        }
        return '0'
      },
      paidAmountInfo() {
        if (this.detailInfo.order.payType == 1) {
          if (this.detailInfo.payOrder[0].payState == 1) {
            return '（已全部付款）'
          } else {
            return ''
          }
        } else if (this.detailInfo.order.payType == 2) {
          if (this.detailInfo.payOrder[0].payState == 1) {
            if (this.detailInfo.payOrder[1].payState == 1) {
              return '（已全部付款）'
            } else {
              return '（首款已付）'
            }
          } else {
            return ''
          }
        }
        return ''
      }
    },
    watch: {
      detailInfo(newVal) {
        let fileMap = {
          110: 1,
          115: 2,
          125: 3,
        }
        newVal.payOrder.forEach(element => {
          newVal.orderFileList.forEach(el => {
            if (element.orderType == fileMap[el.contractType]) {
              element['id'] = el.id
              element['contractUrl'] = el.contractUrl
              this.key++
            }
          });
        });
      }
    },
    created() {},
    mounted() {
      this.from = this.$route.query.from
      let fileMap = {
        110: 1,
        115: 2,
        125: 3,
      }
      this.detailInfo.payOrder.forEach(element => {
        this.detailInfo.orderFileList.forEach(el => {
          if (element.orderType == fileMap[el.contractType]) {
            element['id'] = el.id
            element['contractUrl'] = el.contractUrl
            this.key++
          }
        });
      });
    },

    methods: {
      uploadFile(row, key, isEdit, id) {
        this.uploadRow = row
        this.uploadRow['items'] = row.payOrder
        this.uploadRow['contractNo'] = row.order.contractNo
        this.uploadType = key
        if (isEdit) {
          this.uploadId = id
          this.dialogTitle = '重新上传付款凭证'
        } else {
          this.uploadId = ''
          this.dialogTitle = '上传付款凭证'
        }
        this.uploadOrderfileShow = true;
      },
      closeDialog() {
        this.uploadOrderfileShow = false;
        setTimeout(() => {
          this.$emit('getOrderDetail')
        }, 500);
      },
      encrptPhone(phone) {
        if (phone) {
          return phone.replace(/(\d{3})(\d{4})(\d{4})/, "$1****$3");
        }
        return '';
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import './orderMagDetail.scss';

  ::v-deep .uploadOrderfile .el-dialog__body {
    padding: 0;
  }

  #orderInfo {
    .itemTitle {
      width: 100%;

      .orderInfoTitleR {
        float: right;

        span {
          font-size: 12px;
          color: #666666;
          padding: 0 15px;
          border-right: 1px solid #E3E3E3;
          font-weight: normal;
        }

        span:nth-last-of-type(1) {
          padding-right: 0;
          border: none;
        }
      }
    }

    .content {
      display: flex;

      .contL,
      .contR {
        box-sizing: border-box;
        padding: 20px;
        width: 45%;
        height: 90px;
        background: #FAFAFA;
        border-radius: 4px;
      }

      .contL {
        .contLItem {
          display: flex;
          line-height: 30px;

          .CLItitle {
            font-weight: bold;
            font-size: 13px;
            color: #222222;
          }

          .CLIinfo {
            display: flex;

            .CLIMoney {
              font-weight: bold;
              font-size: 13px;
              color: #FF6655;
            }
          }
        }

        .uploadFile,
        .reloadFile {
          cursor: pointer;
          color: #1C86FF;
          margin-left: 20px;
          font-size: 12px;

          img {
            display: inline-block;
            width: 16px;
            height: 16px;
            margin-right: 4px;
            vertical-align: sub;
          }
        }

        .uploadFile {
          text-decoration: underline;
        }

        .payTime {
          text-decoration: none;
        }

        .reloadFile {
          color: #999;

        }

        .reload {
          color: #999;
          margin-left: 20px;
          font-size: 12px;
          text-decoration: underline;
          margin-left: 20px;
          cursor: pointer;
        }
      }

      .contR {
        background: #fff;
        margin-left: 52px;

        .contLItem {
          display: flex;
          line-height: 30px;

          .CLItitle {
            font-size: 13px;
            color: #262626;
          }

          .CLIMoney {
            font-weight: bold;
            font-size: 14px;
            color: #333333;
            display: flex;

            .info {
              font-weight: normal;
              font-size: 13px;
              color: #262626;
            }
          }
        }
      }
    }
  }
</style>