<template>
  <div id="niceAllType">
    <el-popover
      ref="diyPopoverIntClsName"
      placement="bottom-start"
      width="200"
      :visible.sync="showNiceAllTypeVisible"
      @show="showDiyFilterPop"
      @hide="hideDiyFilterPop">
      <div class="form-info">
        <ul class="nice-classify">
          <li v-for="(item, index) in intClsListCy" :key="item.id"
             @click.stop="clickActive(item, index)">
            <el-tooltip trigger="hover" :visible-arrow="true" placement="top-start" effect="light" popper-class="risk-popper-pop-my">
              <template #content>
                <div v-for="(it, i) in item.children" :key="it" @click.stop="clickActiveType(it, i, item)"
                  class="nice-classify-small-type" :class="{ 'active': checkedSmallType.includes(it) }">{{ it }}</div>
              </template>
              <span :class="{ 'active': item.active, 'haveData': item.have > 0 }">{{ item.fullName }}</span>
            </el-tooltip>
          </li>
        </ul>
        <div class="footer">
          <span class="resetBtn" @click="resetChecked()">重置</span>
          <span class="confirmBtn" @click="confirmDiySellPricePop()">确认</span>
        </div>
      </div>
      <span slot="reference" class="colHeadPpText" :class="place == 'top' ? 'topHeadPpText' : ''" @click="showDiyFilterPop()">
        商标类别
        <img :src="showNiceAllTypeVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px" alt="" />
      </span>
    </el-popover>
    
  </div>
</template>

<script>
import {
    intClsList,
    groupsData
  } from './constant'
  export default {
    props: {
      checkedType: {
        type: Array,
        default: () => {
          return [];
        }
      },
      place: {
        type: String,
        default: ''
      }
    },
    name: '',
    components: {},
    data() {
      return {
        showNiceAllTypeVisible: false,
        checkedSmallType: [],
        intClsListCy: [],
      };
    },
    computed: {},
    watch: {
      checkedType: {
        handler(newVal){
          if(newVal.length > this.checkedSmallType.length){
            this.initData();
          }
          this.checkedSmallType = newVal;
          this.$nextTick(()=>{
            if(newVal && newVal.length > 0){
              this.intClsListCy.forEach(cls=>{
                cls.have = 0;
                newVal.forEach(it=>{
                  if(it.length > 2 && Number(it.substring(0,2)) == cls.id ){
                    cls.have ++
                  }
                })
                if(newVal.includes(cls.id+'')){
                  this.$set(cls,'active',true)
                } else {
                  this.$set(cls,'active',false)
                }
              })
            } else {
              this.intClsListCy.forEach(cls=>{
                this.$set(cls,'active',false)
                this.$set(cls,'have',0)
              })
            }
          })
        },
        deep: true,
        immediate: true
      },
    },
    created() {},
    mounted() {
      this.initData();
    },

    methods: {
      initData(){
        intClsList.forEach(item => {
          item.active = false;
          item.have = 0;
          // item.have = item.have > 0 ? item.have-1 : 0;
          const id = item.id < 10 ? '0'+item.id.toString() : item.id.toString();
          if (groupsData.hasOwnProperty(id)) {
            item.children = Object.entries(groupsData[id]).map(([key, value]) => {
              return key;
            });
          }
        });
        this.intClsListCy = intClsList
      },
      showDiyFilterPop(){
        this.showNiceAllTypeVisible = true;
      },
      arraysAreEqual(arr1, arr2) {
        return JSON.stringify(arr1) === JSON.stringify(arr2);
      },
      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let arr = []
          this.checkedSmallType.map((it) => {
            if (!item.children.includes(it)) arr.push(it)
          })
          this.checkedSmallType = [...arr]
          let index = this.checkedSmallType.indexOf(String(item.id));
          if (index !== -1) {
            this.checkedSmallType.splice(index, 1);
          }
          item.have = 0
        } else {
          item.active = true
          item.have = item.children.length
          // this.checkedSmallType = [...this.checkedSmallType, ...item.children]
          
          let arr = []
          this.checkedSmallType.map((it) => {
            if (!item.children.includes(it)) arr.push(it)
          })
          this.checkedSmallType = [...arr]
          this.checkedSmallType.push(String(item.id))
        }
        const setData = new Set(this.checkedSmallType);
        this.checkedSmallType = [...setData];
      },
      // 小类
      clickActiveType(it, index, item) {
        var that= this;
        const idx = that.checkedSmallType.indexOf(it)
        if (idx != -1) {
          that.checkedSmallType.splice(idx, 1)
          that.$set(item, 'have', item.have - 1);
          item.active = false
          return
        } else {
          that.checkedSmallType.push(it)
          that.$set(item, 'have', item.have + 1);
          if (item.have == item.children.length) {
            item.active = true
          }
        }
        that.$forceUpdate();
      },
      hideDiyFilterPop(){
        this.showNiceAllTypeVisible = false;
        this.$refs['diyPopoverIntClsName'].doClose();
      },
      resetChecked(){
        this.checkedSmallType = [];
        this.intClsListCy.forEach(cls=>{
          this.$set(cls,'active',false);
          this.$set(cls,'have',0);
        })
      },
      confirmDiySellPricePop(){
        this.$emit('changeTypes',this.checkedSmallType)
        this.hideDiyFilterPop();
      },
    },
  }
