<template>
  <!-- 买卖方信息 -->
  <div id="buyerSellerInfo">
    <div class="BSItem">
      <div class="itemTitle">
        买方
        <div class="titleType">个人</div>
      </div>
      <div class="itemInfo">
        <div class="infoTitle">
          王大宝 - 432101196809101092
        </div>
        <div class="infoTel">
          13399393040 - 王大宝
        </div>
        <div class="address">
          福建省邵武市解放西路382号
        </div>
      </div>
    </div>
    <div class="BSItem">
      <div class="itemTitle">
        卖方
        <div class="titleType">企业</div>
      </div>
      <div class="itemInfo">
        <div class="infoTitle">
          天津权大师科技有限公司
        </div>
        <div class="infoTel">
          13899831102 - 王明
        </div>
        <div class="address">
          广东省潮州市潮安区东凤镇东四村府长虹路中段雅嘉工广东省潮州市潮安区东凤镇东四村府长虹路中段雅嘉工
        </div>
      </div>
    </div>
    <div class="BSItem">
      <div class="itemTitle">
        收款主体
      </div>
      <div class="itemInfo">
        <div class="infoTitle">
          天津权大师科技有限公司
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

  #buyerSellerInfo {
    display: flex;
    flex-direction: row;
    justify-content: space-between;

    .BSItem {
      display: inline-block;
      width: 32%;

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
      }
    }

    .BSItem:nth-of-type(1) .itemTitle .titleType {
      color: #FF9900;
      background: rgba(255, 153, 0, 0.1);
    }

    .BSItem:nth-of-type(2) .itemTitle .titleType {
      color: #1C86FF;
      background: rgba(0, 153, 255, 0.1);
    }
  }
</style>