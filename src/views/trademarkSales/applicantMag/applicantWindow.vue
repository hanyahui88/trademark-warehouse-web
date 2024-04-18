<template>
  <div id="customerWindow">
    <div class="container">
      <div class="section">
        <div class="section-title" style="float: left;line-height: 34px;padding-right: 35px;">账号性质</div>
        <el-radio-group class="groupBox" style="float: left;" @change="onChangeAccountType" v-model="accountType"
          :disabled="radioDisabled">
          <el-radio-button label="1">企业账号</el-radio-button>
          <el-radio-button label="2">个人账号</el-radio-button>
        </el-radio-group>
      </div>
      <div class="section" v-if="accountType == '1'">
        <div class="section-title">企业信息</div>
        <el-form :model="enterpriseForm" ref="enterpriseInfo" :rules="rules" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="企业名称" prop="name">
                <el-input v-model="enterpriseForm.name" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="企业地址" prop="address">
                <el-input v-model="enterpriseForm.address" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="税号" prop="idNumber" :key="1">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮编" prop="postalCode">
                <el-input v-model="enterpriseForm.postalCode" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人" prop="contactName">
                <el-input v-model="enterpriseForm.contactName" placeholder="请输入，15字以内" maxlength="15"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系人电话" prop="contactPhone">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人邮箱" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="section" v-if="accountType == '2'">
        <div class="section-title">个人信息</div>
        <el-form :model="enterpriseForm" ref="personalInfo" :rules="rules" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="姓名" prop="name">
                <el-input v-model="enterpriseForm.name" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="地址" prop="address">
                <el-input v-model="enterpriseForm.address" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="身份证号" prop="idNumber" :key="2">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的身份证号" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮编" prop="postalCode">
                <div class="box-postcode">
                  <area-select :default-area-value="getDefaultVal()" :hide-close-icon="true" @toggleShow="getChangArea">
                  </area-select>
                  <el-input v-model="enterpriseForm.postalCode" class="box-post-code"></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人电话" prop="contactPhone">
                <el-input v-model="enterpriseForm.contactPhone" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮箱" prop="email">
                <el-input v-model="enterpriseForm.email" placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div style="padding-bottom: 64px;">
        <div class="section" v-if="accountType == '1'">
          <div class="section-title">营业执照</div>
          <div style="width: 112px;">
            <div class="upload-box">
              <el-upload v-show="!appEffect" ref="appEffect" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, 'appEffect')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="appEffect">
                <img class="file-img" :src="
                    appEffect.indexOf('http://') > -1 ||
                      appEffect.indexOf('https://') > -1
                      ? appEffect
                      : imgBaseUrl + appEffect
                  " alt="" v-if="appEffect.indexOf('.pdf') == -1" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('appEffect')">查看大图</p>
                  <p @click="againUpload('appEffect')">重新上传</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="section" v-if="accountType == '2'">
          <div class="section-title">证照信息</div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!appEffect" ref="appEffect" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, 'appEffect')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="appEffect">
                <img class="file-img" :src="
                    appEffect.indexOf('http://') > -1 ||
                      appEffect.indexOf('https://') > -1
                      ? appEffect
                      : imgBaseUrl + appEffect
                  " alt="" v-if="appEffect.indexOf('.pdf') == -1" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('appEffect')">查看大图</p>
                  <p @click="againUpload('appEffect')">重新上传</p>
                </div>
              </div>
              <span class="fileFoot">人像面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!appEffect" ref="appEffect" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, 'appEffect')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="appEffect">
                <img class="file-img" :src="
                    appEffect.indexOf('http://') > -1 ||
                      appEffect.indexOf('https://') > -1
                      ? appEffect
                      : imgBaseUrl + appEffect
                  " alt="" v-if="appEffect.indexOf('.pdf') == -1" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('appEffect')">查看大图</p>
                  <p @click="againUpload('appEffect')">重新上传</p>
                </div>
              </div>
              <span class="fileFoot">国徽面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!appEffect" ref="appEffect" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, 'appEffect')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="appEffect">
                <img class="file-img" :src="
                    appEffect.indexOf('http://') > -1 ||
                      appEffect.indexOf('https://') > -1
                      ? appEffect
                      : imgBaseUrl + appEffect
                  " alt="" v-if="appEffect.indexOf('.pdf') == -1" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('appEffect')">查看大图</p>
                  <p @click="againUpload('appEffect')">重新上传</p>
                </div>
              </div>
              <span class="fileFoot">正反面</span>
            </div>
          </div>
          <div class="fileItem">
            <div class="upload-box">
              <el-upload v-show="!appEffect" ref="appEffect" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, 'appEffect')" :auto-upload="false"
                :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="appEffect">
                <img class="file-img" :src="
                    appEffect.indexOf('http://') > -1 ||
                      appEffect.indexOf('https://') > -1
                      ? appEffect
                      : imgBaseUrl + appEffect
                  " alt="" v-if="appEffect.indexOf('.pdf') == -1" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview('appEffect')">查看大图</p>
                  <p @click="againUpload('appEffect')">重新上传</p>
                </div>
              </div>
              <span class="fileFoot">个体户执照</span>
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
  import _validate from "@/utils/js/validate.js";
  import AreaSelect from '@/components/area-select.vue';
  import {
    zyImgUpload
  } from '@/apis/common/common';
  import {
    addSaleApplicant,
    updateSaleApplicant
  } from '@/apis/trademarkSales/consultMag';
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
        },
        isDisabled: false,
        radioDisabled: false,
        // appEffect: 'http://other.quandashi.com/zhongyuan/apply_effect/74800057/0/74800057.png',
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
    computed: {},
    watch: {},
    created() {},
    mounted() {
      if (this.checkRow) {
        this.radioDisabled = true
        this.enterpriseForm = this.checkRow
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
        }
        if (this.$refs['enterpriseInfo']) {
          this.$refs['enterpriseInfo'].clearValidate();
        }
        if (this.$refs['personalInfo']) {
          this.$refs['personalInfo'].clearValidate();
        }
      },
      getDefaultVal() {
        // return `${this.buyerInfo.provName}${this.sellerInfo.cityName}${this.sellerInfo.areaName}`;
      },
      // 省市区三级联动后的方法
      getChangArea(area, postCode, person) {
        console.log(area);
        // this.zr_province_id = area.prov || '';
        // this.zr_city_id = area.city || '';
        // this.zr_area_id = area.area || '';
        // this.zr_province = area.provStr || '';
        // this.zr_city = area.cityStr || '';
        // this.zr_area = area.areaStr || '';
        // if (postCode != '' && person !== 'apply') {
        //   this.tempAddress = area;
        // } else {
        //   this.applyAddress = area;
        // }
        this.zr_post_code = postCode;
        // this.zr_pca = `${area.provStr}${area.cityStr}`;
      },
      // 上传限制PDF JPG 2
      beforeAvatarPJUpload(file) {
        let isPDF = "";
        if (file.type == "image/jpeg" || file.type == "application/pdf") {
          isPDF = file.type;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        return new Promise((resolve, reject) => {
          // if (!isPDF) {
          //   this.$message.error("上传文件只能是 PDF或JPG 格式!");
          //   reject();
          // } else if (!isLt2M) {
          //   this.$message.error("上传文件大小不能超过 2MB!");
          //   reject();
          // } else {
          //   resolve();
          // }
          resolve();
        });
      },
      handleFileUrl(file, name) {
        let url = 'zhongyuan/';
        let fMap = new Map([
          ['appEffect', 'apply_effect/'],
          ['designSketch', 'logo_effect/'],
          ['eCert', 'electronic_certificate/'],
          ['pCert', 'paper_certificate/'],
        ]);
        url = url + fMap.get(name) + this.detailObj.regNo + "/" + this.detailObj.intCls + '/' + file.name;
        console.log(url);
        return url;
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        let self = this;
        if (res.code == 9091 && res.subCode == 10002) {
          if (!_validate.checkListEmpty(res.data)) {
            let params = {
              attachmentUrl: res.data,
            }
            switch (name) {
              case 'eCert':
                self.eCert = res.data;
                params['attachmentType'] = 5;
                params['attachmentName'] = '电子版注册证';
                if (self.applicantIdMap['eCert']) {
                  params['idStr'] = self.applicantIdMap['eCert'];
                }
                this.save(params)
                break;
              case 'pCert':
                self.pCert = res.data;
                params['attachmentType'] = 6;
                params['attachmentName'] = '纸质版注册证';
                if (self.applicantIdMap['pCert']) {
                  params['idStr'] = self.applicantIdMap['pCert'];
                }
                this.save(params)
                break;
              case 'designSketch':
                self.designSketch = res.data;
                params['attachmentType'] = 2;
                params['attachmentName'] = '图样效果图';
                if (self.applicantIdMap['designSketch']) {
                  params['idStr'] = self.applicantIdMap['designSketch'];
                }
                this.save(params)
                break;
              case 'appEffect':
                self.appEffect = res.data;
                params['attachmentType'] = 1;
                params['attachmentName'] = '应用效果图';
                if (self.applicantIdMap['appEffect']) {
                  params['idStr'] = self.applicantIdMap['appEffect'];
                }
                this.save(params)
                break;
              default:
                break;
            }
            this.applicantData[name] = res.data;
          }
        } else {
          self.$message.warning(res.subMessage);
        }
        setTimeout(() => {
          this.getOperateLoglist();
        }, 5000);
        self.$refs[name].clearFiles();
      },
      async onUploadChange(file, fileList, name) {
        console.log(name);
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
          let url =
            self.applicantData[name].indexOf("http://") > -1 ||
            self.applicantData[name].indexOf("https://") > -1 ?
            self.applicantData[name] :
            self.imgBaseUrl + self.applicantData[name];
          window.open(url, "_blank");
        } else {
          _tools.openTip(self, "预览链接有误，请稍后刷新重试！", "warning");
        }
      },
      // 删除
      downLoadFile(type) {
        let filename = ''
        let url =
          this.applicantData[type].indexOf("http://") > -1 ||
          this.applicantData[type].indexOf("https://") > -1 ?
          this.applicantData[type] :
          this.imgBaseUrl + this.applicantData[type];
        switch (type) {
          case 'eCert':
            filename = '电子版注册证';
            break;
          case 'pCert':
            filename = '纸质版注册证';
            break;
          case 'designSketch':
            filename = '图样效果图';
            break;
          case 'appEffect':
            filename = '应用效果图';
            break;
          default:
            break;
        }
        fetch(url)
          .then(response => response.blob()) // 获取Blob对象
          .then(blob => {
            const objectUrl = URL.createObjectURL(blob); // 创建可下载的URL
            const link = document.createElement('a'); // 创建a标签
            link.href = objectUrl;
            link.download = filename; // 设置下载的文件名
            document.body.appendChild(link); // 将a标签添加到DOM中
            link.click(); // 触发点击事件，开始下载
            document.body.removeChild(link); // 下载完成后移除a标签
          })
          .catch(error => console.error(error));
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
        }
        if (this.accountType == '2') {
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

    .box-postcode {
      display: flex;
      flex-direction: row;
      position: relative;

      .box-post-code {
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

      .fileFoot {
        font-size: 13px;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        color: #373737;
        line-height: 19px;
        cursor: pointer;
        margin-top: 8px;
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

  .el-radio-button__inner {
    background: #ff7200;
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