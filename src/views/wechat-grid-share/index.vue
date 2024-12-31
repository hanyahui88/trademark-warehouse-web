<template>
  <div class="container">
      <div class="header">
          <div class="label">标题：</div>
          <div class="value">{{gridConfig.title}}</div>
          <div class="set" @click="openSetDialog">设置</div>
      </div>
    <div class="scroll-view">
        <div v-for="(item,index) in list" :key="index">
          <div class="part-box" :style="`--realCol:${gridConfig.col}`" :id="`part-box${index}`">
              <div class="sub-title">{{gridConfig.title}}</div>
              <div class="grid-item-box" :style="`--realCol:${gridConfig.col}`">
                <div class="grid-item" v-for="(subItem,subIndex) in item" :key="subItem.idStr">
                    <div class="delete-btn" v-if="!shotStatus" :class="{'hide-for-screenshot':shotStatus}" @click="deleteItem(index,subIndex)" >
                      <img src="@/assets/images/wechat-grid-share/delete.svg"/>
                    </div>
                    <div class="logo-box">
                      <img class="logo" :src="subItem.brandDrawImage || subItem.defaultBrandDrawImage" alt="" />
                    </div>
                    <div class="name" v-if="gridConfig.showItemInfo[0]['checked']">{{subItem.tmName}}</div>
                    <div class="type" v-if="gridConfig.showItemInfo[1]['checked']">{{subItem.intClsName}}</div>
                    <div class="regNo" v-if="gridConfig.showItemInfo[2]['checked']">{{subItem.regNo}}</div>
                    <div class="price" v-if="gridConfig.showItemInfo[3]['checked']">{{subItem.sellPrice ? '￥'+subItem.sellPriceYuan :'面议'}}</div>
                </div>
              </div>
              <div class="contact-info" v-if="gridConfig.showItemInfo[4]['checked']">
                <img src="@/assets/images/wechat-grid-share/icon-orange-phone.svg" class="icon" />
                <div class="label">联系方式：</div>
                <div class="value">{{gridConfig.users}}-</div>
                <div class="value">{{gridConfig.phoneNo}}</div>
              </div>
          </div>
        </div>
    </div>
    <div class="footer">
        <div class="copy" @click="openCopyDialog">
          <img src="@/assets/images/wechat-grid-share/icon-grid-copy.svg" class="icon" />
            复制商标名
        </div>
        <div class="line"></div>
        <div class="preview" @click="startShotToImage">
            <img src="@/assets/images/wechat-grid-share/icon-grid-review.svg" class="icon" />
            预览及下载
        </div>
    </div>
    <GridImageShareSet :isShow="showSetDialog" :config="gridConfig" @close="closeSetDialog" @submit="submitSetDialog"> </GridImageShareSet>
    <GridImageShareCopyName :isShow="showCopyDialog" :content="copyContent" @close="closeCopyDialog" ></GridImageShareCopyName>
