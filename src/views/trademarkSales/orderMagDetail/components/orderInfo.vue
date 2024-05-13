<template>
  <!-- 订单信息 -->
  <div id="orderInfo">
    <div class="itemTitle">
      <span class="title">订单信息</span>
      <div class="tip tipStyB">
        <img src="@/assets/images/common/warning03.png" alt="" />
        请注意：该订单不做公证
      </div>
      <div class="orderInfoTitleR">
        <span>188****0907</span>
        <span>2023-09-09 15:34:56</span>
        <span>JY2020073019231010304X</span>
        <span>取消订单</span>
      </div>
    </div>
    <div class="content">
      <div class="contL">
        <span v-if="false">
          <div class="contLItem">
            <div class="CLItitle">买方首款应付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">￥22500</div>
              <div class="uploadFile" v-if="false">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
              <div class="reloadFile">
                <img src="@/assets/images/tradeMarkSales/money.png" alt="" />
                <span class="payTime">2023-09-09 13:33:32 买方已付</span>
                <span class="reload">重新上传</span>
              </div>
            </div>
          </div>
          <div class="contLItem">
            <div class="CLItitle">买方尾款应付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">￥22500</div>
              <div class="uploadFile">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
            </div>
          </div>
        </span>
        <span>
          <div class="contLItem" style="line-height: 50px;">
            <div class="CLItitle">买方首款应付：</div>
            <div class="CLIinfo">
              <div class="CLIMoney">￥22500</div>
              <div class="uploadFile" v-if="true">
                <img src="@/assets/images/tradeMarkSales/icon-sc1.png" alt="" />付款凭证
              </div>
              <div class="reloadFile" v-if="false">
                <img src="@/assets/images/tradeMarkSales/money.png" alt="" />
                <span class="payTime">2023-09-09 13:33:32 买方已付</span>
                <span class="reload">重新上传</span>
              </div>
            </div>
          </div>
        </span>
      </div>
      <div class="contR">
        <div class="contLItem">
          <div class="CLItitle">订单总额：</div>
          <div class="CLIinfo">
            <div class="CLIMoney">￥45000</div>
          </div>
        </div>
        <div class="contLItem">
          <div class="CLItitle">已付金额：</div>
          <div class="CLIinfo">
            <div class="CLIMoney">￥45000
              <div class="info">（首款已付）</div>
            </div>
          </div>
        </div>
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

          .reload {
            text-decoration: underline;
            margin-left: 20px;
          }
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