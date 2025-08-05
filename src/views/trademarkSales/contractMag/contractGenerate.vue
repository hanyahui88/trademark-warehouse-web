<template>
  <div id="contractGenerate" v-loading="homeLoading">
    <div class="brandWra commonWrapper">
      <div class="commonTitle">转让商标信息</div>
      <div class="brandList">
        <div class="brandItem" v-for="(dto, index) in showDtoList" :key="index">
          <div class="tmNameWra">
            <span class="tmName">{{dto.tmName}}</span>
            <span class="applicant">{{dto.applicant}}</span>
          </div>
          <div class="brandInfo">
            <div class="brandImg">
              <img v-if="dto.logo" :src="dto.logo" alt="" />
              <div v-else style="color: #ccc;font-size: 12px;width: 80px;line-height: 80px;text-align: center;">
                - 暂无图样 -
              </div>
            </div>
            <div class="brandDetail">
              <div class="brandDetailItem" v-for="(item,idx) in dto.tmInfoList" :key="idx">
                <div class="clsReg"> {{item.intClsName || '03类-日化用品'}} </div>
                <p>{{item.statusName}} - <span class="regNo" @click="goBrandInfo(item)">{{ item.regNo }}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="brandTotal">
        <span class="total">
          交易总额：
          <el-input v-model="totalPrice" class="totalIpt" :disabled="payType==1 && firstChargeChecked == 1 || payType==2 && firstChargeChecked == 1 && finalChargeChecked == 1 || flow2State > 50" placeholder="请输入交易总额"></el-input> 
          <span class="unit"> 元</span></span>
        <el-checkbox v-model="notarizationType" :disabled="flow2State > 30" class="noNotarization">包公证</el-checkbox>
        <el-checkbox v-model="taxationType" :disabled="flow2State > 40" class="noNotarization">包税费</el-checkbox>
        <el-checkbox v-model="transferFeeType" :disabled="flow2State > 40" class="noNotarization">包转让费</el-checkbox>
      </div>
    </div>
    <div class="payTypeWra commonWrapper">
      <div class="commonTitle">
        <span>付款方式</span>
        <div class="editOpts" v-if="!(payType==1 && firstChargeChecked == 1 || payType==2 && firstChargeChecked == 1 && finalChargeChecked == 1 || flow2State > 50)">
          <span v-show="!payTypeEdited" class="editPay" @click="payTypeEdited = true">
            <img src="@/assets/images/tradeMarkSales/edit.png" alt="" /> 编辑
          </span>
          <span v-show="payTypeEdited" class="savePay" @click="savePayInfo()">保存</span>
        </div>
      </div>
      <div class="payType">
        <el-radio-group v-model="payType" :disabled="payType==1 && firstChargeChecked == 1 || payType==2 && firstChargeChecked == 1 || flow2State > 50" class="ptRadio" size="small" @change="handlePayChange">
          <el-radio-button :label="1">一次性全款</el-radio-button>
          <el-radio-button :label="2">分批首尾款</el-radio-button>
        </el-radio-group>
      </div>
      <div class="pay-info-bottom">
        <div class="pay-item">
          签订合同
          <span v-if="!payTypeEdited">
            <strong>{{ buyerPayTypeInfo.buyerSignedDay }}</strong>
          </span>
          <span v-else>
            <el-input
              v-model="buyerPayTypeInfo.buyerSignedDay"
              size="mini"
              class="input-date"
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </span>
          个工作日内，受让方支付<span style="margin-right: 3px;" v-if="payTypeEdited">{{ payType==1?"全款":"首款" }}</span>
          <span v-if="!payTypeEdited">
            <strong>{{ payType==1?"全款":"首款" }} {{ payType==1 ? totalPrice : buyerPayTypeInfo.buyerFirstCharge }}</strong>
          </span>
          <span v-else>
            <el-input
              v-if="payType==1"
              v-model="totalPrice"
              size="mini"
              class="input-pay"
              readonly
            ></el-input>
            <el-input
              v-if="payType!=1"
              v-model="buyerPayTypeInfo.buyerFirstCharge"
              :disabled="payType==2 && firstChargeChecked == 1"
              size="mini"
              class="input-pay"
            ></el-input>
          </span>
          元， 到款
          <span v-if="!payTypeEdited">
            <strong>{{ buyerPayTypeInfo.buyerPaymentDay }}</strong>
          </span>
          <span v-else>
            <el-input
              v-model="buyerPayTypeInfo.buyerPaymentDay"
              size="mini"
              class="input-date"
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </span>
          个工作日内，平台方提供材料
        </div>
        <div class="pay-item" v-if="payType==2">
          受让方收取文件
          <span v-if="!payTypeEdited">
            <strong>{{ buyerPayTypeInfo.buyerReceivedFileDay }}</strong>
          </span>
          <span v-else>
            <el-input
              v-model="buyerPayTypeInfo.buyerReceivedFileDay"
              size="mini"
              class="input-date"
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </span>
          个工作日内，支付 <span v-if="payTypeEdited">尾款</span>
          <span v-if="!payTypeEdited">
            <strong>尾款 {{ buyerPayTypeInfo.buyerFinalCharge }}</strong>
          </span>
          <span v-else>
            <el-input
              v-model="buyerPayTypeInfo.buyerFinalCharge"
              size="mini"
              class="input-pay"
            ></el-input>
          </span>
          元
        </div>
      </div>
    </div>
    <div class="receiveWra commonWrapper">
      <div class="commonTitle">签约收款主体</div>
      <div class="receiveRadio">
        <el-radio-group v-model="signedPaymentType" :disabled="payType==1 && firstChargeChecked == 1 || payType==2 && firstChargeChecked == 1 || flow2State > 50" class="ptRadio" size="small"> <!-- @change="changeSpt" -->>
          <el-radio-button label="1">企业签约企业收款</el-radio-button>
          <el-radio-button label="2">企业签约个人收款</el-radio-button>
        </el-radio-group>
      </div>
      <div class="receiveCon" v-if="signedPaymentType == 1">
        <el-select v-model="receiveIdStr1" size="small" :disabled="flow2State > 30" class="receiveSel" filterable placeholder="请选择收款主体" @change="changeReceiveType(1)">
          <el-option
            v-for="item in receiveCompanyTypeList"
            :key="item.idStr"
            :label="item.name"
            :value="item.idStr"
          ></el-option>
        </el-select>
        <div class="receiveInfo" v-if="receiveIdStr1">
          <img src="@/assets/images/tradeMarkSales/icon-re-tip.png" alt="" />本季度(截止{{ endTime }})剩余可开票余额为 <span> {{ invoiceAmount }}</span>元
        </div>
      </div>
      <div v-if="signedPaymentType == 2">
        <div class="receiveCon" >
          <div class="label">签约主体：</div>
          <el-select v-model="signingIdStr" size="small" :disabled="flow2State > 30" class="receiveSel" filterable placeholder="请选择签约主体">
            <el-option
              v-for="item in receiveCompanyTypeList"
              :key="item.idStr"
              :label="item.name"
              :value="item.idStr"
            ></el-option>
          </el-select>
        </div>
        <div class="receiveCon" >
          <div class="label">收款主体：</div>
          <el-select v-model="receiveIdStr2" size="small" :disabled="flow2State > 30" class="receiveSel" filterable placeholder="请选择收款主体" @change="changeReceiveType(2)">
            <el-option
              v-for="item in receivePersonalTypeList"
              :key="item.idStr"
              :label="item.name"
              :value="item.idStr"
            ></el-option>
          </el-select>
          <el-select v-model="personCardType" size="small" :disabled="flow2State > 30" class="receiveSel" filterable placeholder="请选择个人主体账号">
            <el-option
              v-for="item in personCardTypeOpts"
              :key="item.idStr"
              :label="item.name"
              :value="item.idStr"
            ></el-option>
          </el-select>
        </div>
      </div>
    </div>
    <div class="transferWra commonWrapper">
      <div class="commonTitle">买方信息</div>
      <el-form
        ref="buyerInfo"
        :model="buyerInfo"
        :rules="buyerRules"
        label-width="80px"
        class="demo-buyerInfo"
        :disabled="flow2State > 40"
      >
        <el-form-item
          label="买方资质"
          class="transferItem"
          prop="sr_type"
        >
          <el-radio-group
            v-model="buyerInfo.sr_type"
            size="small"
            @change="changeBuyerQua"
          >
            <el-radio-button label="1">
              企业
            </el-radio-button>
            <el-radio-button label="0">
              个人
            </el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='1'"
          label="企业名称"
          prop="sr_applicantName"
          class="transferItem copyRight"
        >
          <!-- <el-input
            v-if="showBuyerInfoInput"
            v-model="buyerInfo.sr_applicantName"
            placeholder="请输入企业完整名称"
            size="small"
          ></el-input> -->
          <el-select
            ref="buyerInfo1"
            v-model="buyerInfo.sr_applicantName"
            class="srNameInfo"
            size="small"
            filterable
            remote
            placeholder="请输入企业完整名称"
            no-data-text="亲~ 暂无相关数据，请重试..."
            :remote-method="(query) => handleRemoteSearch(query,2)"
            @focus="(query) => handleRemoteSearch(buyerInfo.sr_applicantName,2)"
            
          >
          <!-- @blur="(query) => handleSelectBlur(2,1)" -->
            <el-option
              v-for="item in srListOpts"
              :key="item.creditNo+'_'+Math.random().toFixed(6)"
              style="width: 430px;"
              :label="item.name"
              :value="item.name"
              
            >
              <div class="optionInfo" @click="changeOptItem(item)">
                <span v-if="item.sourceFrom" :class="item.sourceFrom=='客户管理'? 'kh' : 'gs'" class="infoLeft">{{ item.sourceFrom }}</span>
                <span class="infoRight">{{ item.name }}</span>
              </div>
            </el-option>
          </el-select>
          <!-- <el-tooltip
            style="margin-left: 12px"
            :content="showBuyerInfoInput?'手动输入':'下拉选择'"
            placement="top"
          >
            <el-switch
              v-model="showBuyerInfoInput"
            ></el-switch>
          </el-tooltip> -->
          <span
            class="cpyBtn"
            @click="copyVal(buyerInfo.sr_applicantName)"
          >复制</span>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='1'"
          label="信用代码"
          prop="sr_idCard"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_idCard"
            maxlength="18"
            placeholder="请输入营业执照上的统一信用代码"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='1'"
          label="企业地址"
          prop="sr_address"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_address"
            placeholder="请输入营业执照上的详细地址"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='1'"
          label="联系人名"
          prop="sr_contactName"
          class="transferItem"
        >
          <span slot="label">
            <span style="color:red">*</span> 联系人名
          </span>
          <el-input
            v-model="buyerInfo.sr_contactName"
            placeholder="请输入营业执照上的详细地址企业联系人姓名"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='0'"
          label="个人姓名"
          prop="sr_applicantName"
          class="transferItem copyRight"
        >
          <!-- <el-input
            v-if="showBuyerInfoInput"
            v-model="buyerInfo.sr_applicantName"
            placeholder="请输入个人姓名"
            size="small"
          ></el-input> -->
          <el-select
            ref="buyerInfo0"
            v-model="buyerInfo.sr_applicantName"
            class="srNameInfo"
            size="small"
            filterable
            remote
            placeholder="请输入个人姓名"
            no-data-text="亲~ 暂无相关数据，请重试..."
            :remote-method="(query) => handleRemoteSearch(query,2)"
            @focus="(query) => handleRemoteSearch(buyerInfo.sr_applicantName,2)"
            
          >
          <!-- @blur="(query) => handleSelectBlur(2,0)" -->
            <el-option
              v-for="item in srListOpts"
              :key="item.creditNo+'_'+Math.random().toFixed(6)"
              style="width: 430px;"
              :label="item.name"
              :value="item.name"
              
            >
              <div class="optionInfo" @click="changeOptItem(item)">
                <span v-if="item.sourceFrom" :class="item.sourceFrom=='客户管理'? 'kh' : 'gs'" class="infoLeft">{{ item.sourceFrom }}</span>
                <span class="infoRight">{{ item.name }}</span>
              </div>
            </el-option>
          </el-select>
          <!-- <el-tooltip
            style="margin-left: 12px"
            :content="showBuyerInfoInput?'手动输入':'下拉选择'"
            placement="top"
          >
            <el-switch
              v-model="showBuyerInfoInput"
            ></el-switch>
          </el-tooltip> -->
          <span
            class="cpyBtn"
            @click="copyVal(buyerInfo.sr_applicantName)"
          >复制</span>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='0'"
          label="身份证号"
          prop="sr_idCard"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_idCard"
            maxlength="18"
            placeholder="请输入身份证号"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='0'"
          label="联系地址"
          prop="sr_address"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_address"
            placeholder="请输入联系地址"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="联系手机"
          prop="sr_phone"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_phone"
            maxlength="11"
            placeholder="请输入联系人手机号"
            size="small"
          ></el-input>
        </el-form-item>
      </el-form>
    </div>


    <div class="optFooter">

      <el-button class="goBack" @click="goBack()">返回</el-button>
      <el-button class="optBtn" v-preventReClick="2000" @click="handleGenerateContract()">保存合同配置</el-button>
    </div>

    <el-dialog v-dialogDrag :visible.sync="showContractTmpDiaVisible" width="420px" top="20vh"
      title="交易合同模板选择" :show-close="true" :append-to-body="false"
      :close-on-click-modal="false" class="contractTmpDia" @close="handleCloseContractTmpDia">
      <div class="dialogContent">
        <div class="tmpWra">
          <div class="crtLabel">合同模板</div>
          <div class="crtCon">
            <el-radio-group v-model="curContractProperty">
              <el-radio v-for="(item) in tmpList" :label="item.dictValue" :key="item.dictValue">{{item.dictLabel}}</el-radio>
            </el-radio-group>
          </div>
        </div>
        <div class="tmpWra">
          <div class="crtLabel"></div>
          <div v-if="curContractProperty" class="tip">说明：{{ curContractProperty==1?'使用公司内部标准的交易合同，系统会帮您自动填充合同内容':'使用对方提供的交易合同，线下沟通确认合同内容' }}</div>
        </div>
        <div class="footer">
          <div>
            <el-button class="btn" size="small" type="plain" @click="handleCloseContractTmpDia()">取消</el-button>
            <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSaveContractTmpDia()">确认</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <el-dialog v-dialogDrag :visible.sync="showTipDiaVisible" width="420px" top="20vh"
      title="提示" :show-close="true" :append-to-body="false"
      :close-on-click-modal="false" class="contractTmpDia" @close="handleCloseContractTmpDia">
      <div class="dialogContent">
        <div class="tipInfo">该客户联系人手机号有其他人在跟进，请知晓。</div>
        <div class="footer">
          <div>
            <el-button class="btn" size="small" type="plain" style="width: 120px;" @click="showTipDiaVisible = false">取消</el-button>
            <el-button class="btn" size="small" type="primary" style="width: 120px;" v-preventReClick="2000" @click="continueSaveContract()">继续生成合同</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <contract-gen-preview-dia :show-visible="contractPreviewDiaVisible" :contract-no="contractNo" @closeDialog="closeDialog" @updateSuccess="updateSuccess"></contract-gen-preview-dia>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import pdf from "@/assets/images/common/icon-pdf.png";
  import { sysDict } from '@/apis/common/common';
  import {
    queryContractInfo, updatePayInfo, getHistoricalSearch, saveHistoricalSearch, getSaleCustomerPage,queryCompanyByKeyword, getReceivingPageByName,
     updateContract, saveOrUpdateClientBuyer, checkCustomerPhone
  } from '@/apis/trademarkSales/contractMag';
  import { mapState } from 'vuex';
  import ContractGenPreviewDia from './components/contractGenPreviewDia.vue';
  export default {
    data() {
      return {
        homeLoading: false,
        baseQueryParams: {
          appKey: 'quandashi4106565062',
          signMethod: 'md5',
          inputType: 1,
          v: '1.0',
          executor: "140fcf1dfb9b6368d33e1d16d14fcad3",
          inputType: 1,
          format: 'json'
        },
        contractNo: '',
        orderNo: '',
        actType: '',
        optType: '',

        totalPrice: 0,
        showDtoList: [],

        notarizationType: true,
        taxationType: true,
        transferFeeType: true,

        handleType: '',
        payTypeEdited: false,

        payType: '',
        firstChargeChecked: 0,
        finalChargeChecked: 0,
        flow2State: 0,

        isFirstTogglePay: false,
        isEditPayment:true,//付款到款方式是否存在编辑按钮
        buyerPayTypeInfo: {
          buyerSignedDay: 3,
          buyerPaymentDay: 3,
          buyerReceivedFileDay: 3,
          buyerFirstCharge: 8,
          buyerFinalCharge: 0,
        },

        signedPaymentType: 1,
        receiveIdStr1: '',
        receiveIdStr2: '',
        signingIdStr: '',
        receiveCompanyTypeList: [],
        receivePersonalTypeList: [],
        personCardType: 1, // 1银行卡 2支付宝 3微信
        personCardTypeOpts: [{name: '银行卡', idStr: 1},{name: '支付宝', idStr: 2},{name: '微信', idStr: 3}],
        endTime: '',
        invoiceAmount: '',

        showBuyerInfoInput: true,
        // 买方信息
        buyerInfo: {
          sr_type: '1',
          sr_applicantName: '',
          sr_idCard: '',
          sr_address: '',
          sr_contactName: '',
          sr_phone: '',
        },
        buyerRules: {
          sr_applicantName: [
            { required: true, message: '买方企业/个人名称不能为空', trigger: 'blur' }
          ],
          sr_idCard: [
            { required: true, message: '买方信用代码/身份证号不能为空' }
          ],
          sr_address: [
            { required: true, message: '买方企业地址不能为空', trigger: 'blur' }
          ],
          // sr_contactName: [
          //   { required: true, message: '买方联系人名不能为空' }
          // ],
          sr_phone: [
            { required: true, message: '买方联系电话填写不正确', trigger: 'blur' }
          ],
        },
        srListOpts: [],

        contractPreviewDiaVisible: false,

        showContractTmpDiaVisible: false,
        curContractProperty: 1,
        contractProperty: 1,
        tmpList: [{dictLabel: '使用自有合同',dictValue: 1},{dictLabel: '使用对方合同',dictValue: 2}],

        showTipDiaVisible: false,
      };
    },
    mounted() {
      this.contractNo = this.$route.query.contractNo;
      this.actType = this.$route.query.type;
      this.handleReceiveRemoteSearch(1);
      this.handleReceiveRemoteSearch(2);
      setTimeout(() => {
        this.getContractInfo();
      }, 500);
    },
    components: {
      ContractGenPreviewDia
    },
    computed: {
      ...mapState('userInfo', {
        roleDepartmentId: state => state.roleDepartmentId,
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    watch: {
      totalPrice:{
        handler(val){
          this.$nextTick(()=>{
            this.totalPrice = this.totalPrice.toString().replace(/[^0-9]/g, '');
            // this.buyerPayTypeInfo.buyerFirstCharge = this.payType==2 && this.firstChargeChecked == 1 ? this.buyerPayTypeInfo.buyerFirstCharge :this.totalPrice / 2;
            // this.buyerPayTypeInfo.buyerFinalCharge = this.payType==2 && this.firstChargeChecked == 1 ? Number(val) - this.buyerPayTypeInfo.buyerFirstCharge : this.totalPrice / 2;
            this.buyerPayTypeInfo.buyerFirstCharge = this.buyerPayTypeInfo.buyerFirstCharge > 0 ? this.buyerPayTypeInfo.buyerFirstCharge :this.totalPrice / 2;
            this.buyerPayTypeInfo.buyerFinalCharge = Number(val) - this.buyerPayTypeInfo.buyerFirstCharge;
            sessionStorage.setItem('deepCloneFirstBuy',JSON.parse(JSON.stringify(this.buyerPayTypeInfo)).buyerFirstCharge)
          })
          
        },
        immediate: true,
      },
      // 到付款方式计算监听
      'buyerPayTypeInfo.buyerFirstCharge': {
        handler(newVal){
          if(this.handleType=='assign' || this.payType==2 && this.firstChargeChecked == 1){return}
          var totalPrice = +this.totalPrice;
          newVal = newVal.toString().match(/^\d{0,9}(\.\d{0,2})?/)[0];
          if(newVal >= totalPrice){
            this.buyerPayTypeInfo.buyerFirstCharge = totalPrice;
          }
          this.$nextTick(()=>{
            this.buyerPayTypeInfo.buyerFinalCharge = newVal >= totalPrice ? 0 : totalPrice - newVal;
            sessionStorage.setItem('deepCloneFirstBuy',this.buyerPayTypeInfo.buyerFirstCharge)
          })
          
        },
        sync: true,
      },
      'buyerPayTypeInfo.buyerFinalCharge': {
        handler(newVal){
          if(this.handleType=='assign'){return}
          var totalPrice = +this.totalPrice;
          newVal = newVal.toString().match(/^\d{0,9}(\.\d{0,2})?/)[0];
          this.$nextTick(()=>{
            if(newVal >= totalPrice){
              this.buyerPayTypeInfo.buyerFinalCharge = totalPrice;
            }
            this.buyerPayTypeInfo.buyerFirstCharge = this.payType==2 && this.firstChargeChecked == 1 ? this.buyerPayTypeInfo.buyerFirstCharge : (newVal >= totalPrice ? 0 : totalPrice - newVal);
            sessionStorage.setItem('deepCloneFirstBuy',this.buyerPayTypeInfo.buyerFirstCharge)
          })
          
        },
        sync: true,
      },
    },
    methods: {
      getContractInfo(){
        var that = this;
        that.homeLoading = true;
        queryContractInfo({contractNo: that.contractNo}).then(res=>{
          that.homeLoading = false;
          if(res.code=='00000'){
            that.$nextTick(()=>{
              that.handleType = 'assign'
              setTimeout(() => {
                that.handleType = 'init'
              }, 2000);
            })
            let dataInfo = res.data;

            that.contractProperty = dataInfo.contract.contractProperty;
            that.orderNo = dataInfo.contract.orderNo;
            that.curContractProperty = dataInfo.contract.contractProperty ? dataInfo.contract.contractProperty : 1;

            that.totalPrice = dataInfo.contract.buyerTotal / 100;
            that.payType = dataInfo.contract.payType;
            that.firstChargeChecked = dataInfo.contract.firstChargeChecked;
            that.finalChargeChecked = dataInfo.contract.finalChargeChecked;
            that.flow2State = dataInfo.contract.flow2State;

            that.notarizationType = dataInfo.contract.notarizationType == 1 ? true : false;
            that.taxationType = dataInfo.contract.taxationType == 1 ? true : false;
            that.transferFeeType = dataInfo.contract.transferFeeType == 1 ? true : false;
            that.showDtoList = dataInfo.contract.showDtoList;

            let payInfo = dataInfo.contract && dataInfo.contract.payInfo ? JSON.parse(dataInfo.contract.payInfo) : null;
            this.buyerPayTypeInfo = {
              buyerSignedDay: payInfo && payInfo.buyerSignedDay ? payInfo.buyerSignedDay : 3 ,
              buyerPaymentDay: payInfo && payInfo.buyerPaymentDay ? payInfo.buyerPaymentDay : 3,
              buyerReceivedFileDay: payInfo && payInfo.buyerReceivedFileDay ? payInfo.buyerReceivedFileDay : 3,
              buyerFirstCharge: payInfo && payInfo.buyerFirstCharge ? payInfo.buyerFirstCharge / 100 : 0,
              buyerFinalCharge: payInfo && payInfo.buyerFinalCharge ? payInfo.buyerFinalCharge / 100 : 0,
            };

            this.signedPaymentType = dataInfo.contract.signedPaymentType;
            this.receiveIdStr1 = this.signedPaymentType==1 ? dataInfo.contract.receiveIdStr : '';
            this.receiveIdStr2 = this.signedPaymentType==2 ? dataInfo.contract.receiveIdStr : '';
            this.signingIdStr = dataInfo.contract.signingIdStr || '';
            this.personCardType = dataInfo.contract.personCardType || '';
            this.endTime = dataInfo.contract.endTime ? dataInfo.contract.endTime : '';
            this.invoiceAmount = dataInfo.contract.invoiceAmount ? dataInfo.contract.invoiceAmount / 100 : 0;

            if(this.signedPaymentType == 1){
              this.personCardTypeOpts = [{name: '银行卡', idStr: 1},{name: '支付宝', idStr: 2},{name: '微信', idStr: 3}];
            } else {
              const selectedOption = this.receivePersonalTypeList.find(option => option.idStr == this.receiveIdStr2);
              this.personCardTypeOpts = [];
              let informationTypeArr = selectedOption.informationType && selectedOption.informationType.split(',');
              informationTypeArr.forEach(item=>{
                that.personCardTypeOpts.push({name: item == 1 ? '银行卡' : item == 2 ? '支付宝' : '微信', idStr: +item})
              })
            }
            // 买方信息
            if(dataInfo.buyer){
              let buyer = dataInfo.buyer;
              this.buyerInfo = {
                sr_type: buyer.ownerType,
                sr_applicantName: buyer.name,
                sr_idCard: buyer.idCard,
                sr_address: buyer.address,
                sr_contactName: buyer.contactName,
                sr_phone: buyer.contactTel,
              }
            } else {
              this.buyerInfo = {
                sr_type: '1',
                sr_applicantName: '',
                sr_idCard: '',
                sr_address: '',
                sr_contactName: '',
                sr_phone: '',
              }
            }
          }
        })
      },
      handlePayChange(val){
        // if(this.isFirstTogglePay){
        //   this.isFirstTogglePay = false;
        //   if(val==1){
        //     this.buyerPayTypeInfo.buyerFirstCharge = this.totalPrice;
        //     this.buyerPayTypeInfo.buyerFinalCharge = 0;
        //   } else {
        //     this.buyerPayTypeInfo.buyerFirstCharge = this.totalPrice / 2;
        //     this.buyerPayTypeInfo.buyerFinalCharge = this.totalPrice / 2;
        //     // sessionStorage.setItem('deepCloneFirstBuy',JSON.parse(JSON.stringify(this.buyerPayTypeInfo)).buyerFirstCharge)
        //   }
        // } else {
        //   if(val==1){
        //     this.buyerPayTypeInfo.buyerFirstCharge = this.totalPrice;
        //     this.buyerPayTypeInfo.buyerFinalCharge = 0;
        //   } else {
        //     this.buyerPayTypeInfo.buyerFirstCharge = sessionStorage.getItem('deepCloneFirstBuy');
        //     this.buyerPayTypeInfo.buyerFinalCharge = this.totalPrice - this.buyerPayTypeInfo.buyerFirstCharge;
        //   }
        // }
      },
      savePayInfo(){
        var _this = this;
        if(this.contractNo==''){
          this.$message.warning('合同编号不能为空');
          return
        }
        if (_this.payType == 2) {
          if (+_this.buyerPayTypeInfo.buyerFirstCharge + +_this.buyerPayTypeInfo.buyerFinalCharge != +_this.totalPrice) {
            this.$message.warning('受让方到款首款尾款相加必须等于交易总额');
            return;
          }
        }
        this.payTypeEdited = false;
        // let params = {
        //   contractNo: this.contractNo,
        //   payType: this.payType,
        //   buyerFirstCharge: this.payType==1 ? this.totalPrice : this.buyerPayTypeInfo.buyerFirstCharge ,
        //   buyerFinalCharge: this.payType==1 ? 0 : this.buyerPayTypeInfo.buyerFinalCharge ,
        //   buyerReceivedFileDay: this.payType==1 ? 0 : this.buyerPayTypeInfo.buyerReceivedFileDay,
        //   buyerPaymentDay: this.buyerPayTypeInfo.buyerPaymentDay,
        //   buyerSignedDay: this.buyerPayTypeInfo.buyerSignedDay,
        // }
        
        // this.homeLoading = true;
        // updatePayInfo(params).then(res=>{
        //   this.homeLoading = false;
        //   if(res.code==='00000'){
        //     this.payTypeEdited = false;
        //     this.$message.success('操作成功');
        //   }
        // })
      },
      handleReceiveRemoteSearch(type){
        if(type == 1){
          this.receiveCompanyTypeList = [];
          getReceivingPageByName({ departmentId: this.roleDepartmentId, pageNo: 1, pageSize: 200,type:type }).then(res=>{
            this.receiveCompanyTypeList = res.data.records || [];
          })
        }
        if(type == 2){
          this.receivePersonalTypeList = [];
          getReceivingPageByName({ departmentId: this.roleDepartmentId, pageNo: 1, pageSize: 200,type:type }).then(res=>{
            this.receivePersonalTypeList = res.data.records || [];
          })
        }
      },
      changeSpt(){
        this.signingIdStr = '';
        
        this.personCardType = 1;
        this.personCardTypeOpts = [{name: '银行卡', idStr: 1},{name: '支付宝', idStr: 2},{name: '微信', idStr: 3}];
      },
      changeReceiveType(type){
        var that = this;
        if(type==1){
          const selectedOption = this.receiveCompanyTypeList.find(option => option.idStr == this.receiveIdStr1);
          that.endTime = selectedOption.quarterDate;
          that.invoiceAmount = selectedOption.balance / 100;
        } else if(type == 2){
          const selectedOption = this.receivePersonalTypeList.find(option => option.idStr == this.receiveIdStr2);
          this.personCardTypeOpts = [];
          let informationTypeArr = selectedOption.informationType && selectedOption.informationType.split(',');
          informationTypeArr.forEach(item=>{
            that.personCardTypeOpts.push({name: item == 1 ? '银行卡' : item == 2 ? '支付宝' : '微信', idStr: +item})
          })
          that.personCardType = that.personCardTypeOpts[0].idStr;
        }
        
      },
      changeBuyerQua(){
        this.$refs['buyerInfo'].clearValidate();
      },

      goBrandInfo(curBrand) {
        let brandInfoPage = `${location.protocol}//${location.host}/trademarkDetails?regNo=${curBrand && curBrand.regNo}&intCls=${curBrand && curBrand.intCls}&satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}`;
        window.open(brandInfoPage, '_blank', 'width=1200, height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
      },

      // 模拟远程搜索
      handleRemoteSearch(query,type){
        this.getCustomerList(query,type);
      },
      // 获取客户信息
      async getCustomerList(name, type){
        var _this = this;
        console.log(name,type);
        _this.optType = type;
        _this.srListOpts = [];
        if(name){
          let p2 = {type: 2,vague: name}
          saveHistoricalSearch(p2).then(req=>{
          })
          let param = {
            pageNo: 1,
            pageSize: 10,
            type: '',
            name: name,
          }
          let param2 = Object.assign({},this.baseQueryParams,{
            timestamp: new Date().getTime(),
            sign: new Date().getTime(),
            keyword: name
          })
          let res1 = await getSaleCustomerPage(param);
          let res2 = await queryCompanyByKeyword(param2);
          let data1 = res1.data && res1.data.records && res1.data.records ? res1.data.records : [];
          let data2 = res2.data && res2.data ? res2.data : [];
          // _this.srListOpts = res.data.records;
          let opts = [];
          if(data1.length > 0){
            data1.forEach(item=>{
              item.sourceFrom = '客户管理';
              opts.push(item)
            })
          }
          if(data2.length > 0){
            let extLen = 10 - data1.length;
            for(let i = 0;i < data2.length; i++){
              if(i < extLen){
                let obj = {
                  type: 1,
                  name: data2[i].name,
                  idNumber: data2[i]['creditNo'] ||'',
                  address: data2[i]['contact']&&data2[i]['contact']['address']?data2[i]['contact']['address']:data2[i]['address'] ||'',
                  contactName: data2[i].operName ||'',
                  contactPhone: data2[i]['contact']&&data2[i]['contact']['telephone'] || '',
                  sourceFrom: '企业工商',
                }
                opts.push(obj)
              }
            }
          }
          _this.srListOpts = opts;
          if(this.srListOpts.length === 0){
            this.buyerInfo.sr_applicantName = name;
            if(this.buyerInfo.sr_type == 1){
              this.$refs.buyerInfo1.focus();
            } else {
              this.$refs.buyerInfo0.focus();
            }
          } else {
            // _this.srListOpts.unshift({name: name, isHistory: false})
            this.buyerInfo.sr_applicantName = name;
          }
        } else {
          getHistoricalSearch({type: 2}).then(res=>{
            let opts = [];
            if(res.data.length > 0){
              res.data.forEach(item=>{
                opts.push({
                  name: item,
                  isHistory: true
                })
              })
            }
            _this.srListOpts = opts;
          })
        }
      },
      handleSelectBlur(type,num){
        let elQuery = '';
        elQuery = this.$refs['buyerInfo'+num].query;
        if(elQuery){
          this.buyerInfo.sr_applicantName = elQuery;
        }
      },
      copyVal(val){
        if(!val){
          this.$message.warning('复制内容不能为空');
          return;
        }
        this.$copyText(val || '').then(message => {
          this.$message.success({
              message: '复制成功'
          });
        })
      },
      // 处理选择的值
      changeOptItem(value){
        var _this = this;
        // let item = this.srListOpts.find(option => option.name === value);
        let item = value;
        console.log(item);
        var sr_type = item['type']==1 ? 1 : 0;
        var sr_applicantName = item['name'] ||'';
        var sr_idCard = item['idNumber'] || '';
        var sr_address = item['address'] || '';
        var sr_contactName = item['contactName'] || '';
        var sr_phone = item['contactPhone'] || '';

        this.buyerInfo.sr_type = sr_type;
        this.buyerInfo.sr_applicantName = sr_applicantName;
        this.buyerInfo.sr_idCard = sr_idCard;
        this.buyerInfo.sr_address = sr_address;
        this.buyerInfo.sr_contactName = sr_contactName;
        this.buyerInfo.sr_phone = sr_phone;

        this.$refs.buyerInfo1.blur();
        this.$refs.buyerInfo0.blur();
      },

      goBack(){
        this.$router.push('/contractMag');
      },
      handleGenerateContract(){
        var _this = this;
        if(!this.contractNo){
          this.$message.error('合同编号不能为空')
          return false;
        }
        if(Number(this.totalPrice)<=0){
          this.$message.error('请填写正确的交易总额')
          return false
        }
        if(_this.payType==2){//分批首尾付款时
          var srFirstPrice = +_this.buyerPayTypeInfo.buyerFirstCharge;
          var srFinalPrice = +_this.buyerPayTypeInfo.buyerFinalCharge;
          if(srFirstPrice+srFinalPrice!=_this.totalPrice || srFirstPrice < 0 || srFinalPrice < 0){
            this.$message.error('请填写正确的首款与尾款金额');
            return;
          }
        }
        const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/
        if (!this.buyerInfo.sr_phone) {
          this.$message.error(new Error('联系手机号不能为空'))
          return
        }
        if(!phoneReg.test(this.buyerInfo.sr_phone)) {
          this.$message.error('联系手机号填写不正确')
          return
        }
        if(this.buyerInfo.sr_type==1 && !this.buyerInfo.sr_contactName){
          this.$message.error('联系人名不能为空')
          return false
        }
        if(this.signedPaymentType == 2 && !this.signingIdStr){
          this.$message.error('请选择签约主体')
          return false
        }
        if(this.signedPaymentType == 1 && !this.receiveIdStr1 || this.signedPaymentType == 2 && !this.receiveIdStr2){
          this.$message.error('请选择收款主体')
          return false
        }
        if(this.signedPaymentType == 1 && Number(this.invoiceAmount) < Number(this.totalPrice)){
          this.$message.error('收款主体剩余可开票余额不足')
          return false
        }

        var flag = false;
        this.$refs.buyerInfo.validate((valid) => {
          if (valid) {
            flag = false
          } else {
            flag = true
            return
          }
        });
        console.log(flag);
        if(flag){
          this.$message.error('亲~ 信息填写有误，请根据红色提示文字修改信息...')
          return;
        }

        this.checkHasCustomerPhone();
        // if(this.contractProperty > 0){
        //   this.handleUpdateContract();
          
        // } else {
        //   this.showContractTmpDiaVisible = true;
        // }
      },
      checkHasCustomerPhone(){
        var _this = this;
        let params = {
          ownerType: this.buyerInfo.sr_type,
          name: this.buyerInfo.sr_applicantName,
          idCard: this.buyerInfo.sr_idCard,
          contactName: this.buyerInfo.sr_contactName,
          contactTel: this.buyerInfo.sr_phone,
        };
        checkCustomerPhone(params).then(res=>{
          if(res.data && res.data.code == 1){
            _this.showTipDiaVisible = true;
          } else {
            if(_this.contractProperty > 0){
              _this.handleUpdateContract();
            } else {
              _this.$nextTick(()=>{
                _this.showContractTmpDiaVisible = true;
              })
            }
          }
        })
      },
      continueSaveContract(){
        this.showTipDiaVisible = false;
        if(this.contractProperty > 0){
          this.handleUpdateContract();
        } else {
          this.$nextTick(()=>{
            this.showContractTmpDiaVisible = true;
          })
        }
      },
      handleCloseContractTmpDia(){
        this.curContractProperty = 1;
        this.showContractTmpDiaVisible = false;
      },
      handleSaveContractTmpDia(){
        if(!this.curContractProperty){
          this.$message.error('请选择合同模板');
          return
        }
        this.handleUpdateContract();
      },
      async handleUpdateContract(){
        var that = this;
        this.homeLoading = true;
        let params2 = {
          contractNo: this.contractNo,
          ownerType: this.buyerInfo.sr_type,
          roleType: 2,
          name: this.buyerInfo.sr_applicantName,
          idCard: this.buyerInfo.sr_idCard,
          address: this.buyerInfo.sr_address,
          contactName: this.buyerInfo.sr_contactName,
          contactTel: this.buyerInfo.sr_phone,
        };
        let res1 = await saveOrUpdateClientBuyer(params2);
        let params = {
          orderNo: that.orderNo,
          contractNo: that.contractNo,
          contractProperty: that.curContractProperty,
          notarizationType: that.notarizationType ? 1 : 0,
          taxationType: that.taxationType ? 1 : 0,
          transferFeeType: that.transferFeeType ? 1 : 0,
          buyerTotal: that.totalPrice * 100,
          payType: that.payType,

          buyerSignedDay: that.buyerPayTypeInfo.buyerSignedDay,
          buyerPaymentDay: that.buyerPayTypeInfo.buyerPaymentDay,
          buyerReceivedFileDay: that.buyerPayTypeInfo.buyerReceivedFileDay,
          buyerFirstCharge: that.buyerPayTypeInfo.buyerFirstCharge * 100,
          buyerFinalCharge: that.buyerPayTypeInfo.buyerFinalCharge * 100,
          
          signedPaymentType: that.signedPaymentType,
          receiveIdStr: that.signedPaymentType==1 ? that.receiveIdStr1 : that.receiveIdStr2,
          personCardType: that.signedPaymentType == 1 ? 0 : that.personCardType,
          signingIdStr: that.signedPaymentType == 1 ? that.receiveIdStr1 : that.signingIdStr,
        };
        let res2 = await updateContract(params);
        that.homeLoading = false;
        if(res1.code==='00000' && res2.code==='00000'){
          if(that.curContractProperty==1){ // 自由合同
            that.$router.push({path: '/contractPreview', query: {contractNo: that.contractNo}});
          } else {
            that.$router.push('/contractMag');
          }
          setTimeout(() => {
            that.handleCloseContractTmpDia();
          }, 500);
        } else {
          this.$message.error(res1.msg ? res1.msg : res2.msg);
        }
      },
      closeDialog(){
        this.contractPreviewDiaVisible = false;
      },
      updateSuccess(){
        this.closeDialog();
        this.$router.push('/contractMag')
      },
    }
  };
</script>

<style lang="scss" scoped>
  #contractGenerate {
    background: #FAFAFA;
    padding-bottom: 60px;
    .commonWrapper{
      margin: 10px;
      background: #FFFFFF;
      box-shadow: 0px 2px 11px 0px rgba(12,27,50,0.1);
      border-radius: 4px;
      font-family: MicrosoftYaHei;
      padding: 15px 30px 30px;
      box-sizing: border-box;
      .commonTitle{
        font-weight: bold;
        font-size: 14px;
        color: #222222;
        line-height: 28px;
        margin-bottom: 8px;
        display: flex;
        justify-content: space-between;
      }
    }
    .brandWra{
      // .brandList{}
      .brandItem{
        margin-bottom: 10px;
        .tmNameWra{
          display: flex;
          align-items: center;
          background: #F9F9F9;
          height: 38px;
          padding: 0 10px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .tmName{
            font-weight: bold;
            font-size: 13px;
            color: #222222;
            margin-right: 16px;
          }
          .applicant{
            font-size: 13px;
            color: #999999;
          }
        }
        .brandInfo{
          display: flex;
          align-items: center;
          position: relative;
          box-sizing: border-box;
          .brandImg{
            width: 80px;
            height: 80px;
            border: 1px solid #F5F5F5;
            margin-right: 40px;
            img{
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
          }
          .brandDetail{
            max-width: calc(100% - 125px);
            overflow-x: auto;
            display: flex;
            position: relative;
            padding: 2px 0;
            &::-webkit-scrollbar {
              width: 4px;
              height: 6px;
            }
            &::-webkit-scrollbar-thumb {
              background-color: #ccc;
              border-radius: 5px;
            }
            &::-webkit-scrollbar-track {
              background-color: #fefefe;
            }
            .brandDetailItem{
              min-width: 130px;
              margin-right: 20px;
              padding: 10px 0;
              .clsReg{
                font-size: 13px;
                color: #000;
              }
              p{
                margin-top: 12px;
                color: #999;
                font-size: 12px;
                .regNo{
                  text-decoration: underline;
                  cursor: pointer;
                  &:hover{
                    color: #ff7200;
                  }
                }
              }
            }
          }
        }
      }
      .brandTotal{
        margin-top: 30px;
        display: flex;
        align-items: baseline;
        .noNotarization{
          &::v-deep .el-checkbox__label{
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 13px;
            color: #333333;
          }
        }
        .total{
          font-family: MicrosoftYaHei;
          font-size: 13px;
          color: #262626;
          margin-right: 24px;
          display: flex;
          align-items: baseline;
          .totalIpt{
            width: 160px;
            
            color: #FF6655;
            ::v-deep .el-input__inner{
              height: 36px;
              color: #FF6655;
              text-align: right;
              border-radius: 4px;
              font-size: 20px;
              border-color: #ff7200 !important;
              font-weight: bold;
              font-family: MicrosoftYaHei, MicrosoftYaHei;
            }
          }
          ::v-deep .el-input.is-disabled .el-input__inner{
            border: 1px solid #eee !important;
            background: #fafafa !important;
          }
          .unit{
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            font-size: 13px;
            color: #FF6655;
            margin-left: 10px;
          }
        }
      }
    }

    .payTypeWra{
      .editOpts{
        .editPay{
          display: flex;
          align-items: center;
          font-weight: 400;
          font-size: 14px;
          color: #FF7200;
          cursor: pointer;
          img{
            width: 14px;
            margin-right: 2px;
          }
        }
        .savePay{
          cursor: pointer;
          display: inline-block;
          width: 80px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          background: #FF7200;
          border-radius: 2px;
          font-size: 14px;
          color: #FFFFFF;
          font-weight: normal;
        }
      }
      .payType{
        margin-bottom: 20px;
      }
      .ptRadio{
        &::v-deep .el-radio-button__orig-radio:checked + .el-radio-button__inner{
          background: #FFF0E5 !important;
          color: #ff7200 !important;
        }
      }

      .pay-info-bottom{
        font-size: 13px;
        color: #222222;
        position: relative;
        .pay-item{
          margin-bottom: 15px;
          strong{
            display: inline-block;
            color: #FF6655;
            padding: 0 5px;
            text-decoration: underline;
            text-decoration-color: #333;
          }
          .el-input{
            display: inline-block;
          }
          ::v-deep .el-input__inner{
            padding: 0 5px;
            text-align: right;
            border-radius: 2px;
          }
          ::v-deep .el-input.is-active .el-input__inner, ::v-deep .el-input__inner:focus{
            border-color: #DCDFE6;border-color: #ff7200 !important;border-radius: 2px;
          }
          .input-date{
            width: 40px;
          }
          .input-pay{
            width: 80px;
            ::v-deep .el-input__inner{color: #333;text-align: right;border-radius: 2px;}
            ::v-deep .el-input__inner[readonly=readonly]{border: none;}
          }
        }
      }
    }
    .receiveRadio{
      margin-bottom: 20px;
      .ptRadio{
        &::v-deep .el-radio-button__orig-radio:checked + .el-radio-button__inner{
          background: #FFF0E5 !important;
          color: #ff7200 !important;
        }
      }
    }
    .receiveCon{
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      .label{
        font-size: 13px;
        color: #222222;
        margin-right: 10px;
      }
      .receiveSel{
        margin-right: 15px;
        &::v-deep .el-select__caret {
          &::before{
            content: '';
          }
          background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png'); /* 替换为自定义图标的路径 */
          background-size: 10px;
          background-repeat: no-repeat;
          background-position: center;
        }
      }
      ::v-deep .el-input.is-disabled .el-input__inner{
        border: 1px solid #eee !important;
        background: #fafafa !important;
        color: #999999 !important;
      }
      .receiveInfo{
        font-family: MicrosoftYaHei;
        font-size: 13px;
        color: #333333;
        display: flex;
        align-items: center;
        img{
          width: 14px;
          height: 14px;
          margin-right: 2px;
        }
        span{
          color: #FF7200;
        }
      }
    }

    .transferWra{
      .copyRight{
        .el-input{
          display: inline-block;
          width: 430px !important;
        }
        ::v-deep .el-input__inner{
          width: 430px !important;
        }
        .cpyBtn{
          color: $color-text;
          margin-left: 12px;
          text-decoration: underline;
          cursor: pointer;
        }
      }
      .transferItem{
        font-size: 12px;
        margin-bottom: 20px;
        position: relative;
        ::v-deep .el-input.is-disabled .el-input__inner{
          border: 1px solid #eee !important;
          background: #fafafa !important;
          color: #999999 !important;
        }
        &::v-deep .el-radio-button__orig-radio:checked + .el-radio-button__inner{
          background: #FFF0E5 !important;
          color: #ff7200 !important;
        }
        // display: flex;
        .label,::v-deep .el-form-item__label{
          width: 80px;
          display: inline-block;
          color: #717171;
          vertical-align: middle;
          font-size: 13px;
        }
        .el-input{
          display: inline-block;
          width: 470px;
        }
        ::v-deep .el-form-item__label,::v-deep .el-form-item__content{
          line-height: 32px;
        }
        ::v-deep .el-input__inner{
          width: 470px;
        }
        ::v-deep .el-input__inner:focus {
          border-color: #d6d6d6;
          outline: 0;
        }
        //::v-deep .el-form-item__error{
        //  padding-top: 0;
        //}
        .readonlyInput {
          ::v-deep .el-input__inner[readonly=readonly]{border: none;padding-left: 0}
        }
        ::v-deep .el-radio-group{
          .el-radio-button, .el-radio-button__inner{
            width: 100px;
          }
        }
        
        .verify{
          position: absolute;
          right: 0;
          top: 6px;
          border-left: 1px solid #dddddd;
          height: 22px;line-height: 22px;
          ::v-deep .el-button{
            padding: 2px 25px;
            color: #ff7200;
            width: 100px;
          }
          ::v-deep .el-button[disabled=disabled]{
            padding: 2px 25px;
            color: #666;
            background-color: #E3E3E3;
            border: 1px solid #ddd;
            height: 22px;
            line-height: 22px;
          }
          .isVerified{
            color: #666;
            background-color: #E3E3E3;
            border: 1px solid #ddd;
          }
        }
        .cityCascader{
          width: 275px;
          ::v-deep .el-input__inner{
            width: 275px;
          }
          ::v-deep .el-cascader-panel .el-radio__input {
            visibility: hidden;
          }
        }
        .cascader-input{
          margin-left: 15px;
          width: 180px;
          ::v-deep .el-input__inner{
            width: 180px;
          }
        }
        .box-reduce {
          display: inline-block;
          width: 470px;
          flex: 1;
          ::v-deep .el-select {
            width: 100%;
          }
          ::v-deep .el-select .el-input .el-input__inner {
            height: 30px;
            line-height: 30px;
          }
          ::v-deep .el-select .el-input .el-input__inner:focus, ::v-deep .el-input .el-input__inner:focus {
            border-color: $color-text;
          }
          ::v-deep .el-input .el-input__inner {
            width: 100%;
            height: 30px;
            line-height: 30px;
          }
          .box-postcode {
            display: flex;
            flex-direction: row;
            .box-post-code {
              width: 170px;
              height: 30px;
              line-height: 30px;
              margin-left: 20px;
            }
          }
          .box-postcode .areaSelectInput {
            position: relative;
            width: 357px;
            height: 30px;
            line-height: 30px;
          }
        }
      }
    }
    



    .optFooter{
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 56px;
      background: #fff;
      box-shadow: 0px -2px 6px 0px rgba(12,27,50,0.1);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 40px;
      box-sizing: border-box;
      .el-button {
        width: 140px;
        height: 32px;
        line-height: 32px;
        padding: 0;
        border: none;
      }

      .optBtn {
        background: #FF7200;
        color: #fff;
        font-family: MicrosoftYaHei !important;
      }
      .optBtn:hover {
        background: #FF7200;
        opacity: 0.8;
        color: #fff;
      }
      .goBack {
        border: 1px solid #CCCCCC;
        background: #fff;
        color: #333;
        font-family: MicrosoftYaHei !important;
      }
      .goBack:hover {
        background: #FFF7F1;
        border-radius: 2px;
        border: 1px solid #FFDCC0;
        color: #ff7200;
      }
    }
  }

  .contractTmpDia {
    color: #222;
    font-family: MicrosoftYaHei !important;
    ::v-deep .el-dialog__title {
      font-weight: bold;
      font-size: $font-size-medium-x;
    }
    ::v-deep .el-dialog__body {
      padding: 0;
      box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
    }
    ::v-deep .el-dialog__header{
      padding: 16px 20px 12px;
      box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
    }
    .dialogContent{
      padding: 24px 30px;
      box-sizing: border-box;
      background: #fff;
      .tmpWra{
        display: flex;
        align-items: center;
        margin-bottom: 22px;
        .crtLabel{
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: bold;
          font-size: 14px;
          color: #3F3F3F;
          margin-right: 32px;
          line-height: 19px;
          width: 60px;
        }
        .tip{
          width: calc(100% - 90px);
          color: #999;
          line-height: 18px;
        }
        .crtCon{
          &::v-deep .el-radio {
            line-height: 19px;
          }
        }
      }
      .buyerWra{
        display: flex;
        margin-bottom: 22px;
        .crtLabel{
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: bold;
          font-size: 14px;
          color: #3F3F3F;
          margin-right: 32px;
          line-height: 19px;
          width: 60px;
          // flex: 1;
        }
        .crtCon{
          padding-top: 5px;
          &::v-deep .el-radio {
            display: flex;
            margin-bottom: 20px; /* 设置单选框之间的垂直间距 */
            .el-radio__label{
              max-width: 305px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              display: inline-block;
            }
          }
        }
      }
      .footer {
        text-align: right;
        margin-top: 50px;
        display: inline-block;
        width: 100%;
        .btn {
          width: 100px;
          font-size: 14px;
        }
      }
    }
  }

  ::v-deep .el-table td.el-table__cell {
    font-size: 12px;
  }

  .imgShowDialog {

    .el-dialog__body,
    .el-dialog__header {
      padding: 0;
    }

    .imgCon {
      width: 550px;
      height: 400px;
      padding: 10px;
      box-sizing: border-box;

      img {
        width: 100%;
        height: 100%;
        max-width: 550px;
        max-height: 400px;
        object-fit: contain;
      }
    }

  }
.optionInfo{
  display: flex;
  align-items: center;
  .infoLeft{
    display: inline-block;
    width: 64px;
    height: 20px;
    line-height: 20px;
    text-align: center;
    border-radius: 2px;
    margin-right: 10px;
  }
  .infoRight{
    font-family: MicrosoftYaHei;
    font-size: 12px;
    color: #222222;
    max-width: 320px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: inline-block;
  }
  .kh{
    background: #FFF5E6;
    font-family: MicrosoftYaHei;
    font-size: 12px;
    color: #FF9900;
  }
  .gs{
    background: #EDF4FF;
    font-family: MicrosoftYaHei;
    font-size: 12px;
    color: #1D9EFF;
  }
}
</style>