<template>
  <div id="consRecEntry">
    <!-- 第一部分 -->
    <div class="section">
      <div class="section-title">咨询信息</div>
      <el-form :model="form" :rules="rules" label-width="120px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="咨询内容" prop="aaaaaa">
              <el-input v-model="form.consultationContent" maxlength="50" placeholder="请输入，50字以内"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="咨询公司" prop="bbbbbb">
              <el-input v-model="form.consultingCompany" maxlength="30" placeholder="请输入，30字以内"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="主体性质" prop="cccccc">
              <el-select v-model="form.companyNature" placeholder="请选择">
                <el-option label="知产同行" value="知产同行"></el-option>
                <el-option label="终端客户" value="终端客户"></el-option>
                <el-option label="企业服务" value="企业服务"></el-option>
                <el-option label="其他机构" value="其他机构"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="来源" prop="dddddd">
              <el-select v-model="form.source" placeholder="请选择">
                <el-option label="微信" value="微信"></el-option>
                <el-option label="电话" value="电话"></el-option>
                <el-option label="QQ" value="QQ"></el-option>
                <el-option label="线下" value="线下"></el-option>
                <el-option label="环球网" value="环球网"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="购买意愿" prop="eeeeee">
              <el-select v-model="form.purchaseIntention" placeholder="请选择">
                <el-option label="一般" value="一般"></el-option>
                <el-option label="强烈" value="强烈"></el-option>
                <el-option label="考虑中" value="考虑中"></el-option>
                <el-option label="无意向" value="无意向"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="咨询人">
              <el-input v-model="form.consultant" maxlength="15" placeholder="请输入，15字以内"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系方式">
              <el-input v-model="form.contact" maxlength="30" placeholder="请输入，30字以内"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="销售员" prop="ffffffff">
              王小二
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="咨询时间">
              <el-date-picker v-model="form.consultationTime" type="date" placeholder="选择日期"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>

    <!-- 第二部分 -->
    <div class="section">
      <div class="section-title">咨询商标</div>
      <div class="brandListTop">
        <span>
          <div class="warTip tips" v-show="false">
            <i class="el-icon-warning"></i>
            <span class="brand">09-数码宝贝、24-数码宝贝</span>
            <span class="tipTxt">等商标已有相同咨询公司及咨询人的咨询记录，无法再次添加，您可添加相应的跟进反馈</span>
          </div>
        </span>
        <el-popover :visible-arrow="false" effect="light" placement="bottom" v-model="tooltipVisible"
          v-loading="homeLoading">
          <div slot="reference" class="addBrand" @click="showTooltip"><i></i>添加商标</div>
          <div class="tooltip-content">
            <div class="tooltip-section">
              <el-input placeholder="请输入商标名称/申请号搜索" @input="getList" v-model="brandSearchInfo"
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
      <el-table :data="tableData" empty-text="暂无商标信息">
        <el-table-column align="center" prop="tmName" label="商标名称"></el-table-column>
        <el-table-column align="center" prop="intClsName" label="商标类别"></el-table-column>
        <el-table-column align="center" prop="regNo" label="申请号"></el-table-column>
        <el-table-column align="center" prop="sellPrice" label="定价(元)"></el-table-column>
        <el-table-column align="center" prop="offer" label="报价(元)">
          <template slot-scope="scope">
            <div class="tableInp">
              <el-input v-model="scope.row.offer" placeholder="请输入" @input="cleanNumberWithTwoDecimals(scope.row)">
              </el-input>
              <span class="unit">元</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="discount" label="折扣">
          <template slot-scope="scope">
            {{ discount(scope.row) }}
          </template>
        </el-table-column>
        <el-table-column align="center" prop="consultationStage" label="咨询阶段">
          <template slot-scope="scope">
            <el-select v-model="scope.row.consultationStage" placeholder="请选择">
              <el-option label="询价" value="1"></el-option>
              <el-option label="预留" value="2"></el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column align="center" prop="days" label="天数">
          <template slot-scope="scope">
            <div class="tableInp">
              <el-input v-model="scope.row.days" :disabled="scope.row.consultationStage == '1'" placeholder="请输入"
                @input="scope.row.days=scope.row.days.replace(/[^\d.]/g,'')"></el-input>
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

    <!-- 第三部分 -->
    <div class="section">
      <div class="section-title">跟进计划</div>
      <el-form :model="followUpForm" :rules="rules" label-width="100px">
        <el-form-item label="跟进日期" prop="gggggg">
          <el-date-picker class="followUpDate" v-model="followUpForm.followUpDate" type="date" placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="跟进内容">
          <el-input type="textarea" class="followUpContent" v-model="followUpForm.followUpContent" maxlength="200"
            placeholder="请输入，200字以内" show-word-limit></el-input>
        </el-form-item>
      </el-form>
    </div>
    <div class="section bottom">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" @click="save()" :disabled="isDisabled">保存</el-button>
    </div>
  </div>