</script>

<style lang='scss' scoped>
  .nice-classify {
    font-family: MicrosoftYaHei !important;
    padding: 10px;
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 15px;
    margin-top: 15px;
    width: 930px;
    li {
      float: left;
      cursor: pointer;

      span {
        width: 96px;
        height: 32px;
        line-height: 32px;
        border: 1px solid #E4E4E4;
        margin-left: -2px;
        margin-top: -2px;
        display: block;
        text-align: center;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        margin-right: 4px;
        margin-bottom: 4px;
        border-radius: 4px;
        &:hover {
          border: 1px solid #FF7200;
        }
        &:nth-child(-n+9){
          margin-top: 0;
        }
        &:nth-child(9n+1){
          margin-left: 0;
        }
      }
    }

    .active {
      position: relative;
      background: #ffe4ce !important;
      border-radius: 4px;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #FF7200;
      border: 1px solid #FF7200 !important;
    }

    .haveData {
      border-color: #e4e4e4;
      color: #ff7200;
      background: #ffffff;
    }
  }
  .footer{
    margin-top: 15px;
    display: flex;
    justify-content: flex-end;
    padding: 10px 15px;
    border-top: 1px solid #E5E5E5;
    .resetBtn{
      display: inline-block;
      width: 60px;
      text-align: center;
      height: 28px;
      line-height: 28px;
      border: 1px solid #e6e6e6;
      color: #333;
      background: #fff;
      cursor: pointer;
      margin-right: 20px;
    }
    .confirmBtn{
      display: inline-block;
      width: 60px;
      text-align: center;
      height: 28px;
      line-height: 28px;
      border: 1px solid #ff7200;
      color: #fff;
      background: #ff7200;
      cursor: pointer;
    }
  }
</style>
<style lang="scss">
  .topHeadPpText{
    margin-right: 6px;
    margin-bottom: 6px;
    font-size: 12px;
    height: 28px;
    line-height: 28px;
    border: 1px solid #e6e6e6;
    border-radius: 2px;
    display: inline-block;
    padding: 0 15px;
    background: #fff;
    cursor: pointer;
  }
  .risk-popper-pop-my {
    width: 305px !important;
    padding: 10px;
    background: #FFFFFF;
    box-shadow: 0px 0px 6px 2px rgba(12, 27, 50, 0.1);
    transform: translateY(12px);

    .nice-classify-small-type {
      display: inline-block;
      width: 48px;
      background: #FFF3F2;
      border-radius: 12px;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #666;
      text-align: center;
      margin: 0 4px 8px;
      cursor: pointer;
    }

    .active {
      background: #ff7200;
      color: #fff;
    }
  }
  .el-tooltip__popper .popper__arrow{
    border-width: 0 !important;
  }
</style>