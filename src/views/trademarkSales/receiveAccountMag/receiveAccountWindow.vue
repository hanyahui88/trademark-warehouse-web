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
              <el-form-item class="formWrap" label="统一社会信用代码：" prop="idNumber">
                <el-input v-model="enterpriseForm.idNumber" placeholder="请输入15或18位的统一社会信用代码" maxlength="18"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item class="addMargin" label="联系人：" prop="contactName">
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
              <el-form-item class="addMargin" label="联系人电话：" prop="contactPhone">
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
        <el-form v-if="accountType == '2'" label-width="100px" label-position="left">
          <el-form-item class="addMargin" label="支付方式：">
            <div class="paymentMethod">
              <div @click="infoType='1'" :class="infoType=='1'?'PMActive':''">银行卡</div>
              <div @click="infoType='2'" :class="infoType=='2'?'PMActive':''">支付宝</div>
              <div @click="infoType='3'" :class="infoType=='3'?'PMActive':''">微信</div>
            </div>
          </el-form-item>
        </el-form>
        <el-form ref="accountInfo" v-if="infoType=='1'||accountType == '1'" :model="enterpriseForm" :rules="rules" label-width="100px" label-position="left">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="addMargin" :class="accountType=='1'?'redStar':''" label="开户银行：" :key="1" prop="bankName">
                <el-input v-model="enterpriseForm.bankName" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item class="addMargin" :class="accountType=='1'?'redStar':''" label="银行户号：" :key="2" prop="bankAccountNo">
                <el-input v-model="enterpriseForm.bankAccountNo" placeholder="请输入,15字以内" maxlength="15"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="addMargin" :class="accountType=='1'?'redStar':''" label="银行卡号：" :key="3" prop="bankCardNo">
                <el-input v-model="enterpriseForm.bankCardNo" placeholder="请输入，50字以内" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-form ref="accountInfo" v-if="infoType=='2'&&accountType == '2'" :key="imgKey" :model="enterpriseForm" :rules="rules" label-width="100px" label-position="left">
          <el-form-item class="addMargin" label="支付宝账号：" :key="1" prop="zfbName">
            <el-input v-model="enterpriseForm.zfbName" placeholder="请输入，50字以内" maxlength="50"></el-input>
          </el-form-item>
          <el-form-item class="formWrap addMargin" style="margin-bottom: 0;" label="支付宝收款码：" :key="2">
            <el-upload ref="zfbPC" v-show="!zfbPC" action="" :on-change="(file, fileList)=>onUploadChange(file, fileList, 'zfbPC')" :auto-upload="false"
              :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="zfbPC">
              <img class="file-img" :src="
                zfbPC.indexOf('http://') > -1 ||
                  zfbPC.indexOf('https://') > -1
                  ? zfbPC
                  : imgBaseUrl + zfbPC
              " alt="" v-if="zfbPC.indexOf('.pdf')==-1" />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('zfbPC')">查看</p>
                <p @click="downLoadFile('zfbPC')">下载</p>
                <p @click="againUpload('zfbPC')">重传</p>
              </div>
            </div>
          </el-form-item>
        </el-form>

        <el-form ref="accountInfo" v-if="infoType=='3'&&accountType == '2'" :key="imgKey" :model="enterpriseForm" :rules="rules" label-width="100px" label-position="left">
          <el-form-item class="formWrap addMargin" label="微信账号/姓名：" :key="1" prop="wxName">
            <el-input v-model="enterpriseForm.wxName" placeholder="请输入，50字以内" maxlength="50"></el-input>
          </el-form-item>
          <el-form-item style="margin-bottom: 0;" class="addMargin" label="微信收款码：" :key="2">
            <el-upload ref="wxPC" v-show="!wxPC" action="" :on-change="(file, fileList)=>onUploadChange(file, fileList, 'wxPC')" :auto-upload="false"
              :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="wxPC">
              <img class="file-img" :src="
                wxPC.indexOf('http://') > -1 ||
                  wxPC.indexOf('https://') > -1
                  ? wxPC
                  : imgBaseUrl + wxPC
              " alt="" v-if="wxPC.indexOf('.pdf')==-1" />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('wxPC')">查看</p>
                <p @click="downLoadFile('wxPC')">下载</p>
                <p @click="againUpload('wxPC')">重传</p>
              </div>
            </div>
          </el-form-item>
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
          <el-form ref="invoiceSet" class="invoSet" :model="invoiceSet" :rules="rules" label-width="102px"
            label-position="left">
            <el-form-item label="开票额度：" :key="1" prop="invoiceLimit">
              <el-input v-model="invoiceSet.invoiceLimit" placeholder="请输入，大于0的小数"
                @input="cleanNumberWithTwoDecimals(invoiceSet.invoiceLimit,'invoiceLimit')" maxlength="50">
              </el-input><span class="inputText">元</span>
            </el-form-item>
            <el-form-item label="税率：" :key="2" prop="taxRate">
              <el-input v-model="invoiceSet.taxRate" placeholder="大于0，最多支持两位小数"
                @input="cleanNumberWithTwoDecimals(invoiceSet.taxRate,'taxRate')"></el-input>
              <span class="inputText">%</span>
            </el-form-item>
            <el-form-item label="适用部门：" :key="3" prop="appDep">
              <el-select v-model="invoiceSet.appDep" filterable remote reserve-keyword multiple collapse-tags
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
        <el-button type="primary" v-preventReClick="2000" @click="save" :disabled="isDisabled">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    saveAttachment,
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import {
    addReceivingAccount,
    updateReceivingAccount,
    getDepartmentTree
  } from '@/apis/trademarkSales/consultMag';
  import { zyImgUpload } from '@/apis/common/common';
  import _validate from "@/utils/js/validate.js";
  import pdf from "@/assets/images/common/icon-pdf.png";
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
          bankAccountNo: '',
          bankCardNo: '',
          zfbName: '',
          wxName: '',
        },
        invoiceSet: {
          invoiceLimit: '',
          taxRate: '',
          appDep: [],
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
        infoType:'1',
        wxPC: '',
        zfbPC: '',
        imgBaseUrl: "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/",
        fileUrlMap:{},
        applicantData: {},
        imgKey: 1,
        informationType:[],
        pdf: pdf,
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
        this.invoiceSet = {
          ...this.checkRow
        }
        this.invoiceSet.invoiceLimit = this.checkRow.invoiceLimit / 100
        this.invoiceSet['appDep'] = []
        this.accountType = String(this.checkRow.type)
        this.balance = this.checkRow.invoiceLimit - this.checkRow.balance
        if(this.accountType==2){
          this.infoType = '1'
          this.$set(this.enterpriseForm, 'wxName', this.checkRow.wxAccount)
          this.$set(this.enterpriseForm, 'zfbName', this.checkRow.zfbAccount)
          this.wxPC = this.checkRow.wxPaymentCodeUrl
          this.zfbPC = this.checkRow.zfbPaymentCodeUrl

          this.applicantData['wxPC'] = this.checkRow.wxPaymentCodeUrl || '';
          this.applicantData['zfbPC'] = this.checkRow.zfbPaymentCodeUrl || '';
        }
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
          this.invoiceSet.appDep = this.checkRow.applicableDepartments.split(',')
        }
      },
      async depRemoteMethod(query) {
        this.bankNameLoading = true;
        await getDepartmentTree({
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
          invoiceLimit: '',
          taxRate: '',
          bankAccountNo: '',
          bankCardNo: '',
          appDep: '',
          zfbName: '',
          wxName: '',
        }
        this.invoiceSet = {
          invoiceLimit: '',
          taxRate: '',
          appDep: [],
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
      save () {
        if (this.enterpriseForm.invoiceSet < (this.balance / 100)) {
          this.$message.closeAll()
          this.$message.warning(`开票额度不能低于当前已用额度：${(this.balance / 100).toFixed(2)} 元`);
          return
        }
        if (this.invoiceSet.taxRate <= 0 && !(this.invoiceSet.taxRate == '')) {
          this.$message.closeAll()
          this.$message.warning('税费必须大于0，最多支持两位小数');
          return
        }
        this.$refs['enterpriseInfo'].validate(async (valid) => {
          if (valid) {
            this.$refs['accountInfo'].validate(async (valid) => {
              if (valid) {
                this.$refs['invoiceSet'].validate(async (valid) => {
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
          } else {
            return false;
          }
        });
      },
      checkPayEmpty(){
        if(
          // 银行卡
          (this.enterpriseForm.bankName.trim().length>0&&this.enterpriseForm.bankAccountNo.trim().length>0&&this.enterpriseForm.bankCardNo.trim().length>0)||
          // 支付宝
          (this.enterpriseForm.zfbName.trim().length>0&&this.zfbPC.trim().length>0)||
          // 微信
          (this.enterpriseForm.wxName.trim().length>0&&this.wxPC.trim().length>0)
        ){
          if(this.enterpriseForm.bankName.trim().length>0&&this.enterpriseForm.bankAccountNo.trim().length>0&&this.enterpriseForm.bankCardNo.trim().length>0){
            this.informationType.push('1')
          }
          if(this.enterpriseForm.zfbName.trim().length>0&&this.zfbPC.trim().length>0){
            this.informationType.push('2')
          }
          if(this.enterpriseForm.wxName.trim().length>0&&this.wxPC.trim().length>0){
            this.informationType.push('3')
          }
          return false
        }else{
          return true
        }
      },
      async updateReceivingAccount() {
        let params = {}
        Object.assign(params, this.invoiceSet)
        Object.assign(params, this.enterpriseForm)
        params['invoiceLimit'] *= 100
        params['type'] = this.accountType
        params['applicableDepartments'] = this.invoiceSet.appDep?this.invoiceSet.appDep.join(','):''
        if(this.accountType == '2'){
          if(this.checkPayEmpty()){
            this.$message.closeAll()
            this.$message.warning('请至少填写完整一种收款方式');
            return
          }
          params['zfbAccount'] = this.enterpriseForm.zfbName
          params['zfbPaymentCodeUrl'] = this.zfbPC
          params['wxAccount'] = this.enterpriseForm.wxName
          params['wxPaymentCodeUrl'] = this.wxPC
          params['informationType'] = [...new Set(this.informationType)].join(',')
        }else if(this.accountType == '1'){
          if(this.enterpriseForm.bankName.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写开户银行内容');
            return
          }else if(this.enterpriseForm.bankAccountNo.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写银行户号内容');
            return
          }else if(this.enterpriseForm.bankCardNo.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写银行卡号内容');
            return
          }
        }
        delete params.appDep
        await updateReceivingAccount(params).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
      },
      async addReceivingAccount() {
        let params = {}
        Object.assign(params, this.invoiceSet)
        Object.assign(params, this.enterpriseForm)
        params['invoiceLimit'] *= 100
        params['type'] = this.accountType
        params['applicableDepartments'] = this.invoiceSet.appDep?this.invoiceSet.appDep.join(','):''
        if(this.accountType == '2'){
          if(this.checkPayEmpty()){
            this.$message.closeAll()
            this.$message.warning('请至少填写完整一种收款方式');
            return
          }
          params['zfbAccount'] = this.enterpriseForm.zfbName
          params['zfbPaymentCodeUrl'] = this.zfbPC
          params['wxAccount'] = this.enterpriseForm.wxName
          params['wxPaymentCodeUrl'] = this.wxPC
          params['informationType'] = [...new Set(this.informationType)].join(',')
        }else if(this.accountType == '1'){
          if(this.enterpriseForm.bankName.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写开户银行内容');
            return
          }else if(this.enterpriseForm.bankAccountNo.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写银行户号内容');
            return
          }else if(this.enterpriseForm.bankCardNo.trim().length==0){
            this.$message.closeAll()
            this.$message.warning('请填写银行卡号内容');
            return
          }
        }
        delete params.appDep
        await addReceivingAccount(params).then(res => {
          if (res.success) {
            this.$message.success('操作成功');
            this.windowClose()
          }
        })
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
      handleFileUrl(file, name){
        let url = 'zhongyuan/';
        let fMap = new Map([
          ['wxPC', 'wx_paymentcode/'],
          ['zfbPC', 'zfb_paymentcode/'],
        ]);
        url = url + 'payment_code/' + fMap.get(name) + new Date().getTime() + Math.round(Math.random()*100) + file.name;
        return url.replace(/\s+/g,"_");
      },
      async onUploadChange(file, fileList, name){
        let fileUrl = this.handleFileUrl(file, name);
        let res = await this.uploadFile(file, fileUrl);
        if(name == 'zfbPC'){
          this.fileUrlMap['zfb'] = res.data
          this.applicantData[name] = res.data
          this.zfbPC = res.data
        }
        if(name == 'wxPC'){
          this.fileUrlMap['wx'] = res.data
          this.applicantData[name] = res.data
          this.wxPC = res.data
        }
        this.imgKey++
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
      // 下载
      downLoadFile(type) {
        let filename = ''
        let url =
          this.applicantData[type] && this.applicantData[type].indexOf("http://") > -1 ||
          this.applicantData[type] && this.applicantData[type].indexOf("https://") > -1 ?
          this.applicantData[type] :
          this.imgBaseUrl + this.applicantData[type];
        switch (type) {
          case 'wxPC':
            filename = '微信收款码';
            break;
          case 'zfbPC':
            filename = '支付宝收款码';
            break;
          default:
            break;
        }
        let httpsUrl = url.replace('http://', 'https://')
        fetch(httpsUrl)
          .then(response => response.blob())
          .then(blob => {
            const extension = url.split('.').pop().split(/\#|\?/)[0];
            filename = `${filename}.${extension}`; // 例如 "黑白图.jpg"
            const objectUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = objectUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          })
          .catch(error => console.error(error));
      },
      // 重新上传
      againUpload(name) {
        let self = this;
        self.$refs[name].$children[0].$refs.input.click();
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
    ::v-deep .redStar::before {
      content: "*";
      display: inline-block;
      clear: both;
      position: absolute;
      top: 13px;
      color: #F56C6C;
    }
    ::v-deep .paymentMethod div{
      display: inline-block;
      text-align: center;
      width: 80px;
      height: 34px;
      line-height: 34px;
      font-size: 13px;
      color: #666666;
      font-weight: normal;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #DDDDDD;
      box-sizing: border-box;
      margin-right: 8px;
      cursor: pointer;
    }
    ::v-deep .paymentMethod div:hover{
      color: #FF7200;
    }
    ::v-deep .paymentMethod .PMActive{
      border: 1px solid #FF7200;
      color: #FF7200;
    }
    ::v-deep .formWrap .el-form-item__label {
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
    .upload-item {
      width: 94px;
      height: 94px;
      background: #FFFFFF;
    }

    .upload-hover {
      display: inline-flex;
      justify-content: center;
      align-items: center;

      .file-img {
        width: 94px;
        height: 94px;
        background: #FFFFFF;
        object-fit: contain;
      }

      .upload-hove-loading {
        width: 94px;
        height: 94px;
      }
    }

    .upload-item {
      width: 100px;
      height: 120px;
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
          width: 100px;
          height: 120px;
          object-fit: contain;
        }

        .upload-hove-loading {
          position: absolute;
          top: 0;
          left: 0;
          width: 100px;
          height: 120px;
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
            font-size: 12px;
            line-height: 22px;
            border: 1px solid #fff;
            border-radius: 2px;
            margin: 2px 0;
            cursor: pointer;
          }
        }

        &:hover {
          .upload-hove-loading {
            display: flex;
          }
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