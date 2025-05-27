<template>
  <div id="trademarkTag" v-loading="loading">
    <el-form ref="form" :model="tagObj" label-width="100px">
      <el-form-item label="商标名称：" prop="type" :rules="[
            { required: true, message: '商标名称不能为空', trigger: 'blur' },
          ]">
        <el-radio-group v-model="tagObj.tmName" @change="tmNameChange()">
          <el-radio border size="mini" v-for="(item,index) in mingchengArr" :key="index" :label="item"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="商标类别：" prop="type" :rules="[
            { required: true, message: '商标类别不能为空', trigger: 'blur' },
          ]">
        <el-radio-group v-model="tagObj.intCls" @change="intClsChange()">
          <el-radio border size="mini" v-for="(item,index) in intCls" :key="index" :label="item"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="产品标签：" prop="type">
        <span v-if="productLabelNames.length>0">
          <span class="tags" v-for="(item,index) in productLabelNames" :key="index">
            {{ item }}
          </span>
        </span>
        <span v-else style="font-size: 12px;color: #666666;">
          --
        </span>
      </el-form-item>
      <el-form-item label="业务标签：" prop="type">
        <span v-if="businessLabelNames.length>0">
          <span class="tags" v-for="(item,index) in businessLabelNames" :key="index">
            {{ item }}
          </span>
        </span>
        <span v-else style="font-size: 12px;color: #666666;">
          --
        </span>
      </el-form-item>
      <el-form-item label="客户标签：" prop="type">
        <span v-if="customerLabelNames.length>0">
          <span class="tags" v-for="(item,index) in customerLabelNames" :key="index">
            {{ item }}
          </span>
        </span>
        <span v-else style="font-size: 12px;color: #666666;">
          --
        </span>
      </el-form-item>
      <el-form-item label="新增标签：" prop="type">
        <el-popover class="diyMulPopover" width="200" v-model="tooltipVisible" v-loading="homeLoading" @hide="tooltipVisibleHide">
          <span class="followUpPersonInp">
            <el-input placeholder="输入关键字检索..." class="followUpPersonC" @input="getList" v-model="brandSearchInfo"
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
          <el-input slot="reference" :clearable="false" @clear="hideDiyFilterPop" v-model="followUpPerson"
            @input="followUpPersonChage" class="tagName followUpPerson" size="small" placeholder="标签"></el-input>
        </el-popover>
        <div class="submit" @click="submit()">添加</div>
      </el-form-item>
    </el-form>
    <div class="tip">
      <img src="@/assets/images/common/warning04.png" alt="" />
      <span>
        <p>1.添加新增标签后将自动更新对应标签</p>
        <p>2.策划负责产品标签，业务负责更新业务标签，运营负责更新客户标签</p>
      </span>
    </div>
  </div>
</template>

