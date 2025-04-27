<template>
  <div id="trademarkTag">
    <el-form ref="form" :model="tagObj" label-width="100px">
      <el-form-item label="商标名称：" prop="type" :rules="[
            { required: true, message: '商标名称不能为空', trigger: 'blur' },
          ]">
        <el-radio-group v-model="tagObj.mingcheng">
          <el-radio border size="mini" v-for="(item,index) in mingchengArr" :key="index" :label="item"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="商标类别：" prop="type" :rules="[
            { required: true, message: '商标类别不能为空', trigger: 'blur' },
          ]">
        <el-radio-group v-model="tagObj.leibie">
          <el-radio border size="mini" v-for="(item,index) in leibieArr" :key="index" :label="item"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="产品标签：" prop="type">
        <span v-for="(item,index) in chanpinArr" :key="index">
          {{ item }}
        </span>
      </el-form-item>
      <el-form-item label="业务标签：" prop="type">
        <span v-for="(item,index) in yewuArr" :key="index">
          {{ item }}
        </span>
      </el-form-item>
      <el-form-item label="客户标签：" prop="type">
        <span v-for="(item,index) in kehuArr" :key="index">
          {{ item }}
        </span>
      </el-form-item>
      <el-form-item label="新增标签：" prop="type">
        <el-popover width="200" v-model="tooltipVisible" v-loading="homeLoading" @hide="tooltipVisibleHide">
          <span class="followUpPersonInp">
            <el-input placeholder="输部门/人名快速检索..." class="followUpPersonC" @input="getList" v-model="brandSearchInfo"
              style="font-size: 12px;" suffix-icon="el-icon-search"></el-input>
          </span>
          <div class="diyMulPopoverWrapper">
            <div v-if="salesmanList.length > 0 && diyMulConKey" class="diyMulCon">
              <div v-for="(mul) in salesmanList" :key="mul.dictValue" class="mulDictLabel"
                :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                {{mul.dictLabel}}</div>
            </div>
            <div v-else class="diyMulCon">
              <div class="nd">暂无数据</div>
            </div>
            <div class="footer">
              <span class="resetBtn" @click="hideDiyFilterPop()">重置</span>
              <span class="confirmBtn" @click="confirmDiyMulPop()">确认</span>
            </div>
          </div>
          <el-input slot="reference" clearable @clear="hideDiyFilterPop" v-model="followUpPerson"
            @input="followUpPersonChage" class="name followUpPerson" size="small" placeholder="标签"></el-input>
        </el-popover>
      </el-form-item>
    </el-form>
    <div class="submit" @click="submit()">添加</div>
    <div class="tip">
      <p>注：</p>
      <p>1.添加新增标签后将自动更新对应标签</p>
      <p>2.策划负责产品标签，业务负责更新业务标签，运营负责更新客户标签</p>
    </div>
  </div>
</template>

