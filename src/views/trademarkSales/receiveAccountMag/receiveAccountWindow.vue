<template>
  <div id="receiveAccountWindow">
    <div class="container">
      <div class="section">
        <div class="section-title" style="float: left;line-height: 34px;padding-right: 35px;padding-bottom: 0;">账号性质
        </div>
        <el-radio-group class="groupBox" style="float: left;" v-model="accountType" @change="onChangeAccountType"
          :disabled="radioDisabled">
          <el-radio-button label="1">企业账号</el-radio-button>
          <el-radio-button label="2">个人账号</el-radio-button>
        </el-radio-group>
      </div>
      <div class="section" v-if="accountType == '1'">
        <div class="section-title">企业信息</div>
        <el-form :model="enterpriseForm" ref="enterpriseInfo" :rules="rules" label-width="100px" label-position="left">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="企业名称：" prop="name">
                <el-input v-model="enterpriseForm.name" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="企业地址：" prop="address">
                <el-input v-model="enterpriseForm.address" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="idNumber" label="统一社会信用代码：" prop="idNumber">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的统一社会信用代码" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人：" prop="contactName">
                <el-input v-model="enterpriseForm.contactName" placeholder="请输入，15字以内" maxlength="15"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="addMargin" label="联系人邮箱：" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人电话：" prop="contactPhone">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="section" v-if="accountType == '2'">
        <div class="section-title">个人信息</div>
        <el-form :model="enterpriseForm" ref="enterpriseInfo" :rules="rules" label-width="100px" label-position="left">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="姓名：" prop="name">
                <el-input v-model="enterpriseForm.name" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="地址：" prop="address">
                <el-input v-model="enterpriseForm.address" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="身份证号：" prop="idNumber">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人电话：" prop="contactPhone">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="addMargin" label="邮箱：" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="section">
        <div class="section-title">账号信息</div>
        <el-form ref="accountInfo" :model="enterpriseForm" :rules="rules" label-width="100px" label-position="left">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="开户银行：" :key="1" prop="bankName">
                <el-input v-model="enterpriseForm.bankName" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="银行户号：" :key="2" prop="bankAccountNo">
                <el-input v-model="enterpriseForm.bankAccountNo" placeholder="请输入,15字以内" maxlength="15"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="银行卡号：" :key="3" prop="bankCardNo">
                <el-input v-model="enterpriseForm.bankCardNo" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div style="padding-bottom: 84px;">
        <div class="section" style="position: relative;">
          <div class="section-title">开票设置</div>
          <div class="invoiceLimitTip" v-if="balance>=0 && radioDisabled">
            <img src="@/assets/images/common/warning02.png" alt="" />
            <span>开票额度不能低于当前已用额度： </span>
            <span>{{ (balance/100).toFixed(2) }} 元</span>
          </div>
          <el-form ref="accountInfo" class="invoSet" :model="enterpriseForm" :rules="rules" label-width="100px"
            label-position="left">
            <el-form-item label="开票额度：" :key="1" prop="invoiceLimit">
              <el-input v-model="enterpriseForm.invoiceLimit" placeholder="请输入，大于0的小数"
                @input="cleanNumberWithTwoDecimals(enterpriseForm.invoiceLimit,'invoiceLimit')" maxlength="50">
              </el-input><span class="inputText">元</span>
            </el-form-item>
            <el-form-item label="税率：" :key="2" prop="taxRate">
              <el-input v-model="enterpriseForm.taxRate" placeholder="大于0，最多支持两位小数"
                @input="cleanNumberWithTwoDecimals(enterpriseForm.taxRate,'taxRate')"></el-input>
              <span class="inputText">%</span>
            </el-form-item>
            <el-form-item label="适用部门：" :key="3" prop="appDep">
              <el-select v-model="enterpriseForm.appDep" filterable remote reserve-keyword multiple collapse-tags
                placeholder="请选择可使用该账号的部门" :remote-method="depRemoteMethod" @change="handleSelect"
                :loading="labelLoading" maxlength="30">
                <el-option v-for="(item, index) in depOptions" :key="index" :label="item.label" :value="item.value">
                  {{item.label}}
                </el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <div class="section bottom">
        <el-button @click="windowClose">取消</el-button>
        <el-button type="primary" @click="save" :disabled="isDisabled">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    addReceivingAccount,
    updateReceivingAccount,
    getDepartmentTreeByUserId
  } from '@/apis/trademarkSales/consultMag';
  export default {
    name: '',
    components: {},
    props: {
      checkRow: {
        type: Object,
        default: null
      },
    },
    data() {
      return {
        accountType: '1',
        enterpriseForm: {
          name: '',
          idNumber: '',
          address: '',
          contactName: '',
          contactPhone: '',
          email: '',
          bankName: '',
          invoiceLimit: '',
          taxRate: '',
          bankAccountNo: '',
          bankCardNo: '',
          appDep: '',
        },
        radioDisabled: false,
        isDisabled: false,
        rules: {
          name: [{
            required: true,
            message: '请输入名称',
            trigger: 'blur'
          }],
          address: [{
            required: true,
            message: '请输入地址',
            trigger: 'blur'
          }],
          idNumber: [{
            required: true,
            message: '请输入统一社会信用代码/身份证号',
            trigger: 'blur'
          }],
          contactName: [{
            required: true,
            message: '请输入联系人',
            trigger: 'blur'
          }],
          contactPhone: [{
            required: true,
            message: '请输入联系人电话',
            trigger: 'blur'
          }],
          bankName: [{
            required: true,
            message: '请输入开户银行',
            trigger: 'blur'
          }],
          bankAccountNo: [{
            required: true,
            message: '请输入银行户号',
            trigger: 'blur'
          }],
          bankCardNo: [{
            required: true,
            message: '请输入银行卡号',
            trigger: 'blur'
          }],
          invoiceLimit: [{
            required: true,
            message: '请输入开票额度',
            trigger: 'blur'
          }],
          taxRate: [{
            required: true,
            message: '请输入税费',
            trigger: 'blur'
          }],
          appDep: [{
            required: true,
            message: '请选择可使用该账号的部门',
            trigger: 'blur'
          }],
        },
        labelLoading: false,
        depOptions: [],
        showDiyFilter: false,
        sellStatusOpts: [],
        appDepList: [],
        balance: '',
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.depRemoteMethod('')
      if (this.checkRow) {
        this.radioDisabled = true
        this.enterpriseForm = {
          ...this.checkRow
        }
        this.enterpriseForm.invoiceLimit = this.checkRow.invoiceLimit / 100
        this.enterpriseForm['appDep'] = []
        this.accountType = String(this.checkRow.type)
        this.balance = this.checkRow.invoiceLimit - this.checkRow.balance
      }
    },
    methods: {
      cleanNumberWithTwoDecimals(row, key) {
        this.enterpriseForm[key] = row.toString().match(/^\d{0,9}(\.\d{0,2})?/)[0];
        if (key == 'taxRate') {
          if (this.enterpriseForm[key] <= 0 && !(this.enterpriseForm[key] == '')) {
            this.$message.closeAll()
            this.$message.warning('税费必须大于0，最多支持两位小数');
          }
        }
      },
      handleSelect() {
        this.$forceUpdate()
      },
      checkAppDep() {
        if (this.checkRow) {
          this.enterpriseForm.appDep = this.checkRow.applicableDepartments.split(',')
        }
      },
      async depRemoteMethod(query) {
        this.bankNameLoading = true;
        await getDepartmentTreeByUserId({
          pageNo: 1,
          pageSize: 50,
          type: '',
          name: query,
        }).then(res => {
          this.bankNameLoading = false;
          if (res.success) {
            this.bankNameLoading = false;
            this.createObj(res.data)
          }
          this.checkAppDep()
        })
      },
      createObj(nodes) {
        nodes && nodes.length > 0 && nodes.forEach(node => {
          this.depOptions.push({
            label: node.name,
            value: node.idStr
          });
          if (node.children) {
            this.createObj(node.children);
          }
        });
      },
      onChangeAccountType() {
        this.enterpriseForm = {
          name: '',
          idNumber: '',
          address: '',
          contactName: '',
          contactPhone: '',
          email: '',
          bankName: '',
          bankAccountNo: '',
          bankCardNo: '',
        }
        if (this.$refs['enterpriseInfo']) {
          this.$refs['enterpriseInfo'].clearValidate();
        }
        if (this.$refs['personalInfo']) {
          this.$refs['personalInfo'].clearValidate();
        }
        if (this.$refs['accountInfo']) {
          this.$refs['accountInfo'].clearValidate();
        }
      },
      windowClose() {
        this.$emit('closeDialog')
      },
      save() {
        if (this.enterpriseForm.invoiceLimit < (this.balance / 100)) {
          this.$message.closeAll()
          this.$message.warning(`开票额度不能低于当前已用额度：${(this.balance/100).toFixed(2)} 元`);
          return
        }
        if (this.enterpriseForm.taxRate <= 0 && !(this.enterpriseForm.taxRate == '')) {
          this.$message.closeAll()
          this.$message.warning('税费必须大于0，最多支持两位小数');
          return
        }
        this.$refs['enterpriseInfo'].validate(async (valid) => {
          if (valid) {
            this.$refs['accountInfo'].validate(async (valid) => {
              if (valid) {
                if (this.radioDisabled) {
                  this.updateReceivingAccount()
                } else {
                  this.addReceivingAccount()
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
      async updateReceivingAccount() {
        this.enterpriseForm.invoiceLimit *= 100
        let params = {
          ...this.enterpriseForm,
          type: this.accountType,
          applicableDepartments: ''
        }
        params['applicableDepartments'] = this.enterpriseForm.appDep.join(',')
        delete params.appDep
        await updateReceivingAccount(params).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
      },
      async addReceivingAccount() {
        this.enterpriseForm.invoiceLimit *= 100
        let params = {
          ...this.enterpriseForm,
          type: this.accountType,
          applicableDepartments: ''
        }
        params['applicableDepartments'] = this.enterpriseForm.appDep.join(',')
        delete params.appDep
        await addReceivingAccount(params).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
      },
    },
  }
</script>

<style lang='scss' scoped>
  #receiveAccountWindow {
    .container {
      background: #fff;
      padding-top: 16px;
      box-sizing: border-box;
    }

    .section {
      display: inline-block;
      width: 100%;
      min-height: 34px;
      background-color: #fff;
      padding: 8px 30px;
      box-sizing: border-box;
    }

    .section-title {
      font-weight: bold;
      font-size: 14px;
      color: #222222;
      line-height: 20px;
      padding-bottom: 16px;
    }

    ::v-deep .el-form-item {
      margin-bottom: 16px;
    }

    ::v-deep .el-row:nth-last-of-type(1) .el-form-item {
      margin: 0;
    }

    ::v-deep .el-form-item__error {
      position: relative;
    }

    ::v-deep .el-form-item__label {
      font-weight: 400;
      font-size: 13px;
      color: #333;
    }

    ::v-deep .el-input__inner {
      width: 320px;
      height: 32px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #E5E5E5;
      font-size: 13px;
    }

    ::v-deep .invoSet {
      .el-input__inner {
        width: 200px;
        padding-right: 25px;
      }

      .el-form-item:nth-last-of-type(1) .el-input__inner {
        width: 320px;
      }

      .inputText {
        display: inline-block;
        position: absolute;
        left: 177px;
        top: 1px;
      }

      /* 输入框超出隐藏，不换行*/
      .el-select__tags {
        flex-wrap: nowrap;
        overflow: auto;
        box-sizing: border-box;
        padding: 0 5px;

        .el-tag {
          margin: 0 5px 0 0;
          height: 23px;
        }
      }

      /* 输入框最大宽度*/
      .el-select__tags-text {
        max-width: 90px;
      }

      /* 底部滚动条的高度*/
      .el-select__tags::-webkit-scrollbar {
        height: 4px !important;
      }

      .el-select__tags::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 5px;
      }

      .el-select__tags::-webkit-scrollbar-track {
        background-color: #fefefe;
      }

      .el-select__input {
        display: inline-block;
        width: 50px !important;
      }
    }

    .invoiceLimitTip {
      display: inline-block;
      width: 340px;
      height: 30px;
      background: rgba(255, 114, 0, 0.1);
      border-radius: 2px;
      box-sizing: border-box;
      padding: 8px 10px;
      position: absolute;
      z-index: 2;
      left: 354px;
      top: 45px;

      img {
        display: inline-block;
        width: 14px;
        height: 14px;
        margin-right: 5px;
        vertical-align: middle;
      }

      span {
        font-size: 12px;
        color: #333333;
      }

      span:nth-of-type(2) {
        color: #FF9900;
      }
    }

    .groupBox {
      ::v-deep .el-radio-button__inner {
        width: 160px;
        height: 34px;
        padding: 8px 20px;
      }

      .is-active {
        ::v-deep .el-radio-button__inner {
          background: #FFF0E5;
          border-radius: 2px 0px 0px 2px;
          color: #FF7200;
        }
      }
    }

    .bottom {
      position: absolute;
      bottom: 0;
      right: 0;
      text-align: right;
      padding: 24px 30px;

      ::v-deep .el-button--default {
        width: 100px;
        height: 32px;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        padding: 8px 20px;
      }

      ::v-deep .el-button--default:hover {
        border-color: #ffdcc0;
      }

      ::v-deep .el-button--primary {
        width: 100px;
        height: 32px;
        border-radius: 2px;
        padding: 8px 20px;
      }
    }

    ::v-deep .addMargin .el-form-item__label {
      padding-left: 10px;
    }

    ::v-deep .idNumber .el-form-item__label {
      line-height: 16px;
      box-sizing: border-box;
      padding-left: 10px;
      position: relative;
      top: 1px;

      &::before {
        position: absolute;
        left: -1px;
      }
    }
  }
</style>
<style>
  #app {
    overflow-x: hidden;
  }

  .render-payload {
    min-width: 1000px !important;
  }
</style>