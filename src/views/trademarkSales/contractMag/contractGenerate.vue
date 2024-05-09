<template>
  <div id="contractGenerate" v-loading="homeLoading">
    <div class="brandWra commonWrapper">
      <div class="commonTitle">转让商标信息</div>
      <div class="brandList">
        <div class="brandItem" v-for="(dto, index) in showDtoList" :key="index">
          <div class="tmNameWra">
            <span class="tmName">{{dto.tmName}}</span>
            <span class="applicant">{{dto.applicant}}</span>
          </div>
          <div class="brandInfo">
            <div class="brandImg">
              <img :src="dto.logo" alt="" />
            </div>
            <div class="brandDetail">
              <div class="brandDetailItem" v-for="(item,idx) in dto.tmInfoList" :key="idx">
                <div class="clsReg">
                  <span class="intClsName">{{item.intClsName || '03类-日化用品'}}</span>
                  <span class="statusName"> ( {{item.statusName}} - {{ item.regNo }} ) </span>
                </div>
                <div class="priceWra">
                  <el-input size="mini" placeholder="请输入价格" class="offPriceInput" v-model="item.offerPrice"></el-input>
                  <span class="unit">元</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="brandTotal">
        <el-checkbox v-model="noNotarization" class="noNotarization">不做公证</el-checkbox>
        <span class="total">交易总额：<span class="totalPrice">￥ <span style="font-size: 20px;">{{totalPrice || 36900}}</span></span></span>
      </div>
    </div>
    <div class="payTypeWra commonWrapper">
      <div class="commonTitle">
        <span>付款方式</span>
        <div class="editOpts">
          <span v-show="!togglePayType" class="editPay" @click="togglePayType = true">
            <img src="@/assets/images/tradeMarkSales/edit.png" alt="" /> 编辑
          </span>
          <span v-show="togglePayType" class="savePay" @click="savePayInfo()">保存</span>
        </div>
      </div>
      <div class="payType">
        <el-radio-group
          v-model="payType"
          :disabled="!canEdit"
          size="small"
          @change="handlePayChange"
        >
        <el-radio-button :label="1">
          一次性全款
        </el-radio-button>
        <el-radio-button :label="2">
          分批首尾款
        </el-radio-button>
        </el-radio-group>
      </div>
      <div class="pay-info-bottom">
        <div class="pay-item">
          <label>买方付款方式</label>
          <div>
            签订合同
            <span v-if="!canEdit">
              <strong>{{ buyerPayTypeInfo.buyerSignedDay }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="buyerPayTypeInfo.buyerSignedDay"
                size="mini"
                class="input-date"
                oninput="value=value.replace(/[^\d]/g,'')"
                :disabled="isDisabledFn=='disabled'"
              ></el-input>
            </span>
            个工作日内，买方支付<span style="margin-right: 3px;">{{ payType==1?"全款":"首款" }}</span>
            <span v-if="!canEdit">
              <strong>{{ buyerPayTypeInfo.buyerFirstCharge }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="buyerPayTypeInfo.buyerFirstCharge"
                size="mini"
                class="input-pay"
                :readonly="payType==1"
                oninput="value=value.replace(/[^\d]/g,'')"
                :disabled="isDisabledFn=='disabled'"
              ></el-input>
            </span>
            元， 到款
            <span v-if="!canEdit">
              <strong>{{ buyerPayTypeInfo.buyerPaymentDay }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="buyerPayTypeInfo.buyerPaymentDay"
                size="mini"
                class="input-date"
                oninput="value=value.replace(/[^\d]/g,'')"
                :disabled="isDisabledFn=='disabled'"
              ></el-input>
            </span>
            个工作日内，平台方提供材料
            <span v-show="payType==2">,平台收取材料
              <span v-if="!canEdit">
                <strong>{{ buyerPayTypeInfo.buyerReceivedFileDay }}</strong>
              </span>
              <span v-else>
                <el-input
                  v-model="buyerPayTypeInfo.buyerReceivedFileDay"
                  size="mini"
                  class="input-date"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  :disabled="isDisabledFn=='disabled'"
                ></el-input>
              </span>
              个工作日内，支付尾款
              <span v-if="!canEdit">
                <strong>{{ buyerPayTypeInfo.buyerFinalCharge }}</strong>
              </span>
              <span v-else>
                <el-input
                  v-model="buyerPayTypeInfo.buyerFinalCharge"
                  size="mini"
                  class="input-pay"
                  oninput="value=value.replace(/[^\d]/g,'')"
                  :disabled="isDisabledFn=='disabled'"
                ></el-input>
              </span>
              元
            </span>
          </div>
        </div>
        <div class="pay-item">
          <label>卖方到款方式</label>
          <div>
            签订合同
            <span v-if="!canEdit">
              <strong>{{ sellerPayTypeInfo.sellerSignedDay }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="sellerPayTypeInfo.sellerSignedDay"
                size="mini"
                class="input-date"
                oninput="value=value.replace(/[^\d]/g,'')"
              ></el-input>
            </span>
            个工作日内，平台支付首款
            <span v-if="!canEdit">
              <strong>{{ sellerPayTypeInfo.sellerFirstCharge }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="sellerPayTypeInfo.sellerFirstCharge"
                size="mini"
                class="input-pay"
                oninput="value=value.replace(/[^\d]/g,'')"
              ></el-input>
            </span>
            元， 到款
            <span v-if="!canEdit">
              <strong>{{ sellerPayTypeInfo.sellerPaymentDay }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="sellerPayTypeInfo.sellerPaymentDay"
                size="mini"
                class="input-date"
                oninput="value=value.replace(/[^\d]/g,'')"
              ></el-input>
            </span>
            个工作日内，卖方提供材料, 平台收取材料
            <span v-if="!canEdit">
              <strong>{{ sellerPayTypeInfo.sellerReceivedFileDay }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="sellerPayTypeInfo.sellerReceivedFileDay"
                size="mini"
                class="input-date"
                oninput="value=value.replace(/[^\d]/g,'')"
              ></el-input>
            </span>
            个工作日内，支付尾款
            <span v-if="!canEdit">
              <strong>{{ sellerPayTypeInfo.sellerFinalCharge }}</strong>
            </span>
            <span v-else>
              <el-input
                v-model="sellerPayTypeInfo.sellerFinalCharge"
                size="mini"
                class="input-pay"
                oninput="value=value.replace(/[^\d]/g,'')"
              ></el-input>
            </span>
            元
          </div>
        </div>
      </div>
    </div>


    <div class="optFooter">
      <span class="optBtn">{{ contractProperty==1 ? '保存并预览合同材料' : '保存合同' }}</span>
    </div>
  </div>
</template>

<script>
  import pdf from "@/assets/images/common/icon-pdf.png";
  import {
    queryContractInfo
  } from '@/apis/trademarkSales/contractMag';
  import { mapState } from 'vuex';
  import showDtoList from '@/mock/contract/showDtoList';
  export default {
    data() {
      return {
        homeLoading: false,
        contractNo: '',
        optType: '',

        showDtoList: [],
        contractProperty: 1,

        noNotarization: false,

        togglePayType: false,
        payType: '1',
        isFirstTogglePay: false,
        canEdit: true,
        isEditPayment:true,//付款到款方式是否存在编辑按钮
        isDisabledFn:"",
        buyerPayTypeInfo: {
          buyerSignedDay: 3,
          buyerPaymentDay: 3,
          buyerReceivedFileDay: 3,
          buyerFirstCharge: 0,
          buyerFinalCharge: 0,
        },
        sellerPayTypeInfo: {
          sellerSignedDay: 7,
          sellerPaymentDay: 2,
          sellerReceivedFileDay: 10,
          sellerFirstCharge: 0,
          sellerFinalCharge: 0,
        },
      };
    },
    mounted() {
      this.contractNo = this.$route.query.contractNo;
      this.optType = this.$route.query.type;
      this.getContractInfo();
    },
    
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      getContractInfo(){
        this.showDtoList = showDtoList;
        return
        var that = this;
        that.homeLoading = true;
        queryContractInfo({contractNo: that.contractNo}).then(res=>{
          that.homeLoading = false;
          if(res.data=='00000'){
            let data = res.data;
            that.contractProperty = data.contract.contractProperty;
            that.payType = data.contract.payType;
            that.showDtoList = data.contract.showDtoList;
          } else {
            that.$message.error(res.msg);
          }
        })
      },
      handlePayChange(val){
        if(this.isFirstTogglePay){
          this.isFirstTogglePay = false;
          if(val==1){
            this.buyerPayTypeInfo.buyerFirstCharge = this.buyPrice;
            this.buyerPayTypeInfo.buyerFinalCharge = 0;
          } else {
            this.buyerPayTypeInfo.buyerFirstCharge = this.buyPrice / 2;
            this.buyerPayTypeInfo.buyerFinalCharge = this.buyPrice / 2;
            sessionStorage.setItem('deepCloneFirstBuy',JSON.parse(JSON.stringify(this.buyerPayTypeInfo)).buyerFirstCharge)
          }
        } else {
          if(val==1){
            this.buyerPayTypeInfo.buyerFirstCharge = this.buyPrice;
            this.buyerPayTypeInfo.buyerFinalCharge = 0;
          } else {
            this.buyerPayTypeInfo.buyerFirstCharge = sessionStorage.getItem('deepCloneFirstBuy');
            this.buyerPayTypeInfo.buyerFinalCharge = this.buyPrice - this.buyerPayTypeInfo.buyerFirstCharge;
          }
        }
      },
    }
  };
</script>

<style lang="scss" scoped>
  #contractGenerate {
    background: #FAFAFA;
    padding-bottom: 60px;
    .commonWrapper{
      margin: 10px;
      background: #FFFFFF;
      box-shadow: 0px 2px 11px 0px rgba(12,27,50,0.1);
      border-radius: 4px;
      font-family: MicrosoftYaHei;
      padding: 15px 30px 30px;
      box-sizing: border-box;
      .commonTitle{
        font-weight: bold;
        font-size: 14px;
        color: #222222;
        line-height: 20px;
        margin-bottom: 16px;
        display: flex;
        justify-content: space-between;
      }
    }
    .brandWra{
      // .brandList{}
      .brandItem{
        margin-bottom: 10px;
        .tmNameWra{
          display: flex;
          align-items: center;
          background: #F9F9F9;
          height: 38px;
          padding: 0 10px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .tmName{
            font-weight: bold;
            font-size: 13px;
            color: #222222;
            margin-right: 16px;
          }
          .applicant{
            font-size: 13px;
            color: #999999;
          }
        }
        .brandInfo{
          display: flex;
          align-items: center;
          position: relative;
          box-sizing: border-box;
          .brandImg{
            width: 80px;
            height: 80px;
            border: 1px solid #F5F5F5;
            margin-right: 40px;
            img{
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
          }
          .brandDetail{
            max-width: calc(100% - 125px);
            overflow-x: auto;
            display: flex;
            position: relative;
            padding: 2px 0;
            &::-webkit-scrollbar {
              width: 4px;
              height: 6px;
            }
            &::-webkit-scrollbar-thumb {
              background-color: #ccc;
              border-radius: 5px;
            }
            &::-webkit-scrollbar-track {
              background-color: #fefefe;
            }
            .brandDetailItem{
              min-width: 220px;
              margin-right: 20px;
              .clsReg{
                display: flex;
                align-items: center;
                margin-bottom: 10px;
                .intClsName{
                  font-size: 12px;
                  color: #333333;
                  line-height: 20px;
                }
                .statusName{
                  font-size: 12px;
                  color: #666666;
                  line-height: 20px;
                }
              }
              .priceWra{
                display: flex;
                align-items: center;
                .offPriceInput{
                  width: 110px;
                  &::v-deep .el-input__inner{
                    text-align: right;
                    font-family: MicrosoftYaHei;
                  }
                  
                }
                .unit{
                  margin-left: 4px;
                  font-size: 12px;
                  color: #222222;
                }
              }
            }
          }
        }
        
        
        
      }
      .brandTotal{
        margin-top: 6px;
        display: flex;
        align-items: baseline;
        justify-content: flex-end;
        .noNotarization{
          margin-right: 24px;
          &::v-deep .el-checkbox__label{
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 13px;
            color: #333333;
          }
        }
        .total{
          font-family: MicrosoftYaHei;
          font-size: 13px;
          color: #262626;
          .totalPrice{
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            font-size: 13px;
            color: #FF6655;
          }
        }
      }
    }

    .payTypeWra{
      .editOpts{
        .editPay{
          display: flex;
          align-items: center;
          font-weight: 400;
          font-size: 14px;
          color: #FF7200;
          cursor: pointer;
          img{
            width: 14px;
            margin-right: 2px;
          }
        }
        .savePay{
          cursor: pointer;
          display: inline-block;
          width: 80px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          background: #FF7200;
          border-radius: 2px;
          font-size: 14px;
          color: #FFFFFF;
        }
      }

      .pay-info-bottom{
        font-size: 12px;
        color: #222222;
        padding-bottom: 35px;
        border-bottom: 1px solid #E4E4E4;
        position: relative;
        .pay-item{
          margin-bottom: 15px;
          label{
            font-weight: bolder;
            display: block;
            margin-bottom: 15px;
          }
          strong{
            color: #ff7200;
            margin: 0 3px;
          }
          .el-input{
            display: inline-block;
          }
          ::v-deep .el-input__inner{
            border-radius: 0;
            padding: 0 5px;
          }
          ::v-deep .el-input.is-active .el-input__inner, ::v-deep .el-input__inner:focus{
            border-color: #DCDFE6;
          }
          .input-date{
            width: 40px;
          }
          .input-pay{
            width: 80px;
            ::v-deep .el-input__inner{color: #ff7200;}
            ::v-deep .el-input__inner[readonly=readonly]{border: none;}
          }
        }
      }
    }



    .optFooter{
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 56px;
      background: #fff;
      box-shadow: 0px -2px 6px 0px rgba(12,27,50,0.1);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 40px;
      box-sizing: border-box;
      .optBtn{
        display: inline-block;
        height: 32px;
        line-height: 32px;
        background: #FF7200;
        border-radius: 2px;
        padding: 0 15px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: bold;
        font-size: 14px;
        color: #FFFFFF;
      }
    }
  }

  ::v-deep .el-table td.el-table__cell {
    font-size: 12px;
  }

  .imgShowDialog {

    .el-dialog__body,
    .el-dialog__header {
      padding: 0;
    }

    .imgCon {
      width: 550px;
      height: 400px;
      padding: 10px;
      box-sizing: border-box;

      img {
        width: 100%;
        height: 100%;
        max-width: 550px;
        max-height: 400px;
        object-fit: contain;
      }
    }

  }

</style>