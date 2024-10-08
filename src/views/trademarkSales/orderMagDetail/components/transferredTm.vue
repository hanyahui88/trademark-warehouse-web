<template>
  <!-- 转让商标信息 -->
  <div id="transferredTm">
    <div class="itemTitle">
      <span class="title">转让商标信息</span>
    </div>
    <div class="content">
      <div class="contentItem" v-for="(item,index) in detailInfo.order.showDtoList" :key="index">
        <div class="itemTitle">
          <div class="name">{{ item.tmName }}</div>
          <div class="company">{{ item.applicant }}</div>
        </div>
        <div class="itemContent">
          <div class="icon">
            <img :src="item.logo" alt="" />
          </div>
          <div class="contentInfoBox">
            <div class="contentInfo" v-for="(brandItem, index) in item.tmInfoList" :key="index">
              <div class="brandType">
                {{ cgList[brandItem['intCls'] - 1] ? cgList[brandItem['intCls'] - 1]['dictLabel'] : '--' }}
                {{ brandItem.brandType }}
              </div>
              <div class="brandStatus">
                {{ brandItem.statusName==null?'':brandItem.statusName + '-' }}-<div class="orderId textBtn" @click="goBrandInfo(brandItem.regNo,brandItem.intCls)">{{ brandItem.regNo }}</div>
              </div>
              <!-- <div class="price">{{ brandItem.price }}</div> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    sysDict
  } from '@/apis/common/common';
  import base from '@/utils/js/base';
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
    components: {},
    data() {
      return {
        cgList: [],
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.getCategory();
    },

    methods: {
      getCategory() {
        sysDict({
          dictType: "BRAND_CLASS"
        }).then(res => {
          this.cgList = res.data
        })
      },
      goBrandInfo(regNo,intCls) {
        let brandInfoPage = `${location.protocol}//${location.host}/trademarkDetails?satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}&regNo=${regNo}&intCls=${intCls}`;
        window.open(brandInfoPage, '_blank', 'width=1200, height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
      },
    },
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
          font-weight: normal;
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
        margin-bottom: 10px;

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
            width: 120px;
          }

          .brandStatus {
            font-size: 12px;
            color: #666666;

            .orderId {
              display: inline-block;
            }
            .textBtn{
              cursor: pointer;
              text-decoration: underline
            }
            .textBtn:hover{
              color: #ff7200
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
</style>