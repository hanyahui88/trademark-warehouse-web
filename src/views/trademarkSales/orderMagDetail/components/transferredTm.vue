<template>
  <!-- 转让商标信息 -->
  <div id="transferredTm">
    <div class="itemTitle">
      <span class="title">转让商标信息</span>
    </div>
    <div class="content">
      <div class="contentItem" v-for="(item,index) in contentVal" :key="index">
        <div class="itemTitle">
          <div class="name">{{ item.name }}</div>
          <div class="company">{{ item.company }}</div>
        </div>
        <div class="itemContent">
          <div class="icon">
            <img :src="item.icon" alt="" />
          </div>
          <div class="contentInfoBox">
            <div class="contentInfo" v-for="(brandItem, index) in item.brandArr" :key="index">
              <div class="brandType">
                {{ brandItem.brandType }}
                <div class="brandStatus">
                  (已注册-<div class="orderId">{{ brandItem.brandStatus }}</div>)</div>
              </div>
              <div class="price">{{ brandItem.price }}</div>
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
        contentVal: [{
          name: '美团 MEITUAN',
          company: '广州星旷智能卡科技有限公司',
          icon: 'https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg',
          brandArr: [{
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }]
        }, {
          name: '美团 MEITUAN',
          company: '广州星旷智能卡科技有限公司',
          icon: 'https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg',
          brandArr: [{
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }]
        }, {
          name: '美团 MEITUAN',
          company: '广州星旷智能卡科技有限公司',
          icon: 'https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg',
          brandArr: [{
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }, {
            brandType: '03类 日化用品',
            brandStatus: '37033543',
            price: '￥18000.00',
          }]
        }],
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

  #transferredTm {
    .contentItem {
      .itemTitle {
        display: inline-block;
        width: 100%;
        height: 38px;
        padding: 10px;
        box-sizing: border-box;
        background: #F9F9F9;

        .name {
          display: inline-block;
          font-weight: bold;
          font-size: 13px;
          color: #222222;
        }

        .company {
          display: inline-block;
          font-size: 13px;
          color: #999999;
          margin-left: 16px;
        }
      }

      .itemContent {
        width: 100%;
        height: 80px;
        display: flex;
        box-sizing: border-box;

        .icon {
          display: inline-block;
          width: 120px;

          img {
            display: inline-block;
            width: 80px;
            height: 80px;
            border: 1px solid #F5F5F5;
            margin-right: 40px;
          }
        }

        .contentInfoBox {
          display: flex;
          overflow: auto;
        }

        .contentInfo {
          margin-right: 50px;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;


          .brandType {
            font-size: 12px;
            color: #333333;
            line-height: 20px;
            display: flex;
            width: 200px;

            .brandStatus {
              font-size: 12px;
              color: #666666;
              margin-left: 10px;

              .orderId {
                display: inline-block;
              }
            }
          }

          .price {
            font-size: 14px;
            color: #333333;
          }
        }
      }
    }
  }

  ::-webkit-scrollbar {
    width: 2px;
    height: 5px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>