</div>
</template>
<script>
import { ImagePreview, Toast } from 'vant';
import html2canvas from 'html2canvas';
import GridImageShareSet from './components/GridImageShareSet'
import GridImageShareCopyName from './components/GridImageShareCopyName'
import axios from "axios";
export default {
  components: {
    GridImageShareSet,
    GridImageShareCopyName
  },
  data() {
    return {
      wgToken: '',
      userIde: '',
      userName: '',
      userPhone: '',
      originList: [],
      list: [],
      noLogo: require('@/assets/images/wechat-grid-share/no-logo.png'),
      gridConfig: {
        title: '交易商标推荐',
        row: 3,
        col: 3,
        realCol: 3,
        realRow: 3,
        showItemInfo: [{
          label: '商标名',
          checked: true
        }, {
          label: '类别',
          checked: false
        }, {
          label: '申请号',
          checked: false
        }, {
          label: '交易价',
          checked: false
        }, {
          label: '联系方式',
          checked: false
        }],
        users: '',
        phoneNo: '',
        brandSort: [{
          label: '默认',
          checked: true
        }, {
          label: '商标名',
          checked: false,
          orderBy: 'tmName',
          direction: 'asc'
        }, {
          label: '交易价↑',
          checked: false,
          orderBy: 'sellPrice',
          direction: 'asc'
        }, {
          label: '交易价↓',
          checked: false,
          orderBy: 'sellPrice',
          direction: 'desc'
        }],
        filterSameName: false
      },
      showCopyDialog: false,
      copyContent: '',
      showSetDialog: false,
      shotStatus: false,
      dcFilterList: [],
    }
  },
  created() {
    const urlParams = new URLSearchParams(window.location.search);
    this.wgToken = urlParams.get('wgToken');
    this.userIde = urlParams.get('userIde');
    this.userName = urlParams.get('userName');
    this.userPhone = urlParams.get('userPhone');
    this.get()
  },
  methods: {
    get(hasTit) {
      const baseUrlMap = new Map([
        ["localhost", `https://apre-qds.quandashi.com`],
        ["wh.quandashi.com", "https://qds.quandashi.com"]
      ]);

      //如果有上面的几个走上面几个，没有的话走默认，可扩展性强一些
      const rootbBaseUrl = baseUrlMap.get(location.hostname) ?
        baseUrlMap.get(location.hostname) :
        location.hostname.indexOf("apre") > -1 ?
        "https://apre-qds.quandashi.com" :
        "https://qds.quandashi.com";

      axios.post(rootbBaseUrl+'/warehouse/common/getRedisDataList', {
        agencyId: 15991,
        agencyName: "广东中圆知识产权有限公司",
        userIdStr: this.userIde,
        userName: this.userName,
        userPhone: this.userPhone,
        type: 'wechatGridShare'
      }, {headers: {qdsToken: this.wgToken}}).then(res => {
        res.data.data.forEach(item => {
          if (item.defaultBrandDrawImage) {
            item.defaultBrandDrawImage = this.noLogo
          }
          item.sellPriceYuan = this.centToYuan(item.sellPrice)
        })
        this.originList = res.data.data
        this.configContactInfo()
        this.configList()
        this.handleTitle(res.data.data, hasTit)
      })
    },
    deleteItem(index, subIndex) {
      // let positionIndex = (index) * this.gridConfig.row * this.gridConfig.realCol + (subIndex)
      let positionIndex = (index) * this.gridConfig.realRow * this.gridConfig.col + (subIndex)
      this.originList.splice(positionIndex, 1)
      this.handleTitle(this.originList)
      this.configList()
    },
    centToYuan(cents) {
      if (typeof cents !== 'number' || isNaN(cents) || !isFinite(cents) || cents == 0) {
        return ''
      } else {
        return Number((cents / 100).toFixed(2))
      }
    },
    handleTitle(arr, hasTit) {
      if(hasTit == 1){
        return
      }
      var clsArr = [];
      arr.forEach(item => {
        clsArr.push(item.intCls);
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
      if (newArr.length == 45) {
        this.$set(this.gridConfig, 'title', "全部类别交易商标推荐")
      } else {
        if (newArr.length > 5) {
          resArr = newArr.splice(0, 5);
          var str = "";
          for (var i = 0; i < resArr.length; i++) {
            //以指定字符拼接字符串
            str += resArr[i] + "类、";
          }
          if (str.length > 0) {
            str = str.substr(0, str.length - 1);
          }
          str+="..."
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
        }
        this.$set(this.gridConfig, 'title', str + "交易商标推荐")
      }
    },
    configContactInfo() {
      let gridShareContactInfo = localStorage.getItem('gridShareContactInfo') ? JSON.parse(localStorage.getItem('gridShareContactInfo')) : {}
      let users = this.userName
      let phoneNo = this.userPhone
      this.$set(this.gridConfig, 'brandSort', gridShareContactInfo.brandSort || this.gridConfig.brandSort)
      this.$set(this.gridConfig, 'col', gridShareContactInfo.col || 3)
      this.$set(this.gridConfig, 'row', gridShareContactInfo.row || 3)
      this.$set(this.gridConfig, 'realRow', gridShareContactInfo.realRow || 3)
      this.$set(this.gridConfig, 'realCol', gridShareContactInfo.realCol || 3)
      this.$set(this.gridConfig, 'phoneNo', gridShareContactInfo.phoneNo || phoneNo)
      this.$set(this.gridConfig, 'filterSameName', gridShareContactInfo.filterSameName || false)
      this.$set(this.gridConfig, 'showItemInfo', gridShareContactInfo.showItemInfo || this.gridConfig.showItemInfo)
      this.$set(this.gridConfig, 'users', gridShareContactInfo.users || users)
    },
    configList() {
      let brandTotal = this.originList.length
      let col = this.gridConfig.col
      let row = this.gridConfig.row
      let realRow = Math.ceil(brandTotal / this.gridConfig.col)
      // let realCol = Math.ceil(brandTotal / this.gridConfig.row)
      //如果实际只需要一个part就能展示完，且有富于空位
      // if (col * row > brandTotal && realCol < this.gridConfig.col) {
      //   this.$set(this.gridConfig, 'realCol', realCol)
      // } else {
      //   this.$set(this.gridConfig, 'realCol', col)
      // }
      if (col * row > brandTotal && realRow < this.gridConfig.row) {
        this.$set(this.gridConfig, 'realRow', realRow)
      } else {
        this.$set(this.gridConfig, 'realRow', row)
      }
      let listTemp = [...this.originList]
      this.dcFilterList = [...this.originList]
      let groupSize = this.gridConfig.col * this.gridConfig.row
      // 同名多类
      if (this.gridConfig.filterSameName) {
        listTemp = this.filterClasses(listTemp)
      }
      // 排序
      let sortObj = this.gridConfig.brandSort.filter(item => item.checked)
      if (sortObj[0].orderBy) {
        listTemp = this.sortObjects(listTemp, sortObj[0].orderBy, sortObj[0].direction)
      }
      this.originList = listTemp
      // 行列分组
      listTemp = listTemp.reduce((accumulator, currentValue, currentIndex) => {
        const groupIndex = Math.floor(currentIndex / groupSize);
        if (!accumulator[groupIndex]) {
          accumulator[groupIndex] = [];
        }
        accumulator[groupIndex].push(currentValue);
        return accumulator;
      }, []);
      this.list = listTemp
    },
    sortObjects(array, orderBy, orderDirection) {
      const direction = orderDirection === 'asc' ? 1 : -1;
      array.sort((a, b) => {
        const valueA = a[orderBy];
        const valueB = b[orderBy];
        if (typeof valueA === 'number' && typeof valueB === 'number') {
          return (valueA - valueB) * direction;
        } else if (typeof valueA === 'string' && typeof valueB === 'string') {
          return valueA.localeCompare(valueB) * direction;
        }
      });
      return array;
    },
    filterClasses(array) {
      // 过滤掉图形商标
      let trademarkArray = array
      // 对商标进行排序，按照商标名和大类进行排序
      trademarkArray.sort((a, b) => a.tmName.localeCompare(b.tmName) || a.intCls - b.intCls || a.marketPrice - b.marketPrice);

      let filteredTrademarks = [];
      const filteredMap = new Map();
      const result = [];

      trademarkArray.forEach(trademark => {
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
      result.push(...filteredMap.values());

      return result
    },
    extractChineseChars(str) {
      const chineseChars = str.match(/[\u4e00-\u9fa5]+/g);
      return chineseChars && chineseChars.length > 0 && chineseChars.join() || str
    },
    openSetDialog() {
      this.showSetDialog = true
    },
    submitSetDialog(config) {
      this.get(1)
      this.gridConfig = config
      this.configContactInfo()
      this.configList()
      this.closeSetDialog()
    },
    closeSetDialog() {
      this.showSetDialog = false
    },
    startShotToImage() {
      let _this = this
      _this.shotStatus = true
      const loading = Toast({
        type: 'loading',
        forbidClick: true,
        duration: 0
      });
      this.$nextTick(async () => {
        const promises = this.list.map(async (item, index) => {
          let element = document.getElementById("part-box" + index);
          return html2canvas(element, { scale: 3, dpi: 300, useCORS: true, allowTaint: true })
            .then(canvas => {
              return canvas.toDataURL("image/png");
            })
            .catch(error => {
              throw error;
            });
        });
        try {
          const imageUrls = await Promise.all(promises);
          ImagePreview(imageUrls)
          loading.clear();
          _this.shotStatus = false
        } catch (error) {
          loading.clear();
          _this.shotStatus = false
          _this.$toast('生成失败，请重试')
        }
      })
    },
    openCopyDialog() {
      let uniqueTmNames = []
      const uniqueIntCls = [...new Set(this.dcFilterList.map(item => item.intCls))]
        .map(cls => Number(cls) < 10 ? `0${Number(cls)}` : Number(cls))
        .sort((a, b) => a - b);
      this.dcFilterList.forEach(item => {
        if(item.tmName=="图形"){
          uniqueTmNames.push(item.tmName+" "+item.regNo)
        }else{
          uniqueTmNames.push(item.tmName)
        }
      })
      uniqueTmNames = [...new Set(uniqueTmNames)]
      let copyContent = `买商标找${this.userName} ${this.userPhone} ==> {${uniqueIntCls.join('、')}}类 ${uniqueTmNames.join('，')}`;
      this.showCopyDialog = true
      this.copyContent = copyContent
    },
    closeCopyDialog() {
      this.showCopyDialog = false
    },

  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
  font-family: system-ui, -apple-system, "Helvetica Neue", sans-serif;
}
.hide-for-screenshot {
  position: static;
  display: none !important;
}
.container {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #f9f9f9;
}
.main-title {
  background-color: #fff;
  text-align: center;
  height: 11.73vw;
  line-height: 11.73vw;
  font-size: 8vw;
  color: #222222;
  font-weight: bold;
}
.container .header {
  width: 100%;
  height: 12.8vw;
  display: flex;
  align-items: center;
  background-color: #fff;
  line-height: 12.8vw;
  padding: 0 4.8vw;
}

.container .header .label {
  font-size: 3.73vw;
  color: #666666;
}

.container .header .value {
  flex: 1;
  min-width: 0;
  font-size: 3.73vw;
  color: #222222;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0 2.4vw 0 1.87vw;
}

.container .header .set {
  font-size: 3.73vw;
  color: #ff7200;
}

.container .scroll-view {
  width: 100%;
  flex: 1 1 1px;
  overflow-y: auto;
  padding: 2.67vw;
}
.container .scroll-view::-webkit-scrollbar,
.container .scroll-view > div::-webkit-scrollbar {
  display: none;
}
.container .scroll-view > div {
  max-width: calc(100vw - 5.33vw);
  overflow-x: auto;
  margin-bottom: 2.67vw;
}

.container .scroll-view .part-box {
  position: relative;
  width: calc(var(--realCol) * 30.13vw + 4vw);
  background: #fff6ed;
  border-radius: 0.8vw;
  padding: 2.67vw 1.33vw 4.27vw 2.67vw;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.container .scroll-view .part-box::before,
.container .scroll-view .part-box::after {
  content: "";
  position: absolute;
  z-index: 1;
  width: 25vw;
  height: 30vw;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.container .scroll-view .part-box::before {
  top: 0;
  left: 0;
  background-image: url("~@/assets/images/wechat-grid-share/bg-top.png");
}
.container .scroll-view .part-box::after {
  bottom: 0;
  right: 0;
  background-image: url("~@/assets/images/wechat-grid-share/bg-bottom.png");
}
.container .scroll-view .part-box .sub-title {
  position: relative;
  z-index: 2;
  width: calc(var(--realCol) * 30.13vw);
  font-weight: bold;
  font-size: 3.73vw;
  color: #222222;
  line-height: 5.33vw;
  text-align: center;
  margin: 2.67vw 4.53vw 2.67vw;
}

.container .scroll-view .part-box .grid-item-box {
  position: relative;
  z-index: 2;
  width: calc(var(--realCol) * 30.13vw);
  display: flex;
  flex-wrap: wrap;
}

.container .scroll-view .part-box .grid-item-box .grid-item {
  position: relative;
  width: 28.8vw;
  min-width: 28.8vw;
  max-width: 28.8vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 2.67vw 2vw;
  background: #ffffff;
  border-radius: 1.6vw;
  border: 1px solid #fdebdb;
  text-align: center;
  margin: 0 1.33vw 1.33vw 0;
}
.container .scroll-view .part-box .grid-item-box .grid-item .delete-btn {
  position: absolute;
  width: 4.27vw;
  height: 4.27vw;
  top: 1.07vw;
  right: 1.07vw;
  z-index: 2;
}
.container .scroll-view .part-box .grid-item-box .grid-item .delete-btn img {
  width: 100%;
  height: 100%;
}
.container .scroll-view .part-box .grid-item-box .grid-item .logo-box {
  width: 26vw;
  height: 28vw;
  padding-top: 2vw;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.container .scroll-view .part-box .grid-item-box .grid-item .logo-box .logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.container .scroll-view .part-box .grid-item-box .grid-item .name {
  width: 100%;
  font-weight: bold;
  font-size: 3.2vw;
  color: #222222;
  line-height: 6.4vw;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 1.07vw;
}
.container .scroll-view .part-box .grid-item-box .grid-item .type,
.container .scroll-view .part-box .grid-item-box .grid-item .regNo,
.container .scroll-view .part-box .grid-item-box .grid-item .price {
  width: 100%;
  font-weight: 400;
  font-size: 3.2vw;
  color: #666666;
  line-height: 4.53vw;
  margin-top: 0.1vw;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.container .scroll-view .part-box .grid-item-box .grid-item .type {
  margin-top: 1vw;
}
.container .scroll-view .part-box .contact-info {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  font-size: 3.2vw;
  color: #222222;
  line-height: 4.27vw;
  margin-top: 4.27vw;
}

.container .scroll-view .part-box .contact-info .icon {
  width: 4.27vw;
  height: 4.27vw;
  margin-right: 1.6vw;
}

.container .scroll-view .part-box .contact-info {
  margin-right: 2.13vw;
}

.container .footer {
  width: 100%;
  height: 16vw;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3.73vw 0 5.33vw;
  font-size: 3.73vw;
  color: #333333;
}

.container .footer .icon {
  width: 5.33vw;
  height: 5.33vw;
  margin-right: 1.07vw;
}

.container .footer .preview {
  display: flex;
  align-items: center;
  line-height: 5.33vw;
}
.container .footer .line {
  width: 1px;
  height: 3.73vw;
  background: #e4e4e4;
  margin: 0 8.53vw;
}

.container .footer .copy {
  display: flex;
  align-items: center;
  line-height: 5.33vw;
}
</style>