<script>
  import {
    getBaseLabelList
  } from '@/apis/basicSetting/basicSetting';
  import {
    getBrandLabel,
    saveBrandLabel,
  } from '@/apis/common/common';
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
          tmName: '',
          intCls: '',
        },
        mingchengArr: [],
        intCls: [],
        labelObj: {},
        productLabelNames: [],
        businessLabelNames: [],
        customerLabelNames: [],
        tooltipVisible: false,
        homeLoading: false,
        brandSearchInfo: '',
        salesmanList: [],
        followUpPerson: '',
        diyMulConKey: 1,
        toggleActiveCheckArr: [],
        loading: false,
        toggleActiveCheckText: '',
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
        // this.dataInit()
      },
      pageType(val) {
        //consultMag
        //orderMag
        // this.dataInit()
      },
      tagObj: {
        handler(newVal) {
          if (newVal.tmName.length > 0 && newVal.intCls.length > 0) {
            // this.getBrandLabel()
          }
        },
        deep: true,
        immediate: true,
      },
    },
    created() {},
    mounted() {},

    methods: {
      dataInit() {
        if (this.pageType === 'orderMag') {
          this.mingchengArr = []
          this.intCls = []
          this.trademarkTagObj.showNameList.forEach(element => {
            this.mingchengArr.push(element.name)
            element.intCls.split('/').forEach(elem => {
              this.intCls.push(elem)
              this.intCls.push(elem)
            });
          });
        } else if (this.pageType === 'consultMag') {
          this.mingchengArr = [this.trademarkTagObj.tmName]
          this.intCls = [this.trademarkTagObj.intCls]
        }
        this.tagObj = {
          tmName: this.mingchengArr[0],
          intCls: this.intCls[0],
        }
        this.getsalesmanListPro()
        this.intCls = [...new Set(this.intCls)]
      },
      submit() {
        if (this.toggleActiveCheckArr.length == 0) {
          this.$message.error('请选择标签')
          return
        }
        let params = {
          tmName: this.tagObj.tmName,
          intCls: this.tagObj.intCls,
          businessLabelIds: "",
          customerLabelIds: "",
        }
        let tagIds = ''
        this.salesmanList.forEach(element => {
          if (element.active) {
            tagIds += element.dictValue + ','
          }
        });
        if (this.pageType === 'orderMag') {
          params.customerLabelIds = tagIds || ''
          params.customerLabelIds = [...new Set(tagIds.split(','))].join(',')
          params.businessLabelIds = this.labelObj.businessLabelIds || ''
        } else if (this.pageType === 'consultMag') {
          params.businessLabelIds = [...new Set(tagIds.split(','))].join(',')
          params.customerLabelIds = this.labelObj.customerLabelIds || ''
        }
        this.saveBrandLabel(params)
        this.resetPage()
      },
      resetPage() {
        this.toggleActiveCheckArr = []
        this.followUpPerson = ''
        this.salesmanList = []
        this.toggleActiveCheckText = ''
        this.tooltipVisible = false
        // this.$emit('refreshConsultList')
        this.dataInit()
      },
      async saveBrandLabel(params) {
        await saveBrandLabel(params).then(res => {
          if (res.code == '00000') {
            this.$message.success('保存成功');
          }
        })
      },
      tooltipVisibleHide() {
        this.salesmanList = this.salesmanListPro
        this.brandSearchInfo = ''
      },
      tmNameChange(){
        this.getBrandLabel() // 已有标签
      },
      intClsChange() {
        this.getBrandLabel() // 已有标签
        this.getsalesmanListPro() // 获取下拉标签
      },
      async getsalesmanListPro(name) {
        let params = {
          pageNo: 1,
          pageSize: 1000
        };
        this.salesmanListPro = [];
        if (name) {
          params['name'] = name;
        }
        params['brandCategoryNum'] = this.tagObj.intCls;
        await getBaseLabelList(params).then(res => {
          let arr = res.data && res.data.records ? res.data.records : [];
          arr.forEach(item => {
            item.dictValue = item.idStr;
            item.dictLabel = item.name;
          })
          arr.forEach(item => {
            this.toggleActiveCheckArr.forEach(element => {
              if (element.dictValue == item.dictValue) {
                item.active = true;
              }
            });
          })
          this.salesmanListPro = arr;
          this.salesmanList = arr;
        })
        await this.getBrandLabel()
      },
      getList() {
        this.getsalesmanListPro(this.brandSearchInfo)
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
      },
      confirmDiyMulPop() {
        this.followUpPerson = this.toggleActiveCheckText
        this.tooltipVisible = false
      },
      followUpPersonChage() {
        this.followUpPerson = this.toggleActiveCheckText
      },
      async getBrandLabel() {
        let params = {
          tmName: this.tagObj.tmName,
          intCls: this.tagObj.intCls
        }
        this.loading = true;
        await getBrandLabel(params).then(res => {
          this.loading = false;
          if (res.code == '00000') {
            let checkArr = []
            this.labelObj = res.data;
            this.productLabelNames = res.data.productLabelNames ? res.data.productLabelNames.split(',') : []
            this.businessLabelNames = res.data.businessLabelNames ? res.data.businessLabelNames.split(',') : []
            this.customerLabelNames = res.data.customerLabelNames ? res.data.customerLabelNames.split(',') : []
            if (this.pageType === 'orderMag') {
              this.followUpPerson = res.data.customerLabelNames
              this.toggleActiveCheckText = res.data.customerLabelNames
              checkArr = res.data.customerLabelIds ? res.data.customerLabelIds.split(',') : []
            } else if (this.pageType === 'consultMag') {
              this.followUpPerson = res.data.businessLabelNames
              this.toggleActiveCheckText = res.data.businessLabelNames
              checkArr = res.data.businessLabelIds ? res.data.businessLabelIds.split(',') : []
            }
            this.salesmanList.forEach(element => {
              if (checkArr.includes(element.dictValue)) {
                element.active = true;
              }
            });
            this.toggleActiveCheckArr = []
            this.salesmanList.forEach(element => {
              if (element.active) {
                this.toggleActiveCheckArr.push(element)
              }
            });
            if (this.toggleActiveCheckArr.length == 0) {
              this.followUpPerson = this.salesmanList[0].dictLabel
              this.$set(this.salesmanList[0], 'active', true);
              this.toggleActiveCheckArr.push(this.salesmanList[0])
            }
          }
        })
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #trademarkTag {
    max-height: 600px;
    overflow-y: auto;

    ::v-deep .el-radio-group {
      .el-radio {
        padding: 0;
        text-align: center;
        min-width: 80px;
        height: 32px;
        line-height: 28px;
        border-radius: 2px;
        background: #F6F6F6;
        border: none;
        border: 1px solid #F6F6F6;
        margin: 5px 8px 5px 0;
        box-sizing: border-box;
        padding: 0 10px;

        .el-radio__input {
          display: none;
        }

        .el-radio__label {
          padding: 0;
          font-size: 12px;
          color: #333333;
        }

        &:hover {
          border: 1px solid #FF7200;

          .el-radio__label {
            color: #FF7200;
          }
        }

      }

      .is-checked {
        background: rgba(255, 114, 0, 0.1);
        border: 1px solid #FF7200;

        .el-radio__label {
          color: #FF7200;
        }
      }
    }

    ::v-deep .el-form {
      .el-form-item {
        margin-bottom: 1px;

        .el-form-item__label {
          font-size: 12px;
          color: #666666;
          height: 32px;
          line-height: 32px;
          margin-top: 4px;
        }
      }
    }

    .tags {
      display: inline-block;
      min-width: 80px;
      height: 32px;
      line-height: 32px;
      background: #F3F3F3;
      border-radius: 2px;
      border: 1px solid #E4E4E4;
      cursor: no-drop;
      text-align: center;
      margin-right: 8px;
      font-size: 12px;
      color: #666666;
      box-sizing: border-box;
      padding: 0 10px;
    }

    .tip {
      width: 100%;
      background: #F8F8F8;
      border-radius: 2px;
      box-sizing: border-box;
      padding: 10px;
      display: flex;

      img {
        display: inline-block;
        width: 14px;
        height: 14px;
        margin-right: 4px;
        margin-top: 2px;
      }

      p {
        font-size: 12px;
        color: #999999;
        line-height: 18px;
      }
    }

    ::v-deep .el-form-item__content {
      line-height: 40px;
    }
  }

  .submit {
    width: 72px;
    height: 32px;
    line-height: 32px;
    background: #FF7200;
    border: 1px #FF7200 solid;
    border-radius: 2px;
    font-size: 14px;
    color: #FFFFFF;
    text-align: center;
    position: absolute;
    left: 235px;
    top: 2px;
  }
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
    width: 225px;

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
        padding: 0 50px 0 20px;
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
        background-size: 12px;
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
    top: 2px;
    border: 1px solid #E4E4E4;
    height: 24px;
    width: 130px;

    .el-input__inner {
      width: 130px;
      height: 24px;
      border: none !important;
      top: -4px;
      position: relative;
    }

    .el-input__icon {
      position: relative;
      top: -2px;
    }
  }

  .tagName {
    height: 29px;
    width: 225px;

    .el-input__inner {
      box-sizing: border-box;
      padding: 5px;
      border: 1px solid #ccc;
      width: 225px;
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