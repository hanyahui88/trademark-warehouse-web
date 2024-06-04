<template>
  <!-- 买卖方信息 -->
  <div id="buyerSellerInfo">
    <div class="BSItem" v-if="detailInfo.buyer">
      <div class="itemTitle">
        买方
        <div class="titleType" :class="detailInfo.buyer.ownerType == 0?'titleTypeA':'titleTypeB'">
          {{detailInfo.buyer.ownerType == 0?'个人':'公司'}}
        </div>
      </div>
      <div class="itemInfo">
        <div class="infoTitle" v-if="detailInfo.buyer.ownerType == 0">
          <el-tooltip class="item" effect="light"
            :content="detailInfo.buyer.name+(detailInfo.buyer.idCard?' - '+detailInfo.buyer.idCard:'')"
            placement="top-start">
            <span
              style="cursor: pointer;">{{ detailInfo.buyer.name }}{{ detailInfo.buyer.idCard?' - '+detailInfo.buyer.idCard:'' }}</span>
          </el-tooltip>
        </div>
        <div class="infoTitle" v-if="detailInfo.buyer.ownerType == 1">
          <el-tooltip class="item" effect="light" :content="detailInfo.buyer.name" placement="top-start">
            <span style="cursor: pointer;">{{ detailInfo.buyer.name }}</span>
          </el-tooltip>
        </div>
        <div class="infoTel">
          <el-tooltip class="item" effect="light"
            :content="detailInfo.buyer.contactTel+(detailInfo.buyer.contactName?' - '+detailInfo.buyer.contactName:'')"
            placement="top-start">
            <span
              style="cursor: pointer;">{{detailInfo.buyer.contactTel}}{{ detailInfo.buyer.contactName?' - '+detailInfo.buyer.contactName:'' }}</span>
          </el-tooltip>
        </div>
        <div class="address">
          <el-tooltip class="item" effect="light" :content="detailInfo.buyer.address" placement="top-start">
            <span style="cursor: pointer;">{{detailInfo.buyer.address}}</span>
          </el-tooltip>
        </div>
      </div>
    </div>
    <div class="BSItem" v-if="detailInfo.seller">
      <div class="itemTitle">
        卖方
        <div class="titleType" :class="detailInfo.seller.ownerType == 0?'titleTypeA':'titleTypeB'">
          {{detailInfo.seller.ownerType == 0?'个人':'公司'}}
        </div>
      </div>
      <div class="itemInfo">
        <div class="infoTitle" v-if="detailInfo.seller.ownerType == 0">
          <el-tooltip class="item" effect="light"
            :content="detailInfo.seller.name+(detailInfo.seller.idCard?' - '+detailInfo.seller.idCard:'')"
            placement="top-start">
            <span
              style="cursor: pointer;">{{ detailInfo.seller.name }}{{ detailInfo.seller.idCard?' - '+detailInfo.seller.idCard:'' }}</span>
          </el-tooltip>
        </div>
        <div class="infoTitle" v-if="detailInfo.seller.ownerType == 1">
          <el-tooltip class="item" effect="light" :content="detailInfo.seller.name" placement="top-start">
            <span style="cursor: pointer;">{{ detailInfo.seller.name }}</span>
          </el-tooltip>
        </div>
        <div class="infoTel">
          <el-tooltip class="item" effect="light"
            :content="detailInfo.seller.contactTel+(detailInfo.seller.contactName?' - '+detailInfo.seller.contactName:'')"
            placement="top-start">
            <span
              style="cursor: pointer;">{{detailInfo.seller.contactTel}}{{detailInfo.seller.contactName?' - '+detailInfo.seller.contactName:''}}</span>
          </el-tooltip>
        </div>
        <div class="address">
          <el-tooltip class="item" effect="light" :content="detailInfo.seller.address" placement="top-start">
            <span style="cursor: pointer;">{{detailInfo.seller.address}}</span>
          </el-tooltip>
        </div>
      </div>
    </div>
    <div class="BSItem" v-if="detailInfo.payOrder && detailInfo.payOrder.length > 0">
      <div class="itemTitle">
        收款主体
      </div>
      <div class="itemInfo">
        <div class="infoTitle">
          <el-tooltip class="item" effect="light" :content="detailInfo.payOrder[0].receiveName" placement="top-start">
            <span style="cursor: pointer;">{{detailInfo.payOrder[0].receiveName }}</span>
          </el-tooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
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

  #buyerSellerInfo {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;

    .BSItem {
      display: inline-block;
      width: 32%;
      margin-right: 14px;

      .itemTitle {
        font-weight: bold;
        font-size: 14px;
        color: #222222;
        display: flex;
      }

      .itemTitle .titleType {
        display: inline-block;
        width: 34px;
        height: 18px;
        line-height: 18px;
        text-align: center;
        border-radius: 2px;
        font-weight: 400;
        font-size: 12px;
        margin-left: 5px;
        position: relative;
        top: -1px;
      }

      .itemInfo {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 100%;
        height: 111px;
        background: #FAFAFA;
        border-radius: 4px;
        box-sizing: border-box;
        padding: 20px;

        .infoTitle {
          font-weight: bold;
          font-size: 13px;
          color: #222222;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .infoTel,
        .address {
          font-size: 13px;
          color: #666666;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .infoTitle,
        .infoTel,
        .address {
          span {
            display: inline-block;
            max-width: 100%;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }
        }
      }
    }

    .titleTypeA {
      color: #FF9900;
      background: rgba(255, 153, 0, 0.1);
    }

    .titleTypeB {
      color: #1C86FF;
      background: rgba(0, 153, 255, 0.1);
    }
  }
</style>