<template>
  <div id="consRecEntry">
    <div class="section">
      <div class="shadow"></div>
      <div class="section-title">咨询信息</div>
      <el-form :model="form" ref="form" :rules="rules" label-width="90px" label-position="left">
        <el-row>
          <el-col :span="24">
            <el-form-item label="咨询内容：" prop="consultContent">
              <el-input v-model="form.consultContent" maxlength="50" placeholder="请输入，50字以内"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="咨询公司：" prop="consultCompany">
              <el-select v-model="form.consultCompany" filterable remote reserve-keyword placeholder="请输入，30字以内"
                :remote-method="remoteMethod" :loading="labelLoading" maxlength="30" @change="consultCompanyChange">
                <el-option v-for="(item, index) in labelOptions" :key="index" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="主体性质：" prop="property">
              <el-select v-model="form.property" placeholder="请选择">
                <el-option v-for="(item, index) in propertyList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="来源：" prop="source">
              <el-select v-model="form.source" placeholder="请选择">
                <el-option v-for="(item, index) in sourceList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="购买意愿：" prop="buyIdea">
              <el-select v-model="form.buyIdea" placeholder="请选择">
                <el-option v-for="(item, index) in buyIdeaList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="咨询人：" prop="consultName">
              <el-input v-model="form.consultName" maxlength="15" placeholder="请输入，15字以内"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系方式：" prop="contactMethod">
              <el-input v-model="form.contactMethod" maxlength="30" placeholder="请输入，30字以内"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item class="addMargin" label="销售员：" prop="userNameStr">
              <span style="font-size: 13px;">{{ form.userNameStr }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item class="addMargin" label="咨询时间：" prop="consultTime">
              <el-date-picker v-model="form.consultTime" type="datetime" placeholder="选择日期"
                value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="section">
      <div class="section-title">咨询商标</div>
      <div class="brandListTop">
        <span>
          <div class="errTip tips" v-show="tipsFlag">
            <i class="el-icon-warning"></i>
            <span class="brand">{{tipsBrands}}</span>
            <span class="tipTxt">{{tipsInfo}}</span>
          </div>
        </span>
        <el-popover :visible-arrow="false" effect="light" placement="bottom" v-model="tooltipVisible"
          v-loading="homeLoading">
          <div slot="reference" class="addBrand" @click="showTooltip"><i></i>添加商标</div>
          <div class="tooltip-content">
            <div class="tooltip-section">
              <el-input placeholder="请输入商标名称/申请号搜索" @input="getList" v-model="brandSearchInfo" style="font-size: 12px;"
                suffix-icon="el-icon-search"></el-input>
            </div>
            <div class="tooltip-section">
              <el-checkbox v-for="(item,index) in selectBrandList" :key="index" v-model="selectedBrand"
                :label="item.idStr" :disabled="checkDisabledArr.indexOf(item.idStr)>-1">
                <div class="brandItem">
                  <span class="tmName">{{ item.tmName }}</span>
                  <span>
                    <span class="brandType">{{ item.intClsName}}</span>
                    <span>{{ item.regNo }}</span>
                  </span>
                </div>
              </el-checkbox>
            </div>
            <div style="position: absolute;bottom: 0;width: 100%;">
              <div class="tooltip-divider"></div>
              <div class="tooltip-buttons">
                <el-button @click="cancel">取消</el-button>
                <el-button type="primary" icon="el-icon-plus" @click="addBrand">添加</el-button>
              </div>
            </div>
          </div>
        </el-popover>
      </div>
      <el-table class="consultTrademarks" :data="tableData" empty-text="暂无商标信息" max-height="300">
        <el-table-column align="left" prop="tmName" label="商标名称"></el-table-column>
        <el-table-column align="center" prop="intClsName" label="商标类别"></el-table-column>
        <el-table-column align="center" prop="regNo" label="申请号"></el-table-column>
        <el-table-column align="center" prop="sellPrice" label="定价(元)">
          <template slot-scope="scope">
            {{ scope.row.sellPrice ? scope.row.sellPrice / 100 + ' 元' : '--' }}
          </template>
        </el-table-column>
        <el-table-column align="center" prop="offerPrice" label="报价(元)">
          <template slot-scope="scope">
            <div class="tableInp">
              <el-input v-model="scope.row.offerPrice" placeholder="请输入" @input="cleanNumberWithTwoDecimals(scope.row)">
              </el-input>
              <span class="unit">元</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="discount" label="折扣">
          <template slot-scope="scope">
            <div class="tableInp">
              <el-input v-model="scope.row.discount" placeholder="请输入" @input="handleOfferPriceByDiscount(scope.row)">
              </el-input>
              <span class="unit">折</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="consultationStage" label="咨询阶段">
          <template slot-scope="scope">
            <el-select v-model="scope.row.consultationStage" @change="(val) => {
              if (val == '1') {
                scope.row.consultDay = ''
              }else{
                scope.row.consultDay = '2'
              }
            }" class="consultationStage" clearableplaceholder="请选择">
              <el-option label="询价" value="1"></el-option>
              <el-option label="预留" value="2"></el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="consultDay" label="天数">
          <template slot-scope="scope">
            <div class="tableInp">
              <el-input v-model="scope.row.consultDay" :disabled="true"></el-input>
              <span class="unit">天</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column align="center" label="操作">
          <template slot-scope="scope">
            <el-button type="text" @click="delBrand(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="section">
      <div class="section-title">跟进计划</div>
      <el-form label-position="left" :model="form" ref="followForm" :rules="rules" label-width="100px">
        <el-form-item label="跟进日期：" prop="followTime">
          <el-date-picker class="followUpDate" v-model="form.followTime" value-format="yyyy-MM-dd" format="yyyy-MM-dd"
            :picker-options="pickerOptions" type="date" placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item class="addMargin" label="跟进内容：" prop="followContent">
          <el-input type="textarea" class="followUpContent" v-model="form.followContent" maxlength="200"
            placeholder="请输入，200字以内" show-word-limit></el-input>
        </el-form-item>
      </el-form>
    </div>
    <div class="section bottom">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" @click="save()" v-preventReClick="2000" :disabled="isDisabled">保存</el-button>
    </div>
  </div>
