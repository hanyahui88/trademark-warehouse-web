<template>
  <div v-loading="loadingFlag" class="nineGridShareBox">

    <div class="top-content" style="width: 100%; padding-left: 20px; padding-left: 20px;">
      <div class="top-content-info">
        <div class="top-content-info-left">
          <div class="price-body-tab flex-wrapper">
            <span class="flex-normal-left" style="align-self: center">调整价格：</span>
            <div class="flex-normal-right">
              <!-- <div class="change-price-desc">
                在市场价 <span>{{ priceRangeDesc }}</span> 基础上 <span>加价</span>
              </div> -->
              <div class="change-price-tab">
                <el-tabs v-model="activePriceName" :disabled="isCheckAll" @tab-click="handlePriceTabClick">
                  <el-tab-pane label="百分比" :disabled="isCheckAll" name="percent"></el-tab-pane>
                  <el-tab-pane label="固定价" :disabled="isCheckAll" name="fixPrice">
                  </el-tab-pane>
                </el-tabs>
                <el-input v-model.number="modifyPricePercent" :disabled="isCheckAll" class="modify-price" @input="validateInteger"
                  :placeholder="activePriceName=='percent' ? '如20%(百分比加价) 或 -20%(百分比减价)' : '如2000（固定加价）' "
                  ></el-input>&nbsp;&nbsp;
                <span>{{ activePriceName=='percent' ? '%' : '元' }}</span>
              </div>
            </div>
          </div>
          <div class="flex-wrapper">
            <span class="flex-normal-left">行数：</span>
            <div class="flex-normal-right">
              <span v-for="(row) in rowNumOptions" :key="row.value" class="numItem"
                :class="{'activeNum':row.value==picShareParams.rowNum}" :style="{cursor: isCheckAll ? 'no-drop' : ''}"
                @click="changeRowNum(row.value)">{{ row.label }}</span>
            </div>
          </div>
          <div class="flex-wrapper">
            <span class="flex-normal-left">列数：</span>
            <div class="flex-normal-right">
              <span v-for="(col) in colNumOptions" :key="col.value" class="numItem"
                :class="{'activeNum':col.value==picShareParams.colNum}" :style="{cursor: isCheckAll ? 'no-drop' : ''}"
                @click="changeColNum(col.value)">{{ col.label }}</span>
            </div>
          </div>
          <div class="flex-wrapper">
            <span class="flex-normal-left">显示信息：</span>
            <div class="flex-normal-right">
              <el-button size="small" :class="picShareParams.showName ? 'actBtn' : 'norBtn'"
                @click="toggleInfo('showName')">
                商标名
              </el-button>
              <el-button size="small" :class="picShareParams.showPrice ? 'actBtn' : 'norBtn'"
                @click="toggleInfo('showPrice')">
                交易价
              </el-button>
              <el-button size="small" :class="picShareParams.showRegNo ? 'actBtn' : 'norBtn'"
                @click="toggleInfo('showRegNo')">
                申请号
              </el-button>
              <el-button size="small" :class="picShareParams.showCls ? 'actBtn' : 'norBtn'"
                @click="toggleInfo('showCls')">
                类别
              </el-button>
              <el-button size="small" :class="picShareParams.showConnect ? 'actBtn' : 'norBtn'"
                @click="toggleInfo('showConnect')">
                联系方式
              </el-button>
            </div>
          </div>
          <div class="price-body-desc flex-wrapper">
            <span class="default-share flex-normal-left">联系方式：</span>
            <div class="users-phone flex-normal-right">
              <el-input v-model="users" placeholder="请输入联系人" class="users" style="font-size: 12px;font-weight:normal;">
              </el-input>
              <el-input v-model="phoneNo" placeholder="请输入联系电话" class="phone-no"
                style="font-size: 12px;font-weight:normal;width: 230px;"></el-input>
            </div>
          </div>
        </div>
        <div class="top-content-info-right">
          <div class="flex-wrapper">
            <span class="flex-normal-left">分享名称：</span>
            <div class="flex-normal-right shareNameBox">
              <el-input v-model="picShareParams.shareName" size="small" class="shareNameInput" placeholder="分享名称">
              </el-input>

              <el-color-picker v-model="picShareParams.fontColor" style="position: relative; top: 2px"
                class="styleInput" title="字体颜色" size="small" @change="changeFontColor"></el-color-picker>
              <el-input v-model="picShareParams.fontSize" size="small" oninput="value=value.replace(/[^\d]/g,'')"
                class="styleInput" title="字号"></el-input>
              <span class="styleInput styleWeight" title="字体加粗"
                :style="{ fontWeight: picShareParams.isBold ? 'bold' : 'normal' }" style="top: -8px;"
                @click="picShareParams.isBold = !picShareParams.isBold">
                B
              </span>
            </div>
          </div>
          <div class="flex-wrapper">
            <span class="flex-normal-left">头部效果：</span>
            <div class="flex-normal-right headerBgImg">
              <single-upload class="singleUpload" reg-no="headerBg" :covers="picShareParams.headerBgImgList"
                @updateCoverImg="updateCoverImg"></single-upload>
              <span class="imgTip"><img src="@/assets/images/common/icon-warning.png" alt="" /> 建议图片宽度300 -
                500px，小于1M</span>
            </div>
          </div>
          <div class="flex-wrapper">
            <span class="flex-normal-left" style="position: relative; top: 8px">背景色：</span>
            <div class="flex-normal-right">
              <el-color-picker v-model="picShareParams.bodyBgColor" style="position: relative; top: 12px"
                class="styleInput" size="small" @change="changeBodyBgColor"></el-color-picker>
              <span style="margin-left: 70px;color: #666666;font-size: 12px;">图样色：</span>
              <el-color-picker v-model="picShareParams.imgBgColor" :disabled="isCheckAll"
                style="position: relative; top: 12px" class="styleInput" size="small" @change="changeImgBgColor">
              </el-color-picker>
              <el-checkbox v-model="picShareParams.isOriginImg" style="margin-left: 10px" :disabled="isCheckAll">
                原图
              </el-checkbox>
            </div>
          </div>
          <div class="price-body-title flex-wrapper">
            <span class="default-share flex-normal-left">商标排序：</span>
            <el-select v-model="picShareParams.sortType" size="small" placeholder="请选择" :disabled="isCheckAll">
              <el-option v-for="item in sortOptions" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-content">
      <!-- 单页 -->
      <div v-show="!isCheckAll && currentBrandList.length > 0" class="picShareBox" :style="{
          width: 240 * (currentBrandList.length < picShareParams.colNum ? currentBrandList.length : picShareParams.colNum) + 50 + 'px'
        }">
        <div id="nineGirdShare-100" class="nineGirdShare" :style="{
            backgroundColor: picShareParams.bodyBgColor? picShareParams.bodyBgColor: '#f1f1f1',
            width: 240 * (currentBrandList.length < picShareParams.colNum ? currentBrandList.length : picShareParams.colNum) + 30 + 'px'
          }">
          <!-- @click="singleCopyImg(100)" -->
          <div class="share-header-wrapper">
            <div class="header-img">
              <img v-if="picShareParams.headerBgImg"
                :src="picShareParams.headerBgImg ? prefix + picShareParams.headerBgImg : ''" alt="" />
            </div>
            <div class="share-header" :style="{
                color: picShareParams.fontColor ? picShareParams.fontColor : '#000000',
                fontSize: picShareParams.fontSize ? picShareParams.fontSize + 'px' : '22px',
                fontWeight: picShareParams.isBold ? 'bold' : 'normal',
                bottom: picShareParams.headerBgImg ? '20px' : '15px'
              }">
              <span class="share-name"
                :style="{fontWeight: picShareParams.isBold ? 'bold' : 'normal',}">{{ picShareParams.shareName }}</span>
            </div>
          </div>

          <div class="share-content">
            <div class="singlePage" :style="{
                width: 240 * (currentBrandList.length < picShareParams.colNum ? currentBrandList.length : picShareParams.colNum) + 'px'
              }">
              <div v-for="(brand,idx) in currentBrandList" :key="brand.id" class="brand-wrapper">
                <img class="close" src="@/assets/images/common/icon-close-ff7200.png" alt=""
                  @click="delCur(idx, 'single')" />
                <span class="logo" @click="goBrandInfo(brand)">
                  <img :src="brand.qdsLogoImgUrl" />
                </span>

                <span v-if="picShareParams.showName" class="tmName">{{ brand.tmName }}</span>
                <span v-if="picShareParams.showPrice" class="marketPrice">{{
                  brand.marketPrice
                }}</span>
                <span v-if="picShareParams.showCls" class="intCls">{{
                  renderCls(brand.intCls)
                }}</span>
                <span v-if="picShareParams.showRegNo" class="regNo">{{ brand.regNo }}</span>
              </div>
            </div>
          </div>
          <div v-if="picShareParams.showConnect" class="share-footer">
            <div class="footer-left">
              <div class="img-avatar">
                <img :src="
                    brokerInfo.userAvatarBase64
                      ? brokerInfo.userAvatarBase64
                      : defImg
                  " :onerror="defaultImg" alt="" />
              </div>
              <div class="user-info">
                <p>{{ users }}</p>
                <p>{{ phoneNo }}</p>
              </div>
            </div>
            <!-- <div class="footer-right">
              <div class="tip">
                <span>微信扫码</span><br />
                <span>在线询价</span>
              </div>
              <div class="qrcode">
                <img :src="brokerQrcode" alt="" />
              </div>
            </div> -->
          </div>
        </div>
      </div>

      <!-- 批量 -->
      <div v-show="isCheckAll" class="mutilPage" :style="{
          width: 240 * (currentBrandList.length < picShareParams.colNum ? currentBrandList.length : picShareParams.colNum) + 50 + 'px'
        }">
        <div v-for="(mutil, index) in batchBrandList" :key="index" class="mutil-wrapper">
          <div :id="'nineGirdShare-' + index" class="nineGirdShare" :style="{
              backgroundColor: picShareParams.bodyBgColor
                ? picShareParams.bodyBgColor
                : '#f1f1f1',
              width: 240 * (mutil.length < picShareParams.colNum ? mutil.length : picShareParams.colNum) + 30 + 'px'
            }">
            <!-- @click="singleCopyImg(index)" -->
            <div class="share-header-wrapper">
              <div class="header-img">
                <img v-if="picShareParams.headerBgImg" :src="
                    picShareParams.headerBgImg ? prefix + picShareParams.headerBgImg : ''
                  " alt="" />
              </div>
              <div class="share-header" :style="{
                  color: picShareParams.fontColor ? picShareParams.fontColor : '#000000',
                  fontSize: picShareParams.fontSize ? picShareParams.fontSize + 'px' : '22px',
                  fontWeight: picShareParams.isBold ? 'bold' : 'normal',
                  bottom: picShareParams.headerBgImg ? '20px' : '15px'
                }">
                <span class="share-name">{{ picShareParams.shareName }}</span>
              </div>
            </div>
            <div class="share-content">
              <div class="singlePage" :style="{
                  width: 240 * (mutil.length < picShareParams.colNum ? mutil.length : picShareParams.colNum) + 'px'
                }">
                <div v-for="(brand,idx) in mutil" :key="brand.id" class="brand-wrapper">
                  <img class="close" src="@/assets/images/common/icon-close-ccc.png" alt=""
                    @click="delCur(idx, 'all', index)" />
                  <span class="logo" @click="goBrandInfo(brand)">
                    <img :src="brand.qdsLogoImgUrl" />
                  </span>

                  <span v-if="picShareParams.showName" class="tmName">{{
                    brand.tmName
                  }}</span>
                  <span v-if="picShareParams.showPrice" class="marketPrice">{{
                    brand.marketPrice
                  }}</span>
                  <span v-if="picShareParams.showCls" class="intCls">{{
                    renderCls(brand.intCls)
                  }}</span>
                  <span v-if="picShareParams.showRegNo" class="regNo">{{ brand.regNo }}</span>
                </div>
              </div>
            </div>
            <div v-if="picShareParams.showConnect" class="share-footer">
              <div class="footer-left">
                <div class="img-avatar">
                  <img :src="
                      brokerInfo.userAvatarBase64
                        ? brokerInfo.userAvatarBase64
                        : defImg
                    " :onerror="defaultImg" alt="" />
                </div>
                <div class="user-info">
                  <p>{{ users }}</p>
                  <p>{{ phoneNo }}</p>
                </div>
              </div>
              <!-- <div class="footer-right">
                <div class="tip">
                  <span>微信扫码</span><br />
                  <span>在线询价</span>
                </div>
                <div class="qrcode">
                  <img :src="brokerQrcode" alt="" />
                </div>
              </div> -->
            </div>
          </div>
          <div class="idx">
            ( {{ index + 1 }} )
          </div>
        </div>
      </div>
    </div>

    <div class="opt-footer">
      <div class="opt-line">
        <div>
          <div v-if="maxPageNum > 1" style="display: flex; align-items: center;">
            <el-checkbox v-model="isCheckAll" style="margin-left: 10px">
              全部图片
            </el-checkbox>

            <div v-show="!isCheckAll">
              <el-pagination :current-page="pageNo" :page-size="pageSize" layout="total,prev,pager,next" :total="total"
                @current-change="handleCurrentChange" @prev-click="handlePreClick" @next-click="handleNextClick">
              </el-pagination>
            </div>
          </div>
        </div>
        <div>
          <el-button v-show="!isCheckAll" class="newBut" size="small" :disabled="disableFilter" @click="filterClasses()">
            <span> {{ ifFiltered ? '取消过滤同名多类' : '过滤同名多类' }} </span>
          </el-button>
          <el-button v-show="!isCheckAll" class="newBut" size="small" @click="showCopyBrandNameDia()">
            <span>复制商标名</span>
          </el-button>
          <el-button v-show="!isCheckAll" class="normalBtn" type="primary" size="small"
            @click="singleDownload('#nineGirdShare-100')">
            <span>下载图片</span>
          </el-button>
          <el-button v-show="!isCheckAll" class="normalBtn" type="primary" size="small" @click="singleCopyImg(100)">
            <!-- @click="singleCopyImg(100)" -->
            <span>复制图片</span>
          </el-button>
          <el-button v-show="isCheckAll" class="normalBtn" type="primary" size="small" @click="downloadAll">
            <span>全部下载</span>
          </el-button>
        </div>
      </div>
    </div>

    <el-dialog
      :visible.sync="copyBrandNameDiaVisible"
      width="500px"
      top="25vh"
      title="复制商标名"
      :show-close="true"
      :close-on-click-modal="false"
      class="dialogWrapper"
      @close="handleCloseDialog"
    >
      <div class="lineItem">
        <div class="con">
          <el-input v-model="copyBrandInfo" type="textarea" rows="8" placeholder="请输入自定义商标信息" resize="none"></el-input>
        </div>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" @click="handleCopy()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    mapState
  } from 'vuex';
  import {
    addShare,
    createQrcode,
    oss2Base64,
    sysDict,
    getRedisData,
  } from "@/apis/common/common";
  import singleUpload from "@/components/singleUpload";
  import Html2Canvas from "html2canvas";
  import JSZip from "jszip";
  import FileSaver from "file-saver";
  import base from '@/utils/js/base';
  export default {
    components: {
      singleUpload
    },
    data() {
      return {
        selectBrandArr: [],
        brokerInfo: {},
        isFirstLoadPic: true,
        prefix: "https://tm-files.oss-cn-beijing.aliyuncs.com/",
        defaultImg: 'this.src="' + require('@/assets/images/common/avatar.png') + '"',
        defImg: require('@/assets/images/common/avatar.png'),
        loadingFlag: false,
        sharePriceVisible: false,
        brandInfo: "",
        brandInfoCount: 0,
        activePriceName: "percent",
        modifyPricePercent: '', // 加价减价金额
        users: "",
        phoneNo: "",
        priceRangeDesc: "", // 市场价
        marketPrice: "", // 改价后市场价
        multiPriceArr: [], // 多个商标价格区间的两个值
        showShareUrl: require("@/assets/images/common/noSharePic.png"),

        rowNumOptions: [{
          label: 1,
          value: 1
        }, {
          label: 2,
          value: 2
        }, {
          label: 3,
          value: 3
        }, {
          label: 4,
          value: 4
        }, {
          label: 5,
          value: 5
        }, {
          label: 6,
          value: 6
        }, {
          label: 7,
          value: 7
        }, {
          label: 8,
          value: 8
        }, {
          label: 9,
          value: 9
        }, {
          label: 10,
          value: 10
        }, {
          label: 15,
          value: 15
        }, {
          label: 20,
          value: 20
        }],
        colNumOptions: [{
          label: 1,
          value: 1
        }, {
          label: 2,
          value: 2
        }, {
          label: 3,
          value: 3
        }, {
          label: 4,
          value: 4
        }, {
          label: 5,
          value: 5
        }, {
          label: 6,
          value: 6
        }, {
          label: 7,
          value: 7
        }, {
          label: 8,
          value: 8
        }, {
          label: 9,
          value: 9
        }, {
          label: 10,
          value: 10
        }, {
          label: 15,
          value: 15
        }, {
          label: 20,
          value: 20
        }],
        picShareParams: {
          rowNum: localStorage.getItem('wh_rowNum') || 5,
          colNum: localStorage.getItem('wh_colNum') || 5,
          shareName: "交易商标推荐",
          fontColor: "#000000",
          fontSize: 22,
          isBold: false,
          showName: localStorage.getItem('wh_showName') == 1 ? true : false,
          showPrice: localStorage.getItem('wh_showPrice') == 1 ? true : false || false,
          showRegNo: localStorage.getItem('wh_showRegNo') == 1 ? true : false || false,
          showCls: localStorage.getItem('wh_showCls') == 1 ? true : false || false,
          showConnect: localStorage.getItem('wh_showConnect') == 1 ? true : false || false,
          headerBgImg: "",
          headerBgImgList: [],
          bodyBgColor: "#f1f1f1",
          imgBgColor: "",
          isOriginImg: false,
          sortType: localStorage.getItem('wh_sortType') || "default"
        },
        sortOptions: [{
            label: "默认",
            value: "default"
          },
          {
            label: "按名称",
            value: "tmName"
          },
          {
            label: "按价格从大到小",
            value: "priceDown"
          },
          {
            label: "按价格从小到大",
            value: "priceUp"
          }
        ],
        categoryOptions: [],
        multiBrand: [],

        deepCloneBrandList: [], // 深拷贝数组
        currentBrandList: [],
        dcFilterList: [],
        pageNo: 1,
        pageSize: 0,
        total: 0,
        isCheckAll: false, // 是否勾选全部图片
        maxPageNum: 0,
        brokerQrcode: require("@/assets/images/common/ewm.png"), // 经纪人二维码

        disableFilter: false, // 过滤同名多类按钮是否禁用
        ifFiltered: false, // 是否过滤同名多类
        batchBrandList: [], // 全部图片列表

        copyBrandNameDiaVisible: false,
        copyBrandInfo: '', //复制商标名
      }
    },
    computed: {
      // ...mapState('warehouse', {
      //   selectBrandArr: state => state.selectBrandArr,
      // }),
      ...mapState("userInfo", {
        userInfo: state => state.warehouseLoginInfoOffice,
        roleInfo: state => state.roleInfo,
      }),
      ...mapState("common", {
        baseQueryParams: state => state.oldInterfaceParams,
      })
    },
    watch: {
      // 逻辑是这样的，先判断加价/减价百分比，然后判断是否单个商标，然后再计算价格区间
      modifyPricePercent: {
        handler(val) {
          if (this.isFirstLoadPic) {
            return false
          }
          if (val !== "") {
            val = Number(val);
            if (this.activePriceName == "percent") {
              if (this.multiBrand.length > 1) {
                this.multiPriceArr.sort((a, b) => {
                  return a - b;
                });
                this.marketPrice = `￥ ${this.fen2yuanFixed(
                this.multiPriceArr[0] * Number(1 + val / 100)
              )} - ${this.fen2yuanFixed(
                this.multiPriceArr[this.multiPriceArr.length - 1] * Number(1 + val / 100)
              )}`;
              } else {
                if (this.multiBrand.length == 1) {
                  this.marketPrice = `￥ ${this.fen2yuanFixed(
                  this.multiBrand[0].price * Number(1 + val / 100)
                )}`;
                }
              }
              this.multiBrand.forEach(item => {
                item.marketPrice = this.fen2yuanFixed(item.price * Number(1 + val / 100)) ?
                  `￥ ${this.fen2yuanFixed(item.price * Number(1 + val / 100))}` :
                  "面议";
              });
            } else {
              if (this.multiBrand.length > 1) {
                this.multiPriceArr.sort((a, b) => {
                  return a - b;
                });
                this.marketPrice = `￥ ${this.fen2yuanFixed(
                this.multiPriceArr[0] + Number(val * 100)
              )} - ￥ ${this.fen2yuanFixed(
                this.multiPriceArr[this.multiPriceArr.length - 1] + Number(val * 100)
              )}`;
              } else {
                if (this.multiBrand.length == 1) {
                  this.marketPrice = `￥ ${this.fen2yuanFixed(
                  this.multiBrand[0].price  + Number( val * 100)
                )}`;
                }
              }
              this.multiBrand.forEach(item => {
                item.marketPrice = this.fen2yuanFixed(item.price + Number(val * 100)) ?
                  `￥ ${this.fen2yuanFixed(item.price  + Number( val * 100))}` :
                  "面议";
              });
            }
            // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
            if (this.picShareParams.imgBgColor) {
              // this.deepCloneBrandList.forEach(async item => {
              this.multiBrand.forEach(async item => {
                item.qdsLogoImgUrl = await this.changeImageColor(
                  item.qdsLogoUrlOrigin,
                  this.picShareParams.imgBgColor,
                  imgData => {
                    console.log(imgData);
                  }
                );
              });
            }
            this.handleBrandList();
          }
        },
        immediate: true
      },

      "picShareParams.sortType": {
        handler(val) {
          if (this.isFirstLoadPic) {
            return false
          }
          localStorage.setItem('wh_sortType', val)
          this.pageSize = this.picShareParams.rowNum * this.picShareParams.colNum;
          this.pageNo = 1;
          this.maxPageNum = Math.ceil(this.total / this.pageSize);
          if (val == "default") {
            console.log(this.multiBrand);
            // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
            let filterArr = this.deepCloneBrandList.filter(bObj => this.multiBrand.some(aObj => aObj.id == bObj.id));
            this.multiBrand = filterArr;
          } else if (val == "tmName") {
            // let arr = JSON.parse(JSON.stringify(this.multiBrand));
            this.sortChinese(this.multiBrand, "tmName");
            // this.deepCloneBrandList = arr;
          } else if (val == "priceDown") {
            // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
            this.multiBrand.sort((p1, p2) => {
              return Number(p2.price) - Number(p1.price); // 按年龄降序排
            });
          } else if (val == "priceUp") {
            // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
            this.multiBrand.sort((p1, p2) => {
              return Number(p1.price) - Number(p2.price); // 按年龄降序排
            });
          }
          if (this.picShareParams.imgBgColor) {
            this.multiBrand.forEach(async item => {
              item.qdsLogoImgUrl = await this.changeImageColor(
                item.qdsLogoUrlOrigin,
                this.picShareParams.imgBgColor,
                imgData => {
                  console.log(imgData);
                }
              );
            });
          }
          this.handleBrandList();
        },
        immediate: true,
        deep: true
      },
      "picShareParams.imgBgColor": {
        handler(val) {
          if (this.isFirstLoadPic) {
            return false
          }
          // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
          if (val) {
            this.picShareParams.isOriginImg = false;
            this.multiBrand.forEach(async item => {
              item.qdsLogoImgUrl = await this.changeImageColor(item.qdsLogoUrlOrigin, val, imgData => {
                console.log(imgData);
              });
            });
          } else {
            for (var i = 0; i < this.multiBrand.length; i++) {
              var objA = this.multiBrand[i];
              var matchingObj = this.deepCloneBrandList.find((function (objB) {
                return objB.id === objA.id;
              }));

              if (matchingObj) {
                objA.qdsLogoImgUrl = matchingObj.qdsLogoImgUrl;
              }
            }
          }
          this.handleBrandList();
        },
        immediate: true
      },
      "picShareParams.isOriginImg": {
        handler(val) {
          if (val) {
            this.picShareParams.imgBgColor = "";
            this.multiBrand.forEach(async item => {
              item.qdsLogoImgUrl = item.qdsHbLogoImgUrl;

              // item.qdsLogoImgUrl = await this.changeImageColor(
              //   item.qdsLogoUrlOrigin,
              //   this.picShareParams.imgBgColor,
              //   imgData => {
              //   }
              // );
            });
            this.handleBrandList();
          } else {
            this.picShareParams.imgBgColor = "";
            this.multiBrand.forEach(async item => {
              // item.qdsLogoImgUrl = await this.changeImageColor(
              //   item.qdsLogoUrlOrigin,
              //   this.picShareParams.imgBgColor,
              //   imgData => {
              //   }
              // );
              item.qdsLogoImgUrl = item.qdsLogoUrlOrigin;
            });
            this.handleBrandList();
          }
        },
        immediate: true
      },

      isCheckAll(val) {
        if (val) {
          this.batchBrandList = [];
          const times = Math.ceil(this.multiBrand.length / this.pageSize);
          for (let i = 0; i <= times; i++) {
            if (i * this.pageSize >= this.multiBrand.length) {
              break;
            }
            this.batchBrandList.push(
              this.multiBrand.slice(i * this.pageSize, (i + 1) * this.pageSize)
            );
          }
        } else {
          this.batchBrandList = [];
        }
      },
      users(val){
        localStorage.setItem("users_wh_" + document.domain, val);
      },
      phoneNo(val){
        localStorage.setItem("phoneNo_wh_" + document.domain, val);
      },
    },
    mounted() {
      this.brokerInfo = {
        name: this.roleInfo.name,
        phone: this.roleInfo.phone,
      }
      this.handleData();
      // this.createBrokerQrcode();

    },
    methods: {
      // 去商标详情页面
      goBrandInfo(curBrand) {
        let brandInfoPage =
          `${location.protocol}//${location.host}/trademarkDetails?brandId=${curBrand && curBrand.id}&satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}`;
        window.open(brandInfoPage, '_blank', 'width=1200, height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
      },
      delCur(index, type, allIdx) {
        if (type == 'single') {
          let delIdx = (this.pageNo - 1) * this.picShareParams.rowNum * this.picShareParams.colNum + index;
          console.log('single-curIdx-delIdx', index, delIdx);
          this.multiBrand.splice(delIdx, 1)
          this.handleBrandList(1);
        } else {
          let delIdx = allIdx * this.picShareParams.rowNum * this.picShareParams.colNum + index;
          console.log('all-curIdx-delIdx', index, delIdx);
          this.multiBrand.splice(delIdx, 1)
          this.batchBrandList = [];
          const times = Math.ceil(this.multiBrand.length / this.pageSize);
          for (let i = 0; i <= times; i++) {
            if (i * this.pageSize >= this.multiBrand.length) {
              break;
            }
            this.batchBrandList.push(
              this.multiBrand.slice(i * this.pageSize, (i + 1) * this.pageSize)
            );
          }
        }
        this.handleTitle(this.multiBrand);
        this.dcFilterList = JSON.parse(JSON.stringify(this.multiBrand));
        if(this.ifFiltered){
          this.disableFilter = true;
        }
      },
      // 生成经纪人二维码
      async createBrokerQrcode() {
        const {
          code,
          data
        } = await createQrcode({
          width: 120,
          path: `pages/agentDetail/agentDetail?scene=${this.userInfo.userId}_sharePc=PC&projectType=1`,
          type: 'BRAND_SOURCE'
        });
        if (code == '00000') {
          let base64PreFix = 'data:image/jpeg;base64,';
          this.brokerQrcode = base64PreFix + data.data;
        }
      },
      async handleData() {
        var that = this;
        let redisData = await getRedisData({type: 'girdShareData'});
        if(redisData.code == '00000'){
          this.selectBrandArr = JSON.parse(redisData.data);
        }
        let originalData = JSON.parse(JSON.stringify(this.selectBrandArr));
        this.loadingFlag = true;
        this.showShareUrl = require("@/assets/images/common/noSharePic.png");
        this.categoryOptions = [];
        sysDict({
          dictType: "BRAND_CLASS"
        }).then(res => {
          if (res.code == "00000") {
            this.categoryOptions = res.data;
          }
        });
        this.brokerInfo.userAvatarBase64 = await this.renderOss2Base(this.brokerInfo.userAvatar ? this.prefix + this.brokerInfo.userAvatar : '')
        // if (this.brokerInfo && this.brokerInfo.name) {
        //   this.users = this.brokerInfo.name;
        // }
        // if (this.brokerInfo && this.brokerInfo.phone) {
        //   this.phoneNo = this.brokerInfo.phone;
        // }
        that.users = localStorage.getItem("users_wh_" + document.domain) || that.brokerInfo.name;
        that.phoneNo = localStorage.getItem("phoneNo_wh_" + document.domain) || that.brokerInfo.phone;

        let dataInfo = await Promise.all(originalData.map((item, index) => {
          return new Promise(async function (resolve, reject) {
            item.marketPrice = that.fen2yuanFixed(item.price)
            ? `￥ ${that.fen2yuanFixed(item.price)}`
            : "面议";
            item.qdsLogoUrlOrigin = item.qdsLogoImgUrl;

            resolve(item)
          })
        }))
        this.multiBrand = dataInfo;
          
        this.total = this.multiBrand.length;
        this.isFirstLoadPic = false;
        this.loadingFlag = false;
        this.pageSize = this.picShareParams.rowNum * this.picShareParams.colNum;
        this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
        
        if (this.picShareParams.sortType == "default") {
          console.log(this.multiBrand);
          let filterArr = this.deepCloneBrandList.filter(bObj => this.multiBrand.some(aObj => aObj.id == bObj.id));
          this.multiBrand = filterArr;
        } else if (this.picShareParams.sortType == "tmName") {
          this.sortChinese(this.multiBrand, "tmName");
        } else if (this.picShareParams.sortType == "priceDown") {
          this.multiBrand.sort((p1, p2) => {
            return p2.price - p1.price; // 按年龄降序排
          });
        } else if (this.picShareParams.sortType == "priceUp") {
          this.multiBrand.sort((p1, p2) => {
            return p1.price - p2.price; // 按年龄降序排
          });
        }
        this.dcFilterList = JSON.parse(JSON.stringify(this.multiBrand));

        this.handleTitle(this.multiBrand);


        this.computedBrandPrice();
        this.$nextTick(() => {
          sessionStorage.removeItem('lastedSelectBrandInfo_' + document.domain);
          that.handleBrandList();
        })
      },
      changeRowNum(val) {
        if (this.isCheckAll) {
          return false
        }
        this.picShareParams.rowNum = val;
        localStorage.setItem('wh_rowNum', val);
        this.pageSize = this.picShareParams.rowNum * this.picShareParams.colNum;
        this.pageNo = 1;
        this.maxPageNum = Math.ceil(this.total / this.pageSize);
        // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
        // this.picShareParams.sortType = 'default';
        if (this.picShareParams.imgBgColor) {
          this.multiBrand.forEach(async item => {
            item.qdsLogoImgUrl = await this.changeImageColor(
              item.qdsLogoUrlOrigin,
              this.picShareParams.imgBgColor,
              imgData => {
              }
            );
          });
        }
        this.handleBrandList();
      },
      changeColNum(val) {
        if (this.isCheckAll) {
          return false
        }
        this.picShareParams.colNum = val;
        localStorage.setItem('wh_colNum', val);
        this.pageSize = this.picShareParams.rowNum * this.picShareParams.colNum;
        this.pageNo = 1;
        this.maxPageNum = Math.ceil(this.total / this.pageSize);
        // this.deepCloneBrandList = JSON.parse(JSON.stringify(this.multiBrand));
        // this.picShareParams.sortType = 'default';
        if (this.picShareParams.imgBgColor) {
          this.multiBrand.forEach(async item => {
            item.qdsLogoImgUrl = await this.changeImageColor(
              item.qdsLogoUrlOrigin,
              this.picShareParams.imgBgColor,
              imgData => {
              }
            );
          });
        }
        this.handleBrandList();
      },
      toggleInfo(key){
        this.picShareParams[key] = !this.picShareParams[key];
        localStorage.setItem('wh_' + key, this.picShareParams[key] ? 1 : 0);
      },
      handleTitle(arr) {
        var clsArr = [];
        arr.forEach(item => {
          clsArr.push(+item.intCls);
        });
        const newArr = [];
        const obj = {};
        clsArr.forEach(item => {
          if (!obj[item]) {
            newArr.push(item);
            obj[item] = true;
          }
        });
        newArr.sort((a, b) => {
          return a - b;
        });
        var resArr = [];
        if(newArr.length == 45){
          this.picShareParams.shareName = "全部交易商标推荐";
        } else if (newArr.length > 5) {
          resArr = newArr.splice(0, 5);
          var str = "";
          for (var i = 0; i < resArr.length; i++) {
            //以指定字符拼接字符串
            str += resArr[i] + "类、";
          }
          if (str.length > 0) {
            str = str.substr(0, str.length - 1);
          }

          this.picShareParams.shareName = str + "...交易商标推荐";
        } else {
          var str = "";
          resArr = newArr;
          var str = "";
          for (var i = 0; i < resArr.length; i++) {
            //以指定字符拼接字符串
            str += resArr[i] + "类、";
          }
          if (str.length > 0) {
            str = str.substr(0, str.length - 1);
          }
          this.picShareParams.shareName = str + "交易商标推荐";
        }
      },
      validateInteger(event) {
        // 使用正则表达式来校验用户输入
        const regex = /^-?\d*$/;
        if (!regex.test(event)) {
          this.modifyPricePercent = this.modifyPricePercent.toString().replace(/[^-\d]/g, '') || 0;
        }

        if (this.activePriceName == "percent" && Number(this.modifyPricePercent) > 20) {
          this.modifyPricePercent = 20;
        } else if (this.activePriceName == "percent" && Number(this.modifyPricePercent) < -20) {
          this.modifyPricePercent = -20;
        } else if (this.activePriceName == "fixPrice" && Number(this.modifyPricePercent) > 100000) {
          this.modifyPricePercent = 100000;
        }
      },
      // 改价加减change
      pricePercentChange(val) {
        if (this.activePriceName == "percent" && Number(val) > 20) {
          this.modifyPricePercent = 20;
        } else if (this.activePriceName == "fixPrice" && Number(val) > 100000) {
          this.modifyPricePercent = 100000;
        }
      },
      // 计算价格和商标
      computedBrandPrice() {
        if (this.multiBrand.length > 1) {
          let brandArr = [];
          this.multiBrand.forEach(item => {
            // if (item.price!='') {

            // }
            this.multiPriceArr.push(item.price ? item.price : 0);
            if (item && item.tmName !== "") {
              brandArr.push(item.tmName);
            }
            // this.brandInfo = brandArr.join('、');
            this.brandInfoCount = brandArr.length;
            this.multiPriceArr.sort((a, b) => {
              return a - b;
            });

            if (this.multiPriceArr.length > 1) {
              if (this.fen2yuanFixed(this.multiPriceArr[0]) == 0 && this.fen2yuanFixed(this.multiPriceArr[this
                  .multiPriceArr.length - 1]) == 0) {
                this.priceRangeDesc = '￥ 面议';
              } else {
                this.priceRangeDesc =
                  `￥ ${this.fen2yuanFixed(this.multiPriceArr[0])==0?'面议':this.fen2yuanFixed(this.multiPriceArr[0])} - ￥ ${this.fen2yuanFixed(this.multiPriceArr[this.multiPriceArr.length - 1])}`;
              }
            } else {
              if (this.fen2yuanFixed(this.multiPriceArr[this.multiPriceArr.length - 1]) == 0) {
                this.priceRangeDesc = `￥面议`;
              } else {
                this.priceRangeDesc =
                  `￥面议 - ${this.fen2yuanFixed(this.multiPriceArr[this.multiPriceArr.length - 1])==0?'面议':this.fen2yuanFixed(this.multiPriceArr[this.multiPriceArr.length - 1])}`;
              }
            }

            this.marketPrice = this.priceRangeDesc;
          });
          this.brandInfo = brandArr.splice(0, 3).join("、");
        } else {
          if (this.multiBrand.length == 1) {
            this.brandInfo = this.multiBrand[0].tmName;
            this.priceRangeDesc =
              `￥ ${this.fen2yuanFixed(this.multiBrand[0].price)==0?'面议':this.fen2yuanFixed(this.multiBrand[0].price)}`;
          }
          this.marketPrice = this.priceRangeDesc;
        }
      },
      fen2yuanFixed(val) {
        if (val) {
          if (val == "" || typeof Number(val) !== "number") return val;
          return Math.ceil(Number(val) / 100);
        } else {
          return 0;
        }
      },

      // 校验
      verifyDialog() {
        if (this.users == "") {
          this.$message.warning("请输入联系人");
          return false;
        }
        if (this.phoneNo == "") {
          this.$message.warning("请输入联系电话");
          return false;
        }
        let reg = /^1\d{10}$/;
        if (!reg.test(this.phoneNo)) {
          this.$message.warning("请输入正确的联系电话");
          return false;
        }
        return true;
      },
      // 创建改价入参
      createPriceParams() {
        let queryParams = {
          contactName: this.users,
          contactPhone: this.phoneNo,
          markupType: 2,
          markupId: "",
          markupRecordId: "",
          list: []
        };
        queryParams["markupScale"] = this.modifyPricePercent || 0;
        if (this.multiBrand.length) {
          this.multiBrand.forEach(item => {
            queryParams["list"].push({
              channelPrice: item.price,
              esId: item.id
            });
          });
        }

        return queryParams;
      },
      // 查询分享接口获取id
      async queryAddShare() {
        let queryArr = [];
        let params = {
          contactName: this.users,
          contactPhone: this.phoneNo,
          userId: this.userInfo.userId
        };
        // 参数处理比较复杂直接分享直接拿值  改价分享1.加价需要计算加价后的钱， 减价最低减到20%然后计算减价后的钱，多选的话每个商标都得计算
        if (this.multiBrand.length == 1) {
          if (this.activePriceName == "percent" && !!this.modifyPricePercent) {
            params = Object.assign({}, params, {
              esId: this.multiBrand[0].id,
              markupAfterPrice: parseInt(
                this.multiBrand[0].price * Number(1 + Number(this.modifyPricePercent) / 100)
              )
            });
            queryArr.push(params);
          } else {
            params = Object.assign({}, params, {
              esId: this.multiBrand[0].id,
              markupAfterPrice: parseInt(
                this.multiBrand[0].price + Number(this.modifyPricePercent * 100)
              )
            });
            queryArr.push(params);
          }
        } else {
          this.multiBrand.forEach(item => {
            if (this.activePriceName == "percent" && !!this.modifyPricePercent) {
              queryArr.push({
                ...params,
                esId: item.id,
                markupAfterPrice: parseInt(
                  item.price * Number(1 + Number(this.modifyPricePercent) / 100)
                )
              });
            } else {
              queryArr.push({
                ...params,
                esId: item.id,
                markupAfterPrice: parseInt(
                  item.price + Number(this.modifyPricePercent * 100)
                )
              });
            }
          });
        }
        const {
          code,
          data,
          subCode
        } = await addShare({
          list: queryArr
        });
        if (code == "00000") {
          createQrcode({
            width: 150,
            path: `pages/shareList/shareList?id=${data}`,
            type: "BRAND_SOURCE"
          }).then(
            res => {
              let base64PreFix = "data:image/jpeg;base64,";
              if (res.code == "00000") {
                this.showShareUrl = base64PreFix + res.data.data;
              }
            },
            err => {
              console.log(err);
            }
          );
        }
      },
      // 恢复弹窗初始值
      resetShareDialog() {
        this.picShareParams = {
          rowNum: 3,
          colNum: 3,
          shareName: "交易商标推荐",
          fontColor: "#000000",
          fontSize: 22,
          isBold: false,
          showName: true,
          showPrice: false,
          showRegNo: false,
          showCls: false,
          showConnect: true,
          headerBgImg: "",
          headerBgImgList: [],
          bodyBgColor: "#f1f1f1",
          imgBgColor: "",
          isOriginImg: true,
          sortType: localStorage.getItem('wh_sortType') || "default"
        };
        this.multiPriceArr = [];
        this.currentBrandList = [];
        this.pageNo = 1;
        this.pageSize = 0;
        this.total = 0;
        this.isCheckAll = false; // 是否勾选全部图片
        this.maxPageNum = 0;
        this.brokerQrcode = require("@/assets/images/common/ewm.png"); // 经纪人二维码

        this.batchBrandList = []; // 全部图片列表
        this.brandInfo = "";
        this.priceRangeDesc = "";
        this.marketPrice = "";
        this.modifyPricePercent = 0;
        this.activePriceName = "percent";
      },

      // 加价降价tab点击
      handlePriceTabClick(tab, event) {
        this.modifyPricePercent = 0;
        this.marketPrice = this.priceRangeDesc;
      },

      changeFontColor(val) {
        this.picShareParams.fontColor = val;
      },
      changeBodyBgColor(val) {
        this.picShareParams.BodyBgColor = val;
      },
      changeImgBgColor(val) {
        this.picShareParams.imgBgColor = val;
      },
      updateCoverImg(cover) {
        this.picShareParams.headerBgImg = cover.coverImg.length > 0 ? cover.coverImg[0].name : "";
        this.picShareParams.headerBgImgList = cover.coverImg;
      },

      // 渲染商标类别
      renderCls(cls) {
        let label = "";
        this.categoryOptions.forEach(item => {
          if (cls == item.dictValue) {
            label = item.dictLabel;
          }
        });
        return label;
      },
      async renderOss2Base(url) {
        try {
          if (!url) {
            return "";
          }
          let base64PreFix = "data:image/jpeg;base64,";
          let {
            code,
            data
          } = await oss2Base64({
            ossUrl: url
          });
          if (code == "00000") {
            if (data) {
              return base64PreFix + data;
            } else {
              return "";
            }
          } else {
            return "";
          }
        } catch (error) {
          console.log(error);
        }
      },
      handleBrandList(isSDel) {
        var that = this;
        if(isSDel==1){
          that.total = that.multiBrand.length;
          that.maxPageNum = Math.ceil(that.multiBrand.length / that.pageSize);
          let yuShu = that.multiBrand.length % that.pageSize;
          if(yuShu == 0){
            that.pageNo = that.pageNo - 1 <= 0 ? 1 : that.pageNo - 1;
          }
          let startIndex = (that.pageNo - 1) * that.pageSize;
          let endIdx = that.pageNo * that.pageSize;
          that.currentBrandList = that.multiBrand.slice(startIndex, endIdx);
        } else {
          that.maxPageNum = Math.ceil(that.total / that.pageSize);
          let startIndex = (that.pageNo - 1) * that.pageSize;
          let endIdx = that.pageNo * that.pageSize;
          that.currentBrandList = that.multiBrand.slice(startIndex, endIdx);
        }
      },
      // 当前页
      handleCurrentChange(val) {
        // eslint-disable-next-line vue/no-mutating-props
        this.pageNo = val;
        this.handleBrandList();
      },
      handlePreClick(val) {
        if (this.queryParams.pageNo === 1) {
          return;
        }
        // eslint-disable-next-line vue/no-mutating-props
        this.pageNo = val;
        this.handleBrandList();
      },
      handleNextClick(val) {
        let maxPageNum = Math.ceil(this.total / this.pageSize);
        if (this.pageNo === maxPageNum) {
          return;
        }
        // eslint-disable-next-line vue/no-mutating-props
        this.pageNo = val;
        this.handleBrandList();
      },
      getCurrentTime() {
        let curYear = new Date().getFullYear().toString();
        let curMonth =
          new Date().getMonth() + 1 < 10 ?
          "0" + (new Date().getMonth() + 1).toString() :
          (new Date().getMonth() + 1).toString();
        let curDate =
          new Date().getDate() < 10 ?
          "0" + new Date().getDate().toString() :
          new Date().getDate().toString();
        let curHour =
          new Date().getHours() < 10 ?
          "0" + new Date().getHours().toString() :
          new Date().getHours().toString();
        let curMin =
          new Date().getMinutes() < 10 ?
          "0" + new Date().getMinutes().toString() :
          new Date().getMinutes().toString();
        let curSec =
          new Date().getSeconds() < 10 ?
          "0" + new Date().getSeconds().toString() :
          new Date().getSeconds().toString();
        let curMillSec =
          new Date().getMilliseconds() < 10 ?
          "0" + new Date().getMilliseconds().toString() :
          new Date().getMilliseconds().toString();
        return curYear + curMonth + curDate + curHour + curMin + curSec + curMillSec;
      },
      sortChinese(arr, dataLeven) {
        // 参数：arr 排序的数组; dataLeven 数组内的需要比较的元素属性
        /* 获取数组元素内需要比较的值 */
        function getValue(option) {
          // 参数： option 数组元素
          if (!dataLeven) return option;
          var data = option;
          dataLeven.split(".").filter(function (item) {
            data = data[item];
          });
          return data + "";
        }
        arr.sort(function (item1, item2) {
          return getValue(item1).localeCompare(getValue(item2), "zh-CN");
        });
      },
      changeImageColor(imageUrl, color = "#00ff7f") {
        return new Promise((resolve, reject) => {
          let threshold = 114; //默认颜色阀值 为 114 －>和默认图相关
          let img = new Image();
          img.crossOrigin = "Annoymous";
          img.src = imageUrl + "?v=" + Math.random();
          let newR = parseInt("0x" + color.substr(1, 2));
          let newG = parseInt("0x" + color.substr(3, 2));
          let newB = parseInt("0x" + color.substr(5, 2));
          //图片加载后进行处理
          img.onload = function () {
            let width = img.width,
              height = img.height,
              canvas = document.createElement("canvas"),
              ctx = canvas.getContext("2d");
            canvas.width = width;
            canvas.height = height;
            ctx.drawImage(img, 0, 0, img.width, img.height); // 参数可自定义

            // 将源图片复制到画布上
            ctx.drawImage(img, 0, 0, width, height);
            // 获取画布的像素信息
            let imageData = ctx.getImageData(0, 0, width, height),
              data = imageData.data;
            // 对像素集合中的单个像素进行循环，每个像素是由4个通道组成，所以要注意
            let i = 0;
            while (i < data.length) {
              let r = data[i++],
                g = data[i++],
                b = data[i++],
                a = data[i++];
              //计算透明度
              let alp = (255 - r) / (255 - threshold);
              //判断是否透明
              let isTransparent = r == 255 && g == 255 && b == 255 && a == 255;
              if (isTransparent) {
                data[i - 1] = 0;
              } else {
                data[i - 4] = newR;
                data[i - 3] = newG;
                data[i - 2] = newB;
                data[i - 1] = a !== 255 ? 255 - a : alp * 255; //处理透明的图片和不透明的图片
              }
            }
            // 将修改后的代码复制回画布中
            ctx.putImageData(imageData, 0, 0);
            // 图片导出为 png 格式
            let imgType = "image/png";
            let imgData = canvas.toDataURL(imgType, 1);
            resolve(imgData);
            canvas = null; // 清除canvas元素
            img = null; // 清除img元素
          };
          img.onerror = function () {
            reject(new Error("Could not load image at " + imageUrl));
          };
        });
      },
      // 单独下载为png图片
      singleDownload(imgName) {
        // {分项名称}+{统计时段}+“能耗报表”+{导出时间（YYMMDDMMSS）}.png
        try {
          // 文件名称
          const filename = `${this.picShareParams.shareName}_${this.pageNo}.png`;
          Html2Canvas(document.querySelector(imgName), {
            // scale: 2,
            useCORS: true,
            ignoreElements: element => {
              // 跳过指定元素
              // 跳过下载按钮
              if (element.id === "downFileBtn") {
                return true;
              }
            }
          }).then(canvas => {
            const img = document.createElement("a");
            img.href = canvas.toDataURL("image/png", 1.0);
            img.download = filename;
            img.click();
          });
        } catch (error) {
          console.log(error);
        }
      },
      // 图片复制
      singleCopyImg(index) {
        let opt = {
          dpi: 350,
          scale: 3,
          useCORS: true
        };
        let img = document.createElement("img");
        Html2Canvas(document.querySelector("#nineGirdShare-" + index), opt).then(canvas => {
          let imgBlob = canvas.toDataURL("image/jpeg", 1.0);
          let imgData = imgBlob.toString().substring(imgBlob.indexOf(",") + 1);
          img.src = "data:image/png;base64," + imgData;
          let base64 = imgData;
          img.style.width = canvas.style.width;
          img.style.height = canvas.style.height;
          this.copyImg(base64);
        });
      },
      copyImg: function (base64) {
        try {
          if (document.body.createControlRange) {
            //IE 11 需要有个img标签
            var controlRange;
            var imgs = document.getElementById("hidImag");
            imgs.onload = function () {
              controlRange = document.body.createControlRange();
              imgs.contentEditable = "true";
              controlRange.addElement(imgs);
              try {
                var successful = controlRange.execCommand("copy");
                var msg = successful ? "successful" : "unsuccessful";
              } catch (err) {
                console.log(err);
              }
            };
            imgs.src = "data:image/png;base64," + base64;
          } else {
            //chrome
            const blobInput = this.base64toBlob(base64, "image/png");
            const clipboardItemInput = new ClipboardItem({ "image/png": blobInput });
            navigator.clipboard.write([clipboardItemInput]);
            this.$message.success("复制成功");
          }
        } catch (e) {
          console.warn(e);
        }
      },
      base64toBlob: function (dataURI, type) {
        var byteString = window.atob(dataURI); //base64 解码
        var arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
        var intArray = new Uint8Array(arrayBuffer); //创建视图

        for (var i = 0; i < byteString.length; i++) {
          intArray[i] = byteString.charCodeAt(i);
        }
        return new Blob([intArray], {
          type: type
        });
      },
      // 全部下载
      StoreDowQrcode(arr, blogTitle) {
        var zip = new JSZip();
        var imgs = zip.folder(blogTitle);
        var baseList = [];
        var _this = this;
        arr.forEach((item, index) => {
          var image = new Image();
          image.setAttribute("crossOrigin", "anonymous");
          image.onload = function () {
            var canvas = document.createElement("canvas");
            canvas.width = image.width;
            canvas.height = image.height;
            var context = canvas.getContext("2d");
            context.drawImage(image, 0, 0, image.width, image.height);
            var url = canvas.toDataURL("image/png"); //得到图片的base64编码数据
            baseList.push({
              name: item.name,
              img: url.substring(22)
            });
            if (baseList.length === arr.length) {
              if (baseList.length > 0) {
                _this.$notify({
                  title: "成功",
                  message: "即将下载",
                  type: "success"
                });
                for (let k = 0; k < baseList.length; k++) {
                  imgs.file(baseList[k].name + ".png", baseList[k].img, {
                    base64: true
                  });
                }
                zip.generateAsync({
                  type: "blob"
                }).then(function (content) {
                  FileSaver.saveAs(content, blogTitle + ".zip");
                });
              } else {
                _this.$notify.error({
                  title: "错误",
                  message: "暂无图片可下载"
                });
              }
            }
          };
          image.src = item.url;
        });
      },
      // 全部下载
      async downloadAll() {
        try {
          let that = this;
          let imgDataUrl = await Promise.all(that.batchBrandList.map((ele, index) => {
            return new Promise(async function (resolve, reject) {
              const filename = `${that.picShareParams.shareName}_0${index + 1}`;
              let canvas = await Html2Canvas(document.querySelector("#nineGirdShare-" + index), {
                // scale: 2,
                useCORS: true,
                ignoreElements: element => {
                  // 跳过指定元素
                  if (element.classList.contains("idx")) {
                    return true; // 排除掉这个元素
                  }
                  return false; // 保留这个元素
                }
              })
              let href = canvas.toDataURL("image/png");
              resolve({
                name: filename,
                url: href
              })
            })
          }))
          this.StoreDowQrcode(imgDataUrl, this.picShareParams.shareName);
        } catch (error) {
          console.log(error);
        }
      },
      filterClasses() {
        this.ifFiltered = !this.ifFiltered;
        
        const filteredMap = new Map();  
        // 结果数组，用于存放最终展示的商标  
        const result = [];  
      
        this.multiBrand.forEach(trademark => {  
          if (trademark.tmName === "图形") {  
            result.push(trademark);  
          } else {  
            let tn = this.extractChineseChars(trademark.tmName);
            let existing = filteredMap.get(tn);  
  
            // 如果没有现有记录，或者当前大类更靠前，或者大类相同但价格更低  
            if (!existing ||   
              (existing.intCls > trademark.intCls) ||   
              (existing.intCls === trademark.intCls && existing.marketPrice > trademark.marketPrice)) {  
              // 更新Map中的记录  
              filteredMap.set(tn, trademark);  
            }  
          }  
        });  
      
        // 将Map中的记录（即处理过的非“图形”商标）添加到结果数组中  
        result.push(...filteredMap.values());
        let trademarkArray = result;

        // // 过滤掉图形商标
        // let trademarkArray = this.multiBrand.filter(trademark => !trademark.tmName.includes('图形'));
        // // 对商标进行排序，按照商标名和大类进行排序
        // trademarkArray.sort((a, b) => a.tmName.localeCompare(b.tmName) || a.intCls - b.intCls || a.marketPrice - b.marketPrice);

        // let filteredTrademarks = [];
        // let seenNames = new Set();

        // trademarkArray.forEach(trademark => {
        //   if (!seenNames.has(trademark.tmName !='图形' && trademark.tmName.replace(/[a-zA-Z]/g, ''))) {
        //     seenNames.add(trademark.tmName.replace(/[a-zA-Z]/g, ''));
        //     filteredTrademarks.push(trademark);
        //   }
        // });

        // console.log(filteredTrademarks);
        console.log(this.multiBrand);
        if(this.ifFiltered){
          this.dcFilterList = JSON.parse(JSON.stringify(this.multiBrand));
          this.multiBrand = JSON.parse(JSON.stringify(trademarkArray))
        } else{
          this.multiBrand = JSON.parse(JSON.stringify(this.dcFilterList));
        }
        this.total = this.multiBrand.length;
        this.pageNo = 1;
        if (this.picShareParams.sortType == "default") {
          let filterArr = this.deepCloneBrandList.filter(bObj => this.multiBrand.some(aObj => aObj.id == bObj.id));
          this.multiBrand = filterArr;
        } else if (this.picShareParams.sortType == "tmName") {
          this.sortChinese(this.multiBrand, "tmName");
        } else if (this.picShareParams.sortType == "priceDown") {
          this.multiBrand.sort((p1, p2) => {
            return p2.price - p1.price; // 按年龄降序排
          });
        } else if (this.picShareParams.sortType == "priceUp") {
          this.multiBrand.sort((p1, p2) => {
            return p1.price - p2.price; // 按年龄降序排
          });
        }

        this.handleBrandList();
      },
      extractChineseChars(str) {  
        const chineseChars = str.match(/[\u4e00-\u9fa5]+/g);  
        return chineseChars && chineseChars.length > 0 && chineseChars.join() || str;  
      },
      showCopyBrandNameDia(){
        this.copyBrandNameDiaVisible = true;
        this.copyBrandInfo = '';

        // 提取去重的商标名集合
        // const uniqueTmNames = [...new Set(this.multiBrand.map(item => item.tmName))];

        let uniqueTmNames = []
        this.dcFilterList.forEach(item => {
          if(item.tmName=="图形"){
            uniqueTmNames.push(item.tmName+" "+item.regNo)
          }else{
            uniqueTmNames.push(item.tmName)
          }
        })
        uniqueTmNames = [...new Set(uniqueTmNames)]

        // 提取去重排序的大类集合并补0
        const uniqueIntCls = [...new Set(this.dcFilterList.map(item => item.intCls))]
            .map(cls => cls < 10 ? `0${cls}` : cls)
            .sort((a, b) => a - b);

        // console.log(result);
        this.copyBrandInfo = `买商标找${this.users} ${this.phoneNo} ==> {${uniqueIntCls.join('、')}}类 ${uniqueTmNames.join('，')}` ;
      },
      handleCloseDialog(){
        this.copyBrandNameDiaVisible = false;
        this.copyBrandInfo = '';
      },
      handleCopy(){
        const textarea = document.createElement('textarea');
        textarea.value = this.copyBrandInfo;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.$message.success("复制成功");
        this.handleCloseDialog();
      },
      copyBrandName() {
        let text = '';
        this.multiBrand.forEach(element => {
          text += element.regNo + "    " + element.tmName + "\n";
        });
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.$message.success("复制成功");
      },
    }
  }
</script>
<style lang="scss" scoped>
  .nineGridShareBox {
    width: 100%;
    min-width: 1280px;
    text-align: left;

    .normalBtn {
      background-color: #ff7200;
      border-color: #ff7200;
      padding: 8px 15px;

      &:focus,
      &:hover {
        background: #ff7200;
        border-color: #ff7200;
      }
    }

    .newBut {
      color: #ff7200;
      border-color: #ff7200;
    }
    .newBut.is-disabled{
      color: #C0C4CC;
      cursor: not-allowed;
      background-image: none;
      background-color: #FFFFFF;
      border-color: #EBEEF5;
    }

    .top-content {
      margin: 0 auto 0;
      width: 1280px;
      padding-bottom: 20px;
      position: relative;
      box-sizing: border-box;

      .flex-wrapper {
        display: flex;
        margin-top: 15px;

        &:first-child {
          margin-top: 0;
        }

        ::v-deep .el-select {
          width: 350px;
        }

        .flex-normal-left {
          width: 80px;
          color: #666666;
          font-size: 12px;
          align-self: center;
        }

        .flex-normal-right {

          ::v-deep .el-radio-button__orig-radio:checked+.el-radio-button__inner {
            background-color: rgba(255, 114, 0, 0.1);
            color: #ff7200;
            border-color: #ff7200;
          }

          ::v-deep .el-radio-button__inner {
            width: 110px;
          }

          .numItem {
            display: inline-block;
            width: 28px;
            height: 28px;
            line-height: 28px;
            border: 1px solid #DDDDDD;
            color: #666666;
            background: #fff;
            border-radius: 2px;
            margin-right: 5px;
            font-size: 14px;
            text-align: center;
            cursor: pointer;

            &:hover {
              border-color: #FF7200;
            }
          }

          .activeNum {
            border-color: #FF7200;
            color: #FF7200;
            background-color: rgba(255, 114, 0, 0.10);
          }

          .shareNameInput {
            width: 350px;
            margin-right: 5px;
          }

          .styleInput {
            width: 32px;
            margin-right: 5px;

            ::v-deep .el-input__inner {
              padding: 0;
              text-align: center;
            }
          }

          .styleWeight {
            display: inline-block;
            width: 32px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            border: 1px solid #dcdfe6;
          }

          .actBtn {
            padding: 9px;
            background-color: rgba(255, 114, 0, 0.1);
            color: #ff7200;
            border-color: #ff7200;
          }

          .norBtn {
            padding: 9px;

            &:hover,
            &:focus {
              color: #606266;
              border-color: #dcdfe6;
              background-color: #fff;
            }
          }
        }

        .shareNameBox {
          position: relative;
          height: 32px;

          .shareNameInput {
            position: relative;
            top: -10px;
          }

          .styleInput {
            position: relative;
            top: -10px;
          }
        }

        .headerBgImg {
          display: flex;
          flex-direction: column;

          .imgTip {
            color: #999999;
            font-size: 12px;
            margin-top: 8px;
            align-self: center;

            img {
              width: 12px;
            }
          }

          .singleUpload {
            ::v-deep .before-upload {
              width: 350px;
              height: 50px;
            }

            ::v-deep .el-upload {
              height: 50px;
            }
          }
        }
      }

      .top-content-info {
        display: flex;
        padding: 16px 30px;
        background: #FAFAFA;

        .top-content-info-left,
        .top-content-info-right {
          flex: 1;
        }

        .top-content-info-left {
          margin-right: 50px;
        }
      }

      .price-body-title {
        display: flex;
        font-size: 12px;
        line-height: 15px;
      }

      .price-body-desc {
        color: #222;
        font-size: $font-size-small;
      }

      .price-body-tab {
        margin-top: 12px;

        ::v-deep .el-tabs__header {
          margin-bottom: 0;
        }
      }

      .users-phone {
        width: 100%;
        display: flex;
        flex-direction: row;

        &:first-child {
          ::v-deep .el-input {
            width: 130px;
          }
        }

        &:last-child {
          ::v-deep .el-input {
            width: 130px;
          }
        }

        .phone-no {
          ::v-deep .el-input__inner {
            width: 240px;
          }
        }
      }

      .change-price-desc {
        color: #222;
        font-size: $font-size-small;
        margin-bottom: 10px;

        span {
          font-weight: bold;
        }
      }

      .change-price-tab {
        display: flex;
        flex-direction: row;
        line-height: 30px;

        ::v-deep .el-tabs .el-tabs__header .el-tabs__nav-wrap .el-tabs__nav-scroll .el-tabs__nav .el-tabs__item.is-top,
        ::v-deep .el-tabs .el-tabs__header .el-tabs__nav-wrap .el-tabs__nav-scroll .el-tabs__nav .el-tabs__item.is-top.is-active {
          width: 55px;
          font-size: 12px;
        }

        .el-input {
          width: 270px;
          font-size: 12px;
        }
      }

      .change-price-orange {
        font-size: 20px;
        font-weight: bold;
        color: $color-text;
      }

      .price-sub-desc {
        margin-top: 14px;
        margin-bottom: 14px;
        padding-left: 16px;
        color: #999;
        font-size: $font-size-small;
        background: url("@/assets/images/common/icon-warning.png") no-repeat 0 center;
        background-size: 12px;
      }

      .inputGroup {
        width: 110px;
        margin-right: 10px;

        ::v-deep .el-input-group__append {
          padding: 0 10px;
        }
      }

    }

    .bottom-content {
      text-align: left;
      margin: 0 0 60px;
      padding: 0 20px;
      width: 1280px;
      box-sizing: border-box;

      .picShareBox {
        padding: 0 7px 16px;
        overflow: auto;

        &::-webkit-scrollbar {
          width: 2px;
          height: 5px;
        }

        &::-webkit-scrollbar-thumb {
          background-color: #ccc;
          border-radius: 5px;
        }

        &::-webkit-scrollbar-track {
          background-color: #fefefe;
        }
      }

      .nineGirdShare {
        // height: 100%;
        // width: 100%;
        // padding: 10px;
        // overflow: auto;
        width: auto;

        .share-header-wrapper {
          position: relative;

          .header-img {
            width: 100%;
            min-height: 70px;

            img {
              width: 100%;
            }
          }

          .share-header {
            width: 100%;
            text-align: center;
            font-family: MicrosoftYaHei;
            // line-height: 50px;
            position: absolute;

            .share-name {
              padding: 5px 20px;
              background: #fff;
              border-radius: 6px;
            }
          }
        }

        .share-content {
          overflow-x: auto;

          &::-webkit-scrollbar {
            width: 2px;
            height: 5px;
          }

          &::-webkit-scrollbar-thumb {
            background-color: #ccc;
            border-radius: 5px;
          }

          &::-webkit-scrollbar-track {
            background-color: #fefefe;
          }

          .singlePage {
            display: flex;
            flex-wrap: wrap;
            height: 100%;
            padding-left: 20px;
            padding-right: 10px;
            padding-top: 10px;
          }

          .brand-wrapper {
            display: flex;
            width: 230px;
            flex-direction: column;
            align-items: center;
            font-size: 12px;
            background-color: #fff;
            margin-right: 10px;
            margin-bottom: 10px;
            padding: 5px 5px 10px;
            box-sizing: border-box;
            position: relative;

            &:hover .close {
              display: block;
            }

            .close {
              display: none;
              width: 18px;
              height: 18px;
              position: absolute;
              right: 10px;
              top: 10px;
              cursor: pointer;
            }

            .logo {
              width: 220px;
              height: 220px;
              line-height: 220px;
              cursor: pointer;

              img {
                width: 100%;
                line-height: 220px;
                max-height: 220px;
                vertical-align: middle;
              }
            }

            .tmName {
              color: #222222;
              font-weight: bold;
              text-overflow: ellipsis;
              white-space: nowrap;
              overflow: hidden;
              width: 100%;
              text-align: center;
              font-size: 13px;
            }

            .marketPrice {
              color: #ff7200;
            }

            .tmName,
            .marketPrice,
            .intCls,
            .regNo {
              line-height: 18px;
            }
          }
        }

        .share-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px 20px 30px;

          .footer-left {
            display: flex;
            align-items: center;

            .img-avatar {
              width: 80px;
              height: 80px;
              border-radius: 50%;

              img {
                width: 100%;
                height: 100%;
                border-radius: 50%;
              }
            }

            .user-info {
              margin-left: 10px;

              p {
                color: #222;

                &:first-child {
                  font-weight: bold;
                  font-size: 16px;
                  margin-bottom: 10px;
                }

                &:last-child {
                  font-size: 14px;
                }
              }
            }
          }

          .footer-right {
            display: flex;
            align-items: center;

            .tip {
              color: #666666;
              line-height: 20px;
              margin-right: 10px;
            }

            .qrcode {
              width: 100px;
              height: 100px;

              img {
                width: 100%;
                height: 100%;
              }
            }
          }
        }
      }

      .mutilPage {
        padding: 10px 7px;
        overflow: auto;

        &::-webkit-scrollbar {
          width: 2px;
          height: 5px;
        }

        &::-webkit-scrollbar-thumb {
          background-color: #ccc;
          border-radius: 5px;
        }

        &::-webkit-scrollbar-track {
          background-color: #fefefe;
        }

        .mutil-wrapper {

          // transform: scale(0.2);
          .nineGirdShare {
            height: auto;
          }

          .idx {
            color: #222;
            font-size: 12px;
            line-height: 30px;
            text-align: center;
          }
        }
      }

    }

    .opt-footer {
      position: fixed;
      bottom: 0px;
      width: 100%;
      min-width: 590px;
      height: 56px;
      background: #FFFFFF;
      box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
      box-sizing: border-box;
      padding: 0px 30px;

      .opt-line {
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        img {
          width: 12px;
        }
      }
    }
  }

  .dialogWrapper {
    color: #222;
    font-family: MicrosoftYaHei !important;
    ::v-deep .el-dialog__title {
      font-weight: bold;
      font-size: $font-size-medium-x;
    }
    ::v-deep .el-dialog__header {
      box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
      border-radius: 2px 2px 0px 0px;
      font-size: 16px;
      font-weight: bold;
      color: #222222;
      line-height: 20px;
      padding: 12px 20px 12px;
    }
    ::v-deep .el-dialog__body {
      padding-top: 15px;
    }
    
    .lineItem{
      display: flex;
      align-items: center;
      line-height: 32px;
      margin-bottom: 10px;
      .con{
        flex: 1 ;
        font-size: 12px;
        font-weight: 400;
        color: #222222;
        ::v-deep .el-textarea__inner{
          font-size: 12px;
          font-weight: 400;
          color: #666666;
          font-family: MicrosoftYaHei;
        }
      }
      
    }
    .footer{
      text-align: right;
      margin-top: 15px;
      .btn{
        width: 80px;
        font-size: 14px;
      }
    }
  }
</style>