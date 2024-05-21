<template>
  <div id="customerWindow">
    <div class="shadow"></div>
    <div class="container">
      <div class="section">
        <div class="section-title" style="float: left;line-height: 34px;padding-right: 35px;padding-bottom: 0;">账号性质
        </div>
        <el-radio-group class="groupBox" style="float: left;" @change="onChangeAccountType" v-model="accountType"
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
              <el-form-item class="idNumber" label="统一社会信用代码：" prop="idNumber" :key="1">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮编：" prop="postalCode">
                <div class="box-postcode">
                  <area-select :key="1" :default-area-value="getDefaultVal()" :hide-close-icon="true"
                    @toggleShow="getChangArea">
                  </area-select>
                  <el-input v-model="enterpriseForm.postalCode" class="box-post-code"></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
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
          </el-row>
        </el-form>
      </div>
      <div class="section" v-if="accountType == '2'">
        <div class="section-title">个人信息</div>
        <el-form :model="enterpriseForm" ref="personalInfo" :rules="rules" label-width="100px" label-position="left">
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
              <el-form-item label="身份证号：" prop="idNumber" :key="2">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮编：" prop="postalCode">
                <div class="box-postcode">
                  <area-select :key="2" :default-area-value="getDefaultVal()" :hide-close-icon="true"
                    @toggleShow="getChangArea">
                  </area-select>
                  <el-input v-model="enterpriseForm.postalCode" class="box-post-code"></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人电话：" prop="contactPhone">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item class="addMargin" label="邮箱：" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div style="padding-bottom: 65px;">
        <div class="section" :key="imgKey" v-if="accountType == '1'">
          <div class="section-title" style="padding: 0;">营业执照</div>
          <div style="width: 112px;">
            <div class="upload-box">
              <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                <img class="file-img" :src="applicantIdMap['11']" alt=""
                  v-if="applicantIdMap['11']&&(applicantIdMap['11'].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('11')">查看大图</p>
                  <p @click="againUpload('11')">重新上传</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="section" v-if="imgKey&&accountType == '2'">
          <div class="section-title" style="padding: 0;">证照信息</div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!applicantIdMap['13']" ref="13" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '身份证人像面')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap['13']">
                <img class="file-img" :src="applicantIdMap['13']" alt=""
                  v-if="applicantIdMap['13']&&(applicantIdMap['13'].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('13')">查看大图</p>
                  <p @click="againUpload('13')">重新上传</p>
                </div>
              </div>
              <span class="applicantfileFoot">人像面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!applicantIdMap['14']" ref="14" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '身份证国徽面')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap['14']">
                <img class="file-img" :src="applicantIdMap['14']" alt=""
                  v-if="applicantIdMap['14']&&(applicantIdMap['14'].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('14')">查看大图</p>
                  <p @click="againUpload('14')">重新上传</p>
                </div>
              </div>
              <span class="applicantfileFoot">国徽面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!applicantIdMap['15']" ref="15" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '身份证正反面')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap['15']">
                <img class="file-img" :src="applicantIdMap['15']" alt=""
                  v-if="applicantIdMap['15']&&(applicantIdMap['15'].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('15')">查看大图</p>
                  <p @click="againUpload('15')">重新上传</p>
                </div>
              </div>
              <span class="applicantfileFoot">正反面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!applicantIdMap['12']" ref="12" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '个体户执照')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap['12']">
                <img class="file-img" :src="applicantIdMap['12']" alt=""
                  v-if="applicantIdMap['12']&&(applicantIdMap['12'].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('12')">查看大图</p>
                  <p @click="againUpload('12')">重新上传</p>
                </div>
              </div>
              <span class="applicantfileFoot">个体户执照</span>
            </div>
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
  import pdf from "@/assets/images/common/icon-pdf.png";
  import _validate from "@/utils/js/validate.js";
  import AreaSelect from '@/components/area-select.vue';
  import {
    zyImgUpload
  } from '@/apis/common/common';
  import {
    addSaleApplicant,
    updateSaleApplicant
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    name: '',
    components: {
      AreaSelect
    },
    props: {
      checkRow: {
        type: Object,
        default: null
      },
    },
    data() {
      return {
        imgKey: 1,
        pdf: pdf,
        accountType: '1',
        enterpriseForm: {
          name: '',
          idNumber: '',
          address: '',
          contactName: '',
          contactPhone: '',
          email: '',
          bankName: '',
          bankAccountNo: '',
          bankCardNo: '',
          postalCode: '',
          province: '',
          city: '',
          area: '',
        },
        applicantIdMap: {},
        isDisabled: false,
        radioDisabled: false,
        appEffect: '',
        rules: {
          name: [{
            required: true,
            message: '请输入名称',
            trigger: 'blur'
          }],
          address: [{
            required: true,
            message: '请输入企业地址',
            trigger: 'blur'
          }],
          idNumber: [{
            required: true,
            message: '请输入税号/身份证号',
            trigger: 'blur'
          }],
          postalCode: [{
            required: true,
            message: '请输入邮编',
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
          postalCode: [{
            required: true,
            message: '请输入邮编',
            trigger: 'blur'
          }],
        },
      };
    },
    computed: {
      ...mapState("userInfo", {
        userInfo: state => state.warehouseLoginInfoOffice,
      }),
    },
    watch: {},
    created() {},
    mounted() {
      if (this.checkRow) {
        this.radioDisabled = true
        this.enterpriseForm = this.checkRow
        if (this.enterpriseForm.attachmentList) {
          this.enterpriseForm.attachmentList.forEach(element => {
            this.applicantIdMap[element.type] = element.url
          });
        }
        this.accountType = String(this.checkRow.type)
      }
    },

    methods: {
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
          province: '',
          city: '',
          area: '',
          postalCode: '',
        }
        if (this.$refs['enterpriseInfo']) {
          this.$refs['enterpriseInfo'].clearValidate();
        }
        if (this.$refs['personalInfo']) {
          this.$refs['personalInfo'].clearValidate();
        }
      },
      getDefaultVal() {
        return `${this.enterpriseForm.province}${this.enterpriseForm.city}${this.enterpriseForm.area}`;
      },
      // 省市区三级联动后的方法
      getChangArea(area, postCode, person) {
        this.enterpriseForm.area = area.areaStr;
        this.enterpriseForm.city = area.cityStr;
        this.enterpriseForm.province = area.provStr;
        this.enterpriseForm.postalCode = postCode;
      },
      // 上传限制PDF JPG 2
      beforeAvatarPJUpload(file) {
        let isPDF = "";
        if (file.type == "image/jpeg" || file.type == "application/pdf") {
          isPDF = file.type;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        return new Promise((resolve, reject) => {
          resolve();
        });
      },
      handleFileUrl(file, name) {
        let url = 'zhongyuan/';
        let date = new Date()
        let batchNumber = this.userInfo.userId.slice(-6) + date.getFullYear() + date.getMonth() + date.getDate() + date
          .getHours() + date.getMinutes() +
          date.getSeconds();
        let fMap = new Map([
          ['营业执照', 'business_license'],
          ['个体户执照', 'individual_business_license'],
          ['身份证人像面', 'id_card_opposite'],
          ['身份证国徽面', 'id_card_front'],
          ['身份证正反面', 'id_card_both'],
        ]);
        url = url + fMap.get(name) + '/' + batchNumber + "/" + file.name;
        return url;
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        let self = this;
        if (res.code == 9091 && res.subCode == 10002) {
          let params = {
            url: res.data,
          }
          if (!_validate.checkListEmpty(res.data)) {
            switch (name) {
              case '营业执照':
                params['type'] = 11;
                this.applicantIdMap['11'] = res.data
                break;
              case '身份证人像面':
                params['type'] = 13;
                this.applicantIdMap['13'] = res.data
                break;
              case '身份证国徽面':
                params['type'] = 14;
                this.applicantIdMap['14'] = res.data
                break;
              case '身份证正反面':
                params['type'] = 15;
                this.applicantIdMap['15'] = res.data
                break;
              case '个体户执照':
                params['type'] = 12;
                this.applicantIdMap['12'] = res.data
                break;
              default:
                break;
            }
            if (this.enterpriseForm.attachmentList) {
              const hasMatchingType = this.enterpriseForm.attachmentList.some(element => {
                return element.type === params.type;
              });
              if (hasMatchingType) {
                this.enterpriseForm.attachmentList.forEach(element => {
                  if (element.type === params.type) {
                    element.url = params.url;
                    element.type = params.type;
                    delete element.idStr;
                  }
                });
              } else {
                this.enterpriseForm.attachmentList.push(params);
              }
            } else {
              this.enterpriseForm['attachmentList'] = [params];
            }
            this.imgKey++
          }
        } else {
          self.$message.warning(res.subMessage);
        }
      },
      async onUploadChange(file, fileList, name) {
        let fileUrl = this.handleFileUrl(file, name);
        let res = await this.uploadFile(file, fileUrl);
        this.handleAvatarSuccessPDF(res, file, name, {
          type: '',
          ocr: false
        });
      },
      async uploadFile(file, fileUrl) {
        let params = Object.assign({}, {
          type: 15,
          fileSize: file.raw.size,
          file: file.raw,
          fileUrl: fileUrl,
          timestamp: new Date().getTime(),
          sign: new Date().getTime(),
          format: 'json'
        });
        let res = await zyImgUpload(params);
        return res;
      },
      // 预览
      onPreview(name) {
        let self = this;
        if (!_validate.checkEmpty(name)) {
          let url = self.applicantIdMap[name]
          if (url.indexOf('.pdf') == -1) {
            window.open(url, "_blank");
          } else {
            let httpsUrl = url.replace('http://', 'https://')
            fetch(httpsUrl)
              .then(response => response.blob())
              .then(blob => {
                const objectUrl = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = objectUrl;
                link.download = '证照信息';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              })
              .catch(error => console.error(error));
          }
        } else {
          _tools.openTip(self, "预览链接有误，请稍后刷新重试！", "warning");
        }
      },
      // 重新上传
      againUpload(name) {
        let self = this;
        self.$refs[name].$children[0].$refs.input.click();
      },
      windowClose() {
        this.$emit('closeDialog')
      },
      save() {
        if (this.accountType == '1') {
          if (this.enterpriseForm.attachmentList && this.enterpriseForm.attachmentList.length === 1) {
            this.$refs['enterpriseInfo'].validate(async (valid) => {
              if (valid) {
                if (this.radioDisabled) {
                  this.updateSaleApplicant()
                } else {
                  this.addSaleApplicant()
                }
              } else {
                return false;
              }
            });
          } else {
            this.$message.warning('请补充证照信息');
          }
        }
        if (this.accountType == '2') {
          if (this.enterpriseForm.attachmentList && this.enterpriseForm.attachmentList.length === 4) {
            this.$refs['personalInfo'].validate(async (valid) => {
              if (valid) {
                if (this.radioDisabled) {
                  this.updateSaleApplicant()
                } else {
                  this.addSaleApplicant()
                }
              } else {
                return false;
              }
            });
          } else {
            this.$message.warning('请补充证照信息');
          }
        }
      },
      async updateSaleApplicant() {
        await updateSaleApplicant({
          ...this.enterpriseForm,
          type: this.accountType,
        }).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
      },
      async addSaleApplicant() {
        await addSaleApplicant({
          ...this.enterpriseForm,
          type: this.accountType
        }).then(res => {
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

    .box-postcode {
      display: flex;
      flex-direction: row;
      position: relative;

      .box-post-code {
        flex: 1;
        width: 170px;
        height: 30px;
        line-height: 30px;
        margin-left: 15px;
        margin-top: 3px;

        ::v-deep .el-input__inner {
          width: 100px;
          height: 34px;
          background: #FFFFFF;
          border-radius: 2px;
          border: 1px solid #E5E5E5;
        }
      }
    }

    .fileItem {
      float: left;
      width: 112px;
      margin-right: 26px;
    }

    .upload-box {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 30px;
      margin-top: 16px;

      .fileTitle {
        font-size: 13px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        color: #373737;
        line-height: 19px;
        margin-bottom: 8px;
      }

      .applicantfileFoot {
        font-size: 13px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        color: #373737;
        line-height: 19px;
        cursor: pointer;
        margin-top: 8px;
        text-decoration: none;
      }

      .upload-item {
        width: 110px;
        height: 156px;
        background: #F8F9F9;
        border-radius: 2px;
        border: 1px solid #F0F0F0;

        .upload-item-no {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: 400;
          color: #d2d2d2;

          .icon-size {
            font-size: 29px;
            margin-bottom: 8px;
            font-weight: 700;
          }
        }
      }

      .upload-hover {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        display: inline-flex;
        justify-content: center;
        align-items: center;

        .file-img {
          width: 110px;
          height: 156px;
          object-fit: contain;
        }

        .upload-hove-loading {
          position: absolute;
          top: 0;
          left: 0;
          width: 110px;
          height: 156px;
          background: rgba(34, 34, 34, 0.8);
          color: #fff;
          display: none;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          p {
            width: 68px;
            height: 22px;
            text-align: center;
            border: 1px solid #fff;
            border-radius: 2px;
            margin: 8px 0;
            cursor: pointer;
            font-weight: 400;
            font-size: 12px;
            color: #FFFFFF;
            line-height: 22px;
            font-style: normal;
          }
        }

        &:hover {
          .upload-hove-loading {
            display: flex;
          }
        }
      }

      .upload-give {
        width: 77px;
        height: 97px;
        background: #f8f9f9;
        border-radius: 2px;
        border: 1px solid #f0f0f0;
        margin-left: 8px;
        position: relative;

        .icon-give {
          position: absolute;
          width: 25px;
          height: 26px;
          top: 0;
          right: 0;
        }
      }

      .icon-file {
        width: 59px;
        height: 87px;
        margin: 4px 0 0 8px;
        cursor: pointer;
      }

      .upload-type-size {
        font-size: 12px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 400;
        color: #999999;
        line-height: 20px;
        padding-left: 16px;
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
  }

  .el-radio-button__inner {
    background: #ff7200;
  }

  ::v-deep .addMargin .el-form-item__label {
    padding-left: 10px;
  }

  ::v-deep .idNumber .el-form-item__label {
    line-height: 16px;
    box-sizing: border-box;
    padding-left: 10px;
    position: relative;
    top: 5px;

    &::before {
      position: absolute;
      left: -1px;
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