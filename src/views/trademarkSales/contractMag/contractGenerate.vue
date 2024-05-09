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
    </div>
    <div class="brandWra commonWrapper">
      <div class="commonTitle">付款方式</div>
    </div>


    <div class="optFooter">
      <span class="optBtn">{{ contractProperty==1 ? '保存并预览合同材料' : '保存合同' }}</span>
    </div>
  </div>
</template>

<script>
  import pdf from "@/assets/images/common/icon-pdf.png";
  import {
    getSaleApplicantPage
  } from '@/apis/trademarkSales/consultMag';
  import { mapState } from 'vuex';
  import showDtoList from '@/mock/contract/showDtoList';
  export default {
    data() {
      return {
        homeLoading: false,
        showDtoList: [],
        contractProperty: 1,
      };
    },
    mounted() {
      this.showDtoList = showDtoList;
    },
    components: {
      
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      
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