</template>

<script>
  import store from "@/store/index";
  import Vue from 'vue'
  import {
    mapState
  } from 'vuex';
  import {
    sysDict,
  } from '@/apis/common/common';
  import {
    getWarehousePageList,
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import {
    addConsult,
    getSaleCustomerPage
  } from '@/apis/trademarkSales/consultMag';
  export default {
    name: '',
    components: {},
    props: ['loginUserName'],
    data() {
      return {
        form: {
          consultContent: '询价',
          consultCompany: '',
          property: '1',
          source: '1',
          buyIdea: '1',
          consultName: '',
          contactMethod: '',
          userNameStr: this.loginUserName,
          consultTime: this.getCurrentTime(),
          followTime: '',
          followContent: '',
        },
        tableData: [], // 表格数据
        propertyList: [],
        sourceList: [],
        buyIdeaList: [],
        tooltipVisible: false,
        selectedBrand: [],
        isDisabled: false,
        labelOptions: [],
        labelLoading: false,
        tipsFlag: false,
        tipsBrands: '',
        tipsInfo: '',
        brandSearchInfo: '',
        constStage: '',
        input: '',
        selectBrandList: [],
        checkDisabledArr: [],
        contactMap: {},
        rules: {
          consultContent: [{
            required: true,
            message: '请输入咨询内容',
            trigger: 'blur'
          }],
          consultCompany: [{
            required: true,
            message: '请输入咨询公司',
            trigger: 'blur'
          }, {
            min: 0,
            max: 30,
            message: '标签长度不能超过30个字符',
            trigger: 'change'
          }],
          property: [{
            required: true,
            message: '请输入主体性质',
            trigger: 'blur'
          }],
          source: [{
            required: true,
            message: '请输入来源',
            trigger: 'blur'
          }],
          buyIdea: [{
            required: true,
            message: '请输入购买意愿',
            trigger: 'blur'
          }],
          consultName: [{
            required: true,
            message: '请输入咨询人',
            trigger: 'blur'
          }],
          contactMethod: [{
            required: true,
            message: '请输入联系方式',
            trigger: 'blur'
          }],
          followTime: [{
            required: true,
            message: '请输入跟进日期',
            trigger: 'blur'
          }],
        },
        homeLoading: false,
        pickerOptions: {
          disabledDate(time) {
            return time.getTime() < new Date().getTime() - 86400000;
          },
        }
      };
    },
    computed: {
      ...mapState('userInfo', {
        roleDepartmentId: state => state.roleDepartmentId,
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
      discount(row) {
        return (row) => {
          if (row.offerPrice && row.sellPrice/100) {
            return ((row.offerPrice / (row.sellPrice/100)) * 10).toFixed(2) + '折'
          } else {
            return '--'
          }
        }
      },
    },
    watch: {},
    created() {
      this.querySearchCondition()
    },
    methods: {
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
        return curYear + '-' + curMonth + '-' + curDate + ' ' + curHour + ':' + curMin + ':' + curSec;
      },
      querySearchCondition() {
        this.regYearOpts = [];
        this.applicantTypeOpts = [];
        this.brandStructOpts = [];
        let promiseArr = [
          sysDict({
            dictType: "CONSULT_PROPERTY"
          }), // 主体性质
          sysDict({
            dictType: "CONSULT_SOURCE"
          }), // 来源
          sysDict({
            dictType: "CONSULT_IDEA"
          }), // 购买意愿
        ];
        Promise.all(promiseArr).then((res) => {
          this.propertyList = res[0].data;
          this.sourceList = res[1].data;
          this.buyIdeaList = res[2].data;
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },
      cleanNumberWithTwoDecimals(row) {
        row.offerPrice = row.offerPrice.toString().match(/^\d{0,9}(\.\d{0,2})?/)[0];
        if (row.offerPrice && row.sellPrice/100) {
          this.$set(row, 'discount', ((row.offerPrice / (row.sellPrice/100)) * 10).toFixed(2))
        } else {
          this.$set(row, 'discount', '')
        }
      },
      handleOfferPriceByDiscount(row){
        row.discount = row.discount.toString().match(/^\d{0,9}(\.\d{0,2})?/)[0];
        // if(row.discount > 10){
        //   row.discount = 10.00;
        // }
        row.offerPrice = (row.sellPrice/100 * row.discount / 10).toFixed(2)
      },
      delBrand(row) {
        this.tableData = this.tableData.filter(element => {
          return row.idStr !== element.idStr;
        });
      },
      windowClose() {
        this.isDisabled = false
        this.$emit('closeDialog')
        this.$emit('updateSuccess')
      },
      save() {
        this.$refs['form'].validate(async (valid) => {
          if (valid) {
            this.$refs['followForm'].validate(async (valid) => {
              if (valid) {
                if (this.tableData.length == 0) {
                  this.$message.warning('请添加被咨询商标')
                  return
                } else {
                  this.addConsult()
                }
              } else {
                return false;
              }
            });
          } else {
            return false;
          }
        });
      },
      async showTooltip() {
        await this.getList()
        this.selectedBrand = []
        this.checkDisabledArr = []
        this.tableData.forEach(element => {
          this.selectedBrand.push(element.idStr)
          this.checkDisabledArr.push(element.idStr)
        });
      },
      cancel() {
        this.tooltipVisible = false;
      },
      addBrand() {
        this.selectedBrand.forEach(element => {
          this.selectBrandList.forEach(elem => {
            if (element == elem.idStr) {
              Vue.set(elem, 'consultationStage', '1');
              this.tableData.push(elem)
            }
          });
        });

        this.tableData = this.tableData.filter((obj, index, self) =>
          index === self.findIndex((t) => (
            t.tmName === obj.tmName && t.idStr === obj.idStr
          ))
        );
        this.tableData.forEach(item=>{
          this.$set(item,'discount',item.discount && item.discount!='--' ? item.discount : '')
        })
        this.tooltipVisible = false;
      },
      getList() {
        var that = this;
        this.homeLoading = true
        let params = {
          userIdStr: this.warehouseLoginInfoOffice.userId,
          regNoOrBrandName: this.brandSearchInfo,
          sellStatus: ['在售', '预留', '已定'],
          upOrDown: 1,
          departmentId: that.roleDepartmentId || this.$store.state.userInfo.roleDepartmentId,
          pageNo: 1,
          pageSize: 50
        }
        getWarehousePageList(params).then(res => {
          this.homeLoading = false
          if (res.code == '00000') {
            this.selectBrandList = res.data.records
          }
        })
      },
      consultCompanyChange() {
        // 先输入咨询人和联系方式，再输入咨询公司，不会被重置
        if (this.contactMap[this.form.consultCompany]) {
          this.form.consultName = this.form.consultName.trim().length>0 ? this.form.consultName : this.contactMap[this.form.consultCompany].contactName
          this.form.contactMethod = this.form.contactMethod.trim().length>0 ? this.form.contactMethod : this.contactMap[this.form.consultCompany].contactPhone
        } else {
          this.form.consultName = this.form.consultName.trim().length>0 ? this.form.consultName : ''
          this.form.contactMethod = this.form.contactMethod.trim().length>0 ? this.form.contactMethod : ''
        }
        this.$refs['form'].validateField('consultName');
        this.$refs['form'].validateField('contactMethod');
      },
      async remoteMethod(query) {
        if (query !== '') {
          this.bankNameLoading = true;
          await getSaleCustomerPage({
            pageNo: 1,
            pageSize: 50,
            type: '',
            name: query,
          }).then(res => {
            this.bankNameLoading = false;
            if (res.success) {
              this.bankNameLoading = false;
              res.data.records.forEach(element => {
                this.contactMap[element.name] = {
                  contactName: element.contactName,
                  contactPhone: element.contactPhone,
                }
              });
              this.labelOptions = res.data.records.map(item => {
                return {
                  label: item.name,
                  value: item.name
                }
              })
              let hasQuery = res.data.records.some(item => {
                return item.name === query
              })
              if (!hasQuery) {
                this.labelOptions.unshift({
                  label: query,
                  value: query
                })
              }
            }
          })
        } else {
          this.labelOptions = [];
        }
      },
      async addConsult() {
        let brandList = []
        for (let index = 0; index < this.tableData.length; index++) {
          if (!this.tableData[index].offerPrice) {
            this.$message.warning('报价不能为空')
            return
          }
        }
        this.tableData.forEach(element => {
          brandList.push({
            tmName: element.tmName,
            consultStage: Number(element.consultationStage),
            regNo: element.regNo,
            intCls: element.intCls,
            sellPrice: element.sellPrice,
            offerPrice: element.offerPrice * 100,
            discount: element.discount,
            consultDay: element.consultDay ? element.consultDay : '',
          });
        })
        let params = {
          ...this.form,
          property: Number(this.form.property),
          source: Number(this.form.source),
          buyIdea: Number(this.form.buyIdea),
          departmentId: this.$store.state.userInfo.roleDepartmentId,
          brandList: brandList
        }
        this.isDisabled = true
        await addConsult(params).then(res => {
          if (res.data.status == '1') {
            this.$message.success('添加成功')
            this.windowClose()
          } else if (res.data.status == '0') {
            this.isDisabled = false
            this.tipsFlag = true
            this.tipsBrands = (res.data.intCls?res.data.intCls+'-':'') + res.data.tmName
            this.tipsInfo = res.data.message
          }
        })
      },
    }
  }
</script>

<style lang='scss' scoped>
  #consRecEntry {
    background: #f5f5f5;
    padding: 10px;
    height: 700px;
    overflow-y: auto;
  }

  ::v-deep .consultTrademarks {
    border: 1px solid #E4E4E4;

    .el-table__header th {
      background-color: #f5f5f5 !important;
    }

    td {
      border-color: #e4e4e4 !important;
    }

    .el-input__inner {
      width: 100px;
      height: 28px;
    }

    .cell {
      font-size: 12px;
      color: #333;
    }

    .el-table__row {
      height: 50px;
      line-height: 50px;
    }
  }

  .shadow {
    width: 100%;
    height: 1px;
    display: inline-block;
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
    position: absolute;
    top: 54px;
    left: 0;
  }

  .section {
    background-color: #fff;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
    padding: 24px;
    margin-top: 10px;

    ::v-deep .el-table__cell {
      padding: 4px 0;
    }

    .el-col-12,
    .el-col-24 {
      box-sizing: border-box;
      padding: 0 50px 0 0;
    }
  }

  .tableInp {
    position: relative;

    ::v-deep .el-input__inner {
      padding-right: 30px;
    }

    .unit {
      position: absolute;
      right: 10px;
      top: 4px;
      line-height: 18px;
    }
  }

  .section-title {
    font-weight: bold;
    font-size: 14px;
    color: #3F3F3F;
    line-height: 19px;
    text-align: left;
    font-style: normal;
    padding-bottom: 16px;
  }

  .section:nth-of-type(1) {
    margin-top: 0;
  }

  .section:nth-of-type(2) {
    position: relative;
  }

  .section:nth-of-type(3) {
    margin-bottom: 80px;
  }

  .el-select {
    width: 100%;
  }

  .el-date-editor {
    width: 100%;
  }

  ::v-deep .el-form-item {
    margin-bottom: 16px;
  }

  ::v-deep .el-form-item__error {
    position: relative;
  }

  ::v-deep .el-form-item__label {
    font-weight: 400;
    font-size: 13px;
    color: #666;
  }

  ::v-deep .el-input__inner {
    height: 32px;
    background: #FFFFFF;
    border-radius: 2px;
    border: 1px solid #E5E5E5;
  }

  .followUpDate {
    width: 400px;
  }

  .followUpContent {
    ::v-deep .el-textarea__inner {
      height: 68px;
      font-family: MicrosoftYaHei !important;
    }
  }

  .bottom {
    position: absolute;
    bottom: 0;
    right: 0;
    text-align: right;
    width: 100%;
    box-sizing: border-box;

    ::v-deep .el-button--default {
      width: 100px;
      height: 32px;
      font-size: 14px;
      border-radius: 2px;
      border: 1px solid #CCCCCC;
      padding: 8px 20px;
    }

    ::v-deep .el-button--primary {
      width: 100px;
      height: 32px;
      font-size: 14px;
      border-radius: 2px;
      padding: 8px 20px;
    }

    ::v-deep .el-button--primary:hover {
      opacity: 0.8;
    }

  }

  .brandListTop {
    position: absolute;
    top: 18px;
    left: 100px;
    display: flex;
    justify-content: space-between;
    width: calc(100% - 126px);
    z-index: 1;

    .addBrand {
      display: inline-block;
      width: 78px;
      line-height: 30px;
      font-size: 12px;
      color: #FF7200;
      margin-left: 10px;
      cursor: pointer;

      i {
        display: inline-block;
        width: 14px;
        height: 14px;
        background: url(@/assets/images/tradeMarkSales/addBrand.png);
        background-size: 14px 14px;
        vertical-align: sub;
        margin-right: 4px;
      }
    }
  }

  .tips {
    display: inline-block;
    // height: 30px;
    border-radius: 2px;
    box-sizing: border-box;
    padding: 6px 20px;
  }

  .tipTxt {
    font-size: 12px;
    color: #3F3F3F;
  }

  .errTip {
    background: #FFEFED;

    i {
      color: #FF4422;
      vertical-align: middle;
      margin-right: 8px;
    }

    .brand {
      font-size: 12px;
      color: #FF4422;
      margin-right: 10px;
    }
  }

  .warTip {
    background: #FFF1E6;

    i {
      color: #FF9900;
      vertical-align: middle;
      margin-right: 8px;
    }

    .brand {
      font-size: 12px;
      color: #FF7200;
      margin-right: 10px;
    }
  }

  .tooltip-content {
    width: 336px;
    min-height: 300px;
    background: #FFFFFF;
    box-shadow: 0px 2px 6px 2px rgba(12, 27, 50, 0.1);
    border-radius: 2px;
    position: relative;

    .el-button {
      width: 80px;
      height: 28px;
      padding: 0;
    }

    ::v-deep .el-input__icon {
      line-height: 32px;
      color: #FF7200;
    }
  }

  .tooltip-section {
    box-sizing: border-box;
    width: 100%;
    padding: 16px;
    display: inline-block;
    font-family: MicrosoftYaHei;

    ::v-deep .el-input__inner {
      border: 1px solid #FF7200 !important;
    }
  }

  .tooltip-section:nth-of-type(2) {
    padding: 0 16px;
    max-height: 180px;
    overflow-y: auto;
    overflow-x: hidden;
    width: calc(100% - 10px);
    padding-right: 5px;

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
  }

  .tooltip-divider {
    border-top: 1px solid #E5E5E5;
    margin: 10px 0 0;
  }

  .tooltip-buttons {
    text-align: center;
    padding: 10px;
  }

  .brandItem {
    display: flex;
    justify-content: space-between;

    span {
      font-size: 12px;
      color: #222222;
      line-height: 14px;
    }

    .brandType {
      margin-right: 16px;
    }

    .tmName {
      width: 100px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  ::v-deep .el-checkbox {
    width: 100%;
    line-height: 32px;

    .el-checkbox__label {
      width: calc(100% - 24px);
    }
  }

  ::v-deep .el-checkbox:hover {
    background: #F7F8F9;
  }

  ::v-deep .consultationStage .el-input__icon {
    line-height: 32px;
  }

  ::v-deep .addMargin .el-form-item__label {
    padding-left: 10px;
  }
</style>
<style lang='scss'>
  body {
    overflow-x: hidden !important;
  }

  .is-disabled .el-checkbox__inner {
    background: #ccc !important;
    color: #fff !important;
    border-color: #ccc !important;
  }

  .is-disabled .el-checkbox__inner::after {
    border-color: #fff !important;
  }

  ::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #E5E5E5;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>