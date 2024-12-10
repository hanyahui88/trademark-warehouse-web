<template>
  <div id="customerWindow">
    <div class="shadow"></div>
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
      <div class="section">
        <div class="section-title">企业信息</div>
        <el-form :model="enterpriseForm" ref="enterpriseInfo" :rules="rules" label-width="100px" label-position="left">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="accountType == '1'?'企业名称：':'姓名：'" prop="name">
                <el-input v-model="enterpriseForm.name" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="开户银行：" :key="1" prop="bankName">
                <el-input v-model="enterpriseForm.bankName" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="accountType == '1'?'企业税号：':'身份证号：'" prop="idNumber">
                <el-input v-model="enterpriseForm.idNumber"
                  :placeholder="accountType == '1'?'请输入15或18位统一社会信用代码':'请输入15或18位的身份证号'" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="银行卡号：" :key="3" prop="bankCardNo">
                <el-input v-model="enterpriseForm.bankCardNo" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item :label="accountType == '1'?'企业地址：':'地址：'" prop="address">
                <el-input v-model="enterpriseForm.address" placeholder="请输入，50字以内" maxlength="50"></el-input>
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
              <el-form-item class="addMargin" label="客户标签：" prop="label">
                <el-select v-model="enterpriseForm.label" filterable remote reserve-keyword placeholder="请输入，50字以内"
                  :remote-method="remoteMethod" :loading="labelLoading">
                  <el-option v-for="(item, index) in labelOptions" :key="index" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item class="addMargin" label="客户标签：" prop="label">
                <el-radio class="addMarginRadio" v-model="custTag" label="1">知产同行</el-radio>
                <el-radio class="addMarginRadio" v-model="custTag" label="2">终端客户</el-radio>
                <!-- <el-radio-group class="groupBox" style="float: left;" v-model="accountType"
                  @change="onChangeAccountType" :disabled="radioDisabled">
                  <el-radio-button label="1">知产同行</el-radio-button>
                  <el-radio-button label="2">终端客户</el-radio-button>
                </el-radio-group> -->
              </el-form-item>
            </el-col>
          </el-row>
          <!-- <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人：" prop="contactName">
                <el-input v-model="enterpriseForm.contactName" placeholder="请输入，15字以内" maxlength="15"></el-input>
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
              <el-form-item class="addMargin" label="联系人邮箱：" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row> -->
        </el-form>
      </div>
      <div style="padding-bottom: 65px;">
        <div class="section" style="padding-right: 20px;">
          <div class="section-title">联系信息</div>
          <div style="display: inline-block;height: 210px;overflow-y: auto;padding-right: 10px;">
            <el-form ref="accountInfo" v-for="(contactInfo, index) in contactInfoArr" :key="index"
              class="contactInfoBox" :model="contactInfo" label-width="100px" label-position="left">
              <span style="float: left;">
                <el-form-item :label="'联系人'+(index+1)+'：'" :key="1" prop="contact">
                  <el-input class="contactInfoName contactInfo" v-model="contactInfo.CName" placeholder="姓名"
                    maxlength="20">
                  </el-input>
                  <el-input class="contactInfoPhone contactInfo" v-model="contactInfo.CPhone" placeholder="电话"
                    maxlength="20">
                  </el-input>
                  <el-input class="contactInfoEmail contactInfo" v-model="contactInfo.CEmail" placeholder="邮箱"
                    maxlength="20">
                  </el-input>
                  <el-input class="contactInfoJob contactInfo" v-model="contactInfo.CJob" placeholder="岗位"
                    maxlength="20">
                  </el-input>
                </el-form-item>
              </span>
              <span style="float: left;margin-left: 14px;">
                <el-form-item :label="'跟进人'+(index+1)+'：'" :key="3" prop="followUpPerson">
                  <el-input class="contactInfoName contactInfo" v-model="contactInfo.FName" placeholder="姓名"
                    maxlength="20">
                  </el-input>
                  <el-input class="contactInfoPhone contactInfo" v-model="contactInfo.FPhone" placeholder="电话"
                    maxlength="20">
                  </el-input>
                </el-form-item>
              </span>
              <img class="contactInfoBtn" src="@/assets/images/common/add-btn.png" alt="" @click="addCI()" />
              <img class="contactInfoBtn deleteBtn" src="@/assets/images/common/delete-btn.png" alt=""
                @click="delCI(index)" />
            </el-form>
          </div>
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
    addSaleCustomer,
    getLabelListByName,
    getSaleCustomerInfo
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
        custTag: '1',
        enterpriseForm: {
          name: '',
          idNumber: '',
          address: '',
          contactName: '',
          contactPhone: '',
          email: '',
          label: '',
          bankName: '',
          bankAccountNo: '',
          bankCardNo: '',
        },
        CIIndex: 1,
        contactInfoArr: [{
          index: 0,
          CName: '',
          CPhone: '',
          CEmail: '',
          CJob: '',
          FName: '',
          FPhone: ''
        }, {
          index: 1,
          CName: '',
          CPhone: '',
          CEmail: '',
          CJob: '',
          FName: '',
          FPhone: ''
        }, ],
        radioDisabled: false,
        isDisabled: false,
        rules: {
          name: [{
            required: true,
            message: '请输入名称',
            trigger: 'blur'
          }],
          idNumber: [{
            required: true,
            message: '请输入统一社会信用代码/身份证号',
            trigger: 'blur'
          }],
          address: [{
            required: true,
            message: '请输入地址',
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
          label: [{
            min: 0,
            max: 50,
            message: '标签长度不能超过50个字符',
            trigger: 'change'
          }],
        },
        labelLoading: false,
        labelOptions: [],
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      if (this.checkRow) {
        console.log("🚀 ~ mounted ~ this.checkRow:", this.checkRow)
        this.radioDisabled = true
        // this.enterpriseForm = this.checkRow
        this.getSaleCustomerInfo()
        this.accountType = String(this.checkRow.type)
      }
    },

    methods: {
      async getSaleCustomerInfo() {
        await getSaleCustomerInfo({
          idStr: this.checkRow.idStr
        }).then(res => {
          if (res.code == '00000') {
            this.enterpriseForm = res.data
            // this.checkRow = res.data.customerContactList
            let contactInfoArr = []
            if (res.data.customerContactList.length) {
              res.data.customerContactList.forEach((element, index) => {
                contactInfoArr.push({
                  index: index,
                  CName: element.contactName,
                  CPhone: element.contactPhone,
                  CEmail: element.email,
                  CJob: element.contactPosition,
                  FName: element.followName,
                  FPhone: element.followPhone
                })
              });
              if (contactInfoArr.length == 1) {
                this.contactInfoArr = [...contactInfoArr, {
                  index: 1,
                  CName: '',
                  CPhone: '',
                  CEmail: '',
                  CJob: '',
                  FName: '',
                  FPhone: ''
                }]
              } else {
                this.contactInfoArr = contactInfoArr
              }
            }
          }
        })
      },
      onChangeAccountType() {
        this.enterpriseForm = {
          name: '',
          idNumber: '',
          address: '',
          contactName: '',
          contactPhone: '',
          email: '',
          label: '',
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
      },
      windowClose() {
        this.$emit('closeDialog')
      },
      save() {
        this.$refs['enterpriseInfo'].validate(async (valid) => {
          if (valid) {
            this.addSaleCustomer()
          } else {
            return false;
          }
        });
      },
      async addSaleCustomer() {
        let enterpriseForm = this.enterpriseForm
        enterpriseForm.customerContactList = this.contactInfoArr.map(item => {
          return {
            contactName: item.CName,
            contactPhone: item.CPhone,
            email: item.CEmail,
            contactPosition: item.CJob,
            followName: item.FName,
            followPhone: item.FPhone
          }
        })
        // 删除空行内容，防止保存空行
        enterpriseForm.customerContactList = enterpriseForm.customerContactList.filter(item => {
          return item.contactName || item.contactPhone || item.email || item.contactPosition || item.followName ||
            item.followPhone
        })
        //必填校验
        if (enterpriseForm.customerContactList.length == 0) {
          this.$message.warning('请添加联系人信息');
          return;
        }
        // 联系人不能有重复的
        let contactNameArr = []
        enterpriseForm.customerContactList.forEach(item => {
          contactNameArr.push(`${item.contactName}${item.contactPhone}`)
        })
        if (new Set(contactNameArr).size !== contactNameArr.length) {
          this.$message.warning('请勿重复添加联系人');
          return;
        }
        // 验证每个联系人的必填字段
        const hasErrors = enterpriseForm.customerContactList.some(item =>
          !item.contactName || !item.contactPhone || !item.email || !item.contactPosition
        );
        if (hasErrors) {
          this.$message.warning('联系人姓名、电话、邮箱、岗位不能为空');
          return;
        }
        if (this.checkRow && this.checkRow.customerId) {
          enterpriseForm['customerId'] = this.checkRow.customerId
        }
        await addSaleCustomer({
          ...enterpriseForm,
          type: this.accountType,
          customerType: this.custTag
        }).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
      },
      async remoteMethod(query) {
        if (query !== '') {
          this.bankNameLoading = true;
          await getLabelListByName({
            name: query
          }).then(res => {
            if (res.success) {
              this.bankNameLoading = false;
              this.labelOptions = res.data.map(item => {
                return {
                  label: item.label,
                  value: item.label
                }
              })
              let hasQuery = res.data.some(item => {
                return item.label === query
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
      addCI() {
        this.CIIndex++
        this.contactInfoArr.push({
          index: this.CIIndex,
          CName: '',
          CPhone: '',
          CEmail: '',
          CJob: '',
          FName: '',
          FPhone: ''
        })
      },
      delCI(index) {
        if (this.contactInfoArr.length == 2) {
          this.contactInfoArr.pop()
          this.contactInfoArr.push({
            index: 1,
            CName: '',
            CPhone: '',
            CEmail: '',
            CJob: '',
            FName: '',
            FPhone: ''
          })
          return
        }
        this.contactInfoArr = this.contactInfoArr.filter(item => {
          return item.index !== index
        })
        this.CIIndex--
        let key = 0
        this.contactInfoArr.forEach(element => {
          element.index = key++
        });
      },
    },
  }
</script>

<style lang='scss' scoped>
  #customerWindow {
    .shadow {
      width: 100%;
      height: 1px;
      display: inline-block;
      box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
      position: absolute;
      top: 54px;
      left: 0;
    }

    .container {
      background: #F7F7F8;
      padding: 10px;
      padding-top: 0;
      box-sizing: border-box;
    }

    ::v-deep .section {
      display: inline-block;
      width: 100%;
      min-height: 34px;
      background-color: #fff;
      box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
      padding: 16px 30px;
      margin-top: 10px;
      box-sizing: border-box;

      .contactInfo,
      .contactInfo .el-input__inner {
        display: inline-block;
        width: 60px;
        margin-right: 8px;
      }

      .contactInfoName {

        &,
        .el-input__inner {
          width: 80px;
        }
      }

      .contactInfoPhone {

        &,
        .el-input__inner {
          width: 113px;
        }
      }

      .contactInfoEmail {

        &,
        .el-input__inner {
          width: 185px;
        }
      }

      .contactInfoJob {

        &,
        .el-input__inner {
          width: 80px;
        }
      }
    }

    .section-title {
      font-weight: bold;
      font-size: 14px;
      color: #222222;
      line-height: 20px;
      padding-bottom: 16px;
    }

    .contactInfoBtn {
      display: inline-block;
      width: 20px;
      height: 20px;
      position: absolute;
      right: -34px;
      top: 10px;
      margin-right: 10px;
    }

    .deleteBtn {
      margin: 0;
      right: -54px;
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
      width: 320px;
      height: 32px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #E5E5E5;
      font-size: 13px;
      color: #333333;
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

      ::v-deep .el-button--default {
        width: 100px;
        height: 32px;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        padding: 8px 20px;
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

    .addMarginRadio {
      font-weight: 400;
      font-size: 13px;
      color: #333333;

      ::v-deep .el-radio__label {
        font-size: 13px;
      }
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

  ::v-deep .contactInfoBox {
    position: relative;
    display: inline-block;

    .el-form-item__label {
      width: 80px !important;
    }

    .el-form-item__content {
      margin-left: 80px !important;
    }
  }

  .contactInfoBox:nth-of-type(1) {
    .contactInfoBtn {
      display: none !important;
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