<script>
  import {
    getSaleCustomerPageList,
    addSaleCustomerLevel,
    getSaleCustomerLevel,
    getDataPermissionUserList
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    name: '',
    props: {
      trademarkTagObj: {
        type: Object,
        default () {
          return {}
        }
      },
      pageType: {
        type: String,
        default: 'consultMag'
        // orderMag 订单管理
        // consultMag 咨询管理
      }
    },
    components: {},
    data() {
      return {
        tagObj: {
          mingcheng: '商标名称1',
          leibie: '商标类别1',
          xinzengbiaoqian: '新增标签1',
        },
        mingchengArr: ['商标名称1', '商标名称2', '商标名称3'],
        leibieArr: ['商标类别1', '商标类别2', '商标类别3'],
        chanpinArr: ['产品标签1', '产品标签2', '产品标签3'],
        yewuArr: ['业务标签1', '业务标签2', '业务标签3'],
        kehuArr: ['客户标签1', '客户标签2', '客户标签3'],
        xinzengbiaoqianArr: ['新增标签1', '新增标签2', '新增标签3'],
        tooltipVisible: false,
        homeLoading: false,
        brandSearchInfo: '',
        salesmanList: [],
        followUpPerson: '',
        diyMulConKey: 1,
        toggleActiveCheckArr: [],
      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
    watch: {
      trademarkTagObj(val) {
        this.dataInit()
      },
      pageType(val) {
        this.dataInit()
      },
    },
    created() {},
    mounted() {
      this.dataInit()
    },

    methods: {
      dataInit() {
        if (this.pageType === 'orderMag') {
          this.mingchengArr = []
          this.leibieArr = []
          this.trademarkTagObj.showNameList.forEach(element => {
            this.mingchengArr.push(element.name)
            element.intCls.split('/').forEach(elem => {
              this.leibieArr.push(elem)
            });
          });
        } else if (this.pageType === 'consultMag') {
          this.mingchengArr = [this.trademarkTagObj.tmName]
          this.leibieArr = [this.trademarkTagObj.intCls]
        }
        this.tagObj = {
          mingcheng: this.mingchengArr[0],
          leibie: this.leibieArr[0],
          xinzengbiaoqian:  this.xinzengbiaoqianArr[0],
        }
        this.getsalesmanListPro()
        this.leibieArr = [...new Set(this.leibieArr)]
      },
      submit() {
        console.log('submit', this.tagObj);
      },
      tooltipVisibleHide() {
        this.salesmanList = this.salesmanListPro
        this.brandSearchInfo = ''
      },
      getsalesmanListPro() {
        console.log(this.leibieArr[0]);
        this.salesmanListPro = [];
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'brand_sell'
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.departmentName + '-' + item.name;
            if (item.userIdStr == this.warehouseLoginInfoOffice.userId) {
              item.dictLabel = item.departmentName + '-' + item.name + '(当前业务员)'
            }
          })
          this.salesmanListPro = arr;
          this.salesmanList = arr;
        })
      },
      getList() {
        this.salesmanList = this.brandSearchInfo ? this.salesmanListPro.filter(item => item.dictLabel.includes(this
          .brandSearchInfo)) : this.salesmanListPro
      },
      toggleActive(item, type) {
        if (this.toggleActiveCheckArr.length == 0) {
          this.toggleActiveCheckArr.push(item)
        } else {
          if (this.toggleActiveCheckArr.includes(item)) {
            this.toggleActiveCheckArr = this.toggleActiveCheckArr.filter(elem => elem.dictValue != item
              .dictValue)
          } else {
            this.toggleActiveCheckArr.push(item)
          }
        }
        this.toggleActiveCheckText = this.toggleActiveCheckArr.map(elem => elem.dictLabel).join(',')
        this.$set(item, 'active', !item.active);
        this.diyMulConKey++
      },
      hideDiyFilterPop() {
        this.toggleActiveCheckText = ''
        this.toggleActiveCheckArr = []
        this.followUpPerson = ''
        this.salesmanList.forEach(element => {
          element.active = false
        });
        this.handlePaginationChange()
      },
      confirmDiyMulPop() {
        this.followUpPerson = this.toggleActiveCheckText
        this.tooltipVisible = false
        this.handlePaginationChange()
      },
      followUpPersonChage() {
        this.followUpPerson = this.toggleActiveCheckText
      },
    },
  }
</script>

<style lang='scss' scoped>
  #trademarkTag {}
</style>
<style lang='scss'>
  .followUpPersonInp {
    display: inline-block;
    width: 100%;
    box-sizing: border-box;
    padding: 10px;

    ::v-deep .el-input__inner {
      height: 30px;
    }

    ::v-deep .el-input__icon {
      line-height: 30px;
    }
  }

  .diyMulPopoverWrapper {
    width: 24 0px;

    .diyMulCon {
      padding: 0 0 10px 0;
      height: 240px;
      overflow: auto;

      &::-webkit-scrollbar {
        width: 5px;
        height: 5px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 5px;
      }

      &::-webkit-scrollbar-track {
        background-color: #fefefe;
      }

      .nd {
        font-size: 12px;
        color: #DDDDDD;
        text-align: center;
      }

      .mulDictLabel {
        height: 36px;
        line-height: 36px;
        padding: 0 30px 0 20px;
        box-sizing: border-box;
        background: #ffffff;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #222222;
        cursor: pointer;
        // &:hover{
        //   background: #F6F6F6;
        // }
      }

      .mul_active {
        color: #FF7200;
        background-image: url('@/assets/images/trademarkWarehouse/icon-duihao.png');
        /* 替换为自定义图标的路径 */
        background-size: 20px;
        background-repeat: no-repeat;
        background-position: 170px;
      }
    }

    .footer {
      border-top: 1px solid #E5E5E5;
      padding: 10px 15px;
      display: flex;
      justify-content: center;

      .resetBtn {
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

      .confirmBtn {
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
  }

  .followUpPerson {
    position: relative;
    top: -2px;

    &,
    .el-input__inner {
      width: 130px;
      height: 24px;
      border: none !important;
    }

    .el-input__icon {
      position: relative;
      top: -2px;
    }
  }

  .name {
    height: 29px;
    width: 362px;

    .el-input__inner {
      box-sizing: border-box;
      padding: 5px;
      border: 1px solid #ccc;
      width: 355px;
      height: 29px;
      font-size: 12px;
      margin-right: 10px;
      padding-right: 30px;
    }

    .search {
      width: 30px;
      text-align: center;
      height: 28px;
      line-height: 28px;
      cursor: pointer;
      position: absolute;
      right: 5px;
      top: 0;
      cursor: pointer;
      background: url(@/assets/images/trademarkWarehouse/icon-search-active.png) no-repeat center;
      background-size: 16px;
    }
  }
</style>