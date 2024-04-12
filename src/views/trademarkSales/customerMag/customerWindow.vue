<template>
  <div id="customerWindow">
    <div class="container">
      <div class="section">
        <div class="section-title" style="float: left;line-height: 34px;padding-right: 35px;">账号性质</div>
        <el-radio-group class="groupBox" style="float: left;" v-model="accountType">
          <el-radio-button label="enterprise">企业账号</el-radio-button>
          <el-radio-button label="personal">个人账号</el-radio-button>
        </el-radio-group>
      </div>
      <div class="section" v-if="accountType == 'enterprise'">
        <div class="section-title">企业信息</div>
        <el-form :model="enterpriseForm" :rules="rules" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="企业名称" prop="companyName">
                <el-input v-model="enterpriseForm.companyName" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="标签">
                <el-input v-model="enterpriseForm.tag" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="税号" prop="taxNumber">
                <el-input v-model="enterpriseForm.taxNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="企业地址" prop="companyAddress">
                <el-input v-model="enterpriseForm.companyAddress" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人" prop="contactPerson">
                <el-input v-model="enterpriseForm.contactPerson" placeholder="请输入，15字以内" maxlength="15"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人电话">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人邮箱">
                <el-input v-model="enterpriseForm.contactEmail" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="section" v-if="accountType == 'personal'">
        <div class="section-title">个人信息</div>
        <el-form :model="enterpriseForm" :rules="rules" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="姓名" prop="companyName">
                <el-input v-model="enterpriseForm.companyName" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="地址">
                <el-input v-model="enterpriseForm.tag" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="身份证号" prop="taxNumber">
                <el-input v-model="enterpriseForm.taxNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人电话" prop="companyAddress">
                <el-input v-model="enterpriseForm.companyAddress" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="邮箱" prop="contactPerson">
                <el-input v-model="enterpriseForm.contactPerson" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div style="padding-bottom: 64px;">
        <div class="section">
          <div class="section-title">账号信息</div>
          <el-form :model="accountForm" :rules="rules" label-width="100px">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="开户银行" prop="bankName">
                  <el-input v-model="accountForm.bankName" placeholder="请输入，50字以内" maxlength="50"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="银行户号" prop="bankAccount">
                  <el-input v-model="accountForm.bankAccount" placeholder="请输入,15字以内" maxlength="15"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="银行卡号" prop="cardNumber">
                  <el-input v-model="accountForm.cardNumber" placeholder="请输入，50字以内" maxlength="50"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </div>
      <div class="section bottom">
        <el-button>取消</el-button>
        <el-button type="primary" :disabled="isDisabled">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {
        accountType: 'enterprise',
        enterpriseForm: {
          companyName: '',
          tag: '',
          taxNumber: '',
          companyAddress: '',
          contactPerson: '',
          contactPhone: '',
          contactEmail: ''
        },
        accountForm: {
          bankName: '',
          bankAccount: '',
          cardNumber: ''
        },
        isDisabled: false,
        rules: {
          companyName: [{
            required: true,
            message: '请输入企业名称',
            trigger: 'blur'
          }],
        },
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {},
  }
</script>

<style lang='scss' scoped>
  #customerWindow {
    .container {
      background: #F7F7F8;
      padding: 10px;
      box-sizing: border-box;
    }

    .section {
      display: inline-block;
      width: 100%;
      min-height: 34px;
      background-color: #fff;
      box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
      padding: 16px 30px;
      margin-top: 10px;
      box-sizing: border-box;
    }

    .section:nth-of-type(1) {
      margin-top: 0;
    }

    .section-title {
      font-weight: bold;
      font-size: 14px;
      color: #222222;
      line-height: 20px;
      padding-bottom: 16px;
    }

    .section-title:nth-of-type(1) {
      padding-bottom: 0;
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
      width: 320px;
      height: 32px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #E5E5E5;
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
          border: 1px solid #FF7200;
          color: #FF7200;
        }
      }
    }

    .bottom {
      position: fixed;
      bottom: 0;
      right: 0;
      text-align: right;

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
    }
  }
</style>
<style>
  .app {
    overflow-x: hidden;
  }

  .render-payload {
    min-width: 1000px !important;
  }
</style>