</template>

<script>
  import {
    mapState
  } from 'vuex';
  import {
    getWarehousePageList
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  export default {
    name: '',
    components: {},
    data() {
      return {
        form: {
          consultationContent: '',
          consultingCompany: '',
          companyNature: '',
          source: '',
          purchaseIntention: '',
          consultant: '',
          contact: '',
          salesperson: '王小二',
          consultationTime: ''
        },
        tableData: [], // 表格数据
        followUpForm: {
          followUpDate: '',
          followUpContent: ''
        },
        tooltipVisible: false,
        selectedBrand: [],
        isDisabled: false,
        brandSearchInfo: '',
        constStage: '',
        input: '',
        selectBrandList: [],
        checkDisabledArr: [],
        rules: {
          aaaaaa: [{
            required: true,
            message: '请输入咨询内容',
            trigger: 'blur'
          }],
          bbbbbb: [{
            required: true,
            message: '请输入咨询公司',
            trigger: 'blur'
          }],
          cccccc: [{
            required: true,
            message: '请输入主体性质',
            trigger: 'blur'
          }],
          dddddd: [{
            required: true,
            message: '请输入来源',
            trigger: 'blur'
          }],
          eeeeee: [{
            required: true,
            message: '请输入购买意愿',
            trigger: 'blur'
          }],
          ffffffff: [{
            required: true,
            message: '请输入销售员',
            trigger: 'blur'
          }],
          gggggg: [{
            required: true,
            message: '请输入跟进日期',
            trigger: 'blur'
          }],
        },
        homeLoading: false,
      };
    },
    computed: {
      ...mapState('userInfo', {
        roleDepartmentId: state => state.roleDepartmentId,
      }),
      discount(row) {
        return (row) => {
          if (row.offer && row.sellPrice) {
            return ((row.offer / row.sellPrice) * 100).toFixed(2) + '折'
          } else {
            return '--'
          }
        }
      },
    },
    watch: {},
    created() {},
    methods: {
      cleanNumberWithTwoDecimals(scope) {
        let cleaned = scope.offer.replace(/[^\d.]/g, '');
        let parts = cleaned.split('.');
        if (parts.length > 1) {
          parts[1] = parts[1].slice(0, 2);
        }
        this.offer = parts.join('.');
      },
      delBrand(row) {
        this.tableData = this.tableData.filter(element => {
          return row.idStr !== element.idStr;
        });
      },
      windowClose() {},
      save() {},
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
        this.tableData = []
        this.selectedBrand.forEach(element => {
          this.selectBrandList.forEach(elem => {
            if (element == elem.idStr) {
              this.tableData.push(elem)
            }
          });
        });
        this.tooltipVisible = false;
      },
      getList() {
        var that = this;
        this.homeLoading = true
        let params = {
          hasBrandName: this.brandSearchInfo,
          sellStatus: ['在售', '预留', '已定'],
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
    }
  }
</script>

<style lang='scss' scoped>
  #consRecEntry {
    background: #f5f5f5;
    padding: 10px;
  }

  .section {
    background-color: #fff;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
    padding: 24px;
    margin-top: 10px;

    ::v-deep .el-table__cell {
      padding: 4px 0;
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
    margin-bottom: 8px;
  }

  ::v-deep .el-form-item__error {
    position: relative;
  }

  ::v-deep .el-form-item__label {
    font-weight: 400;
    font-size: 13px;
    color: #333333;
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
    position: fixed;
    bottom: 0;
    right: 0;
    text-align: right;
    width: 100%;

    ::v-deep .el-button--default {
      width: 160px;
      height: 32px;
      border-radius: 2px;
      border: 1px solid #CCCCCC;
      padding: 8px 20px;
    }

    ::v-deep .el-button--primary {
      width: 160px;
      height: 32px;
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