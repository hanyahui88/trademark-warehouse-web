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
              <img :src="dto.logo" alt="" />
            </div>
            <div class="brandDetail">
              <div class="brandDetailItem" v-for="(item,idx) in dto.tmInfoList" :key="idx">
                <div class="clsReg">
                  <span class="intClsName">{{item.intClsName || '03类-日化用品'}}</span>
                  <span class="statusName"> ( {{item.statusName}} - {{ item.regNo }} ) </span>
                </div>
                <div class="priceWra">
                  <el-input size="mini" placeholder="请输入价格" class="offPriceInput" v-model="item.offerPrice" @input="updateTotalPrice()"></el-input>
                  <span class="unit">元</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="brandTotal">
        <el-checkbox v-model="notarizationType" class="noNotarization">包公证</el-checkbox>
        <span class="total">交易总额：<span class="totalPrice">￥ <span style="font-size: 20px;">{{totalPrice}}</span></span></span>
      </div>
    </div>
    <div class="payTypeWra commonWrapper">
      <div class="commonTitle">
        <span>付款方式</span>
        <div class="editOpts">
          <span v-show="!payTypeEdited" class="editPay" @click="payTypeEdited = true">
            <img src="@/assets/images/tradeMarkSales/edit.png" alt="" /> 编辑
          </span>
          <span v-show="payTypeEdited" class="savePay" @click="savePayInfo()">保存</span>
        </div>
      </div>
      <div class="payType">
        <el-radio-group v-model="payType" class="ptRadio" size="small" @change="handlePayChange">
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
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
            <el-input
              v-if="payType!=1"
              v-model="buyerPayTypeInfo.buyerFirstCharge"
              size="mini"
              class="input-pay"
              oninput="value=value.replace(/[^\d]/g,'')"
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
              oninput="value=value.replace(/[^\d]/g,'')"
            ></el-input>
          </span>
          元
        </div>
      </div>
    </div>
    <div class="receiveWra commonWrapper">
      <div class="commonTitle">收款主体</div>
      <div class="receiveCon">
        <el-select v-model="curReceiveType" size="small" class="receiveSel" placeholder="请选择收款主体" @change="changeReceiveType()">
          <el-option
            v-for="item in receiveCompanyTypeList"
            :key="item.receiveType"
            :label="item.receiveName"
            :value="item.receiveType"
          ></el-option>
        </el-select>
        <div class="receiveInfo" v-if="curReceiveType">
          <img src="@/assets/images/tradeMarkSales/icon-re-tip.png" alt="" />本季度(截止{{ deadDate }})剩余可开票余额为 <span> {{ balance }}</span>元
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
          <el-input
            v-if="showBuyerInfoInput"
            v-model="buyerInfo.sr_applicantName"
            placeholder="请输入企业完整名称"
            size="small"
          ></el-input>
          <el-select
            v-else
            ref="buyerInfo1"
            v-model="buyerInfo.sr_applicantName"
            size="small"
            filterable
            allow-create
            remote
            placeholder="请输入企业完整名称"
            :remote-method="(query) => handleRemoteSearch(query,2)"
            @focus="(query) => handleRemoteSearch(buyerInfo.sr_applicantName,2)"
            @blur="(query) => handleSelectBlur(2,1)"
            @change="changeOptItem"
          >
            <el-option
              v-for="item in srListOpts"
              :key="item.creditNo+'_'+Math.random().toFixed(6)"
              style="width: 430px;"
              :label="item.name"
              :value="item.name"
            >
            </el-option>
          </el-select>
          <el-tooltip
            style="margin-left: 12px"
            :content="showBuyerInfoInput?'手动输入':'下拉选择'"
            placement="top"
          >
            <el-switch
              v-model="showBuyerInfoInput"
            ></el-switch>
          </el-tooltip>
          <span
            class="cpyBtn"
            @click="copyVal(buyerInfo.sr_applicantName)"
          >复制</span>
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
          <el-input
            v-if="showBuyerInfoInput"
            v-model="buyerInfo.sr_applicantName"
            placeholder="请输入个人姓名"
            size="small"
          ></el-input>
          <el-select
            v-else
            ref="buyerInfo0"
            v-model="buyerInfo.sr_applicantName"
            size="small"
            filterable
            allow-create
            remote
            placeholder="请输入个人姓名"
            :remote-method="(query) => handleRemoteSearch(query,2)"
            @focus="(query) => handleRemoteSearch(buyerInfo.sr_applicantName,2)"
            @blur="(query) => handleSelectBlur(2,0)"
            @change="changeOptItem"
          >
            <el-option
              v-for="item in srListOpts"
              :key="item.creditNo+'_'+Math.random().toFixed(6)"
              style="width: 430px;"
              :label="item.name"
              :value="item.name"
            >
            </el-option>
          </el-select>
          <el-tooltip
            style="margin-left: 12px"
            :content="showBuyerInfoInput?'手动输入':'下拉选择'"
            placement="top"
          >
            <el-switch
              v-model="showBuyerInfoInput"
            ></el-switch>
          </el-tooltip>
          <span
            class="cpyBtn"
            @click="copyVal(buyerInfo.sr_applicantName)"
          >复制</span>
        </el-form-item>
        <el-form-item
          v-show="buyerInfo.sr_type=='0'"
          label="身份证"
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
            placeholder="请输入联系人手机号，用于接收交易进度通知"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="邮箱地址"
          prop="sr_email"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_email"
            placeholder="请准确输入邮箱，用于收取交易相关材料"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="开户银行"
          prop="sr_bank"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_bank"
            placeholder="选填"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="银行户名"
          prop="sr_bank_user_name"
          class="transferItem"
        >
          <el-input
            v-model="buyerInfo.sr_bank_user_name"
            placeholder="选填"
            size="small"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="银行卡号"
          prop="sr_bankCode"
          class="transferItem"
        >
          <el-input
            v-model.trim="buyerInfo.sr_bankCode"
            placeholder="选填"
            size="small"
            onkeyup="value=value.replace(/[^\d]/g,'')"
          ></el-input>
        </el-form-item>
      </el-form>
    </div>


    <div class="optFooter">
      <span class="optBtn" @click="handleGenerateContract()">{{ contractProperty==1 ? '保存并预览合同材料' : '保存合同' }}</span>
    </div>

    <contract-gen-preview-dia :show-visible="contractPreviewDiaVisible" :contract-no="contractNo" @closeDialog="closeDialog" @updateSuccess="updateSuccess"></contract-gen-preview-dia>
  </div>
</template>

<script>
  import pdf from "@/assets/images/common/icon-pdf.png";
  import { sysDict } from '@/apis/common/common';
  import {
    queryContractInfo, updatePayInfo, getHistoricalSearch, saveHistoricalSearch, getSaleCustomerPage
  } from '@/apis/trademarkSales/contractMag';
  import { mapState } from 'vuex';
  import showDtoList from '@/mock/contract/showDtoList';
  import ContractGenPreviewDia from './components/contractGenPreviewDia.vue';
  export default {
    data() {
      var checkPhone = (rule, value, callback) => {
        const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/
        if (!value) {
          return callback(new Error('电话号码不能为空'))
        }
        setTimeout(() => {
          if (!Number.isInteger(+value)) {
            callback(new Error('请输入数字值'))
          } else {
            if (phoneReg.test(value)) {
              callback()
            } else {
              callback(new Error('卖方联系电话填写不正确'))
            }
          }
        }, 100)
      }
      var checkEmail = (rule, value, callback) => {
        const mailReg = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-])+/
        if (!value) {
          return callback(new Error('邮箱不能为空'))
        }
        setTimeout(() => {
          if (mailReg.test(value)) {
            callback()
          } else {
            callback(new Error('卖方邮箱格式不正确'))
          }
        }, 100)
      };
      var checkBankName = (rule, value, callback) => {
        const mailReg = ['银行','支行']
        if (!value) {
          return callback(new Error('开户银行不能为空'))
        }
        setTimeout(() => {
          if (value.indexOf('银行') > -1 && value.indexOf('支行')) {
            callback()
          } else {
            callback(new Error('卖方开户银行必须包含“银行”|“支行”等文字'))
          }
        }, 100)
      };
      return {
        homeLoading: false,
        contractNo: '',
        actType: '',
        optType: '',

        totalPrice: 0,
        showDtoList: [],
        contractProperty: 1,

        notarizationType: true,

        handleType: '',
        payTypeEdited: false,
        payType: '1',
        isFirstTogglePay: false,
        isEditPayment:true,//付款到款方式是否存在编辑按钮
        buyerPayTypeInfo: {
          buyerSignedDay: 3,
          buyerPaymentDay: 3,
          buyerReceivedFileDay: 3,
          buyerFirstCharge: 0,
          buyerFinalCharge: 0,
        },

        curReceiveType: '',
        receiveCompanyTypeList: [],
        deadDate: '',
        balance: '',

        showBuyerInfoInput: true,
        // 买方信息
        buyerInfo: {
          buyerId: '',
          sr_type: '1',
          sr_applicantName: '',
          sr_address: '',
          sr_contactName: '',
          sr_idCard: '',
          sr_phone: '',
          sr_email: '',
          sr_bank: '',
          sr_bank_user_name: '',
          sr_bankCode: '',
          buyer_pca: '',//省市区
          buyer_province:'',//买方省份
          buyer_province_id:'',//买方省份Id
          buyer_city:'',//买方城市
          buyer_city_id:'',//买方城市Id
          buyer_area:'',//买方地区
          buyer_area_id:'',//买方地区Id
          creditNo: '',
        },
        buyerRules: {
          sr_applicantName: [
            { required: true, message: '买方企业/个人名称不能为空', trigger: 'blur' }
          ],
          sr_address: [
            { required: true, message: '买方企业地址不能为空', trigger: 'blur' }
          ],
          sr_contactName: [
            { required: true, message: '买方联系人名不能为空' }
          ],
          sr_idCard: [
            { required: true, message: '买方身份证号不能为空' }
          ],
          sr_phone: [
            { required: true, message: '买方联系电话填写不正确', trigger: 'blur' },
            { validator: checkPhone, trigger: 'blur' }
          ],
          sr_email: [
            { required: true, message: '买方邮箱格式不正确', trigger: 'blur' },
            { validator: checkEmail, trigger: 'blur' }
          ],
        },
        srListOpts: [],

        contractPreviewDiaVisible: false,
      };
    },
    mounted() {
      this.contractNo = this.$route.query.contractNo;
      this.actType = this.$route.query.type;
      this.getContractInfo();
      this.getReceiveCompanyType();
    },
    components: {
      ContractGenPreviewDia
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    watch: {
      totalPrice:{
        handler(val){
          this.buyerPayTypeInfo.buyerFirstCharge = this.totalPrice / 2;
          this.buyerPayTypeInfo.buyerFinalCharge = this.totalPrice / 2;
          sessionStorage.setItem('deepCloneFirstBuy',JSON.parse(JSON.stringify(this.buyerPayTypeInfo)).buyerFirstCharge)
        },
        immediate: true,
      },
      // 到付款方式计算监听
      'buyerPayTypeInfo.buyerFirstCharge': {
        handler(newVal){
          if(this.handleType=='assign'){return}
          var totalPrice = +this.totalPrice;
          var newVal = +newVal;
          if(newVal > totalPrice){
            this.buyerPayTypeInfo.buyerFirstCharge = totalPrice;
          }
          this.buyerPayTypeInfo.buyerFinalCharge = totalPrice - newVal;
          sessionStorage.setItem('deepCloneFirstBuy',this.buyerPayTypeInfo.buyerFirstCharge)
        },
        sync: true,
      },
      'buyerPayTypeInfo.buyerFinalCharge': {
        handler(newVal){
          if(this.handleType=='assign'){return}
          var totalPrice = +this.totalPrice;
          var newVal = +newVal;
          if(newVal > totalPrice){
            this.buyerPayTypeInfo.buyerFinalCharge = totalPrice;
          }
          this.buyerPayTypeInfo.buyerFirstCharge = totalPrice - newVal;
          sessionStorage.setItem('deepCloneFirstBuy',this.buyerPayTypeInfo.buyerFirstCharge)
        },
        sync: true,
      },
    },
    methods: {
      getContractInfo(){
        this.showDtoList = showDtoList;
        this.updateTotalPrice();
        return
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
            that.payType = dataInfo.contract.payType;
            that.notarizationType = dataInfo.contract.notarizationType == 1 ? true : false;
            that.showDtoList = dataInfo.contract.showDtoList;

            let payInfo = dataInfo.contract.payInfo ? JSON.parse(dataInfo.contract.payInfo) : dataInfo.contract.payInfo;
            this.buyerPayTypeInfo = {
              buyerSignedDay: payInfo && payInfo.buyerSignedDay ? payInfo.buyerSignedDay : 3 ,
              buyerPaymentDay: payInfo && payInfo.buyerPaymentDay ? payInfo.buyerPaymentDay : 3,
              buyerReceivedFileDay: payInfo && payInfo.buyerReceivedFileDay ? payInfo.buyerReceivedFileDay : 3,
              buyerFirstCharge: payInfo && payInfo.buyerFirstCharge ? payInfo.buyerFirstCharge : 0,
              buyerFinalCharge: payInfo && payInfo.buyerFinalCharge ? payInfo.buyerFinalCharge : 0,
            };
          } else {
            that.$message.error(res.msg);
          }
        })
      },
      updateTotalPrice(){
        // 计算总价格
        // 遍历所有品牌和其下的商品，累加 offerPrice
        let totalPrice = 0;
        this.showDtoList.forEach(dto => {
          dto.tmInfoList.forEach(item => {
            totalPrice += parseFloat(item.offerPrice);
          });
        });
        this.totalPrice = totalPrice;
        // return totalPrice;
      },
      calculateTotalPrice() {
        return this.updateTotalPrice();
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
        let params = {
          contractNo: this.contractNo,
          payType: this.payType,
          buyerFirstCharge: this.payType==1 ? this.totalPrice : this.buyerPayTypeInfo.buyerFirstCharge ,
          buyerFinalCharge: this.payType==1 ? 0 : this.buyerPayTypeInfo.buyerFinalCharge ,
          buyerReceivedFileDay: this.payType==1 ? 0 : this.buyerPayTypeInfo.buyerReceivedFileDay,
          buyerPaymentDay: this.buyerPayTypeInfo.buyerPaymentDay,
          buyerSignedDay: this.buyerPayTypeInfo.buyerSignedDay,
        }
        console.log(params);
        return
        this.homeLoading = true;
        updatePayInfo(params).then(res=>{
          this.homeLoading = false;
          if(res.code==='00000'){
            this.payTypeEdited = false;
            this.$message.success('操作成功');
          } else {
            this.$message.error(res.msg);
          }
        })
      },
      getReceiveCompanyType(){
        this.receiveCompanyTypeList = [];
        sysDict({ dictType: "RECEIVE_COMPANY_TYPE" }).then(res=>{
          res.data.forEach(item=>{
            this.receiveCompanyTypeList.push({
              receiveType: item.dictValue.split('-')[1],
              receiveName: item.dictValue.split('-')[2],
            })
          })
        })
      },
      changeReceiveType(){
        var that = this;
        const selectedOption = this.receiveCompanyTypeList.find(option => option.receiveType == this.curReceiveType);
        console.log(selectedOption);
        that.deadDate = '2024-06-30';
        that.balance = '66666';
        // TODO
      },


      changeBuyerQua(){
        this.$refs['buyerInfo'].clearValidate();
      },

      // 模拟远程搜索
      handleRemoteSearch(query,type){
        this.getCustomerList(query,2);
      },
      // 获取客户信息
      getCustomerList(name, type){
        var _this = this;
        _this.optType = type;
        _this.srListOpts = [];
        if(name){
          let p2 = {type: type,vague: name}
          // saveHistoricalSearch(p2).then(req=>{
          // })
          let param = {
            pageNo: 1,
            pageSize: 20,
            type: '',
            name: name,
          }
          getSaleCustomerPage(param).then(res=>{
            console.log(res);
            _this.srListOpts = res.data.records;
          })
        } else {
          return
          getHistoricalSearch({type: type}).then(res=>{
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
        console.log(val);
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
        let item = this.srListOpts.find(option => option.name === value);
        console.log(item);
        var companyName = item['name'];
        var address = item['contact']&&item['contact']['address']?item['contact']['address']:item['address'] ||'';
        var userName = item['operName'] || '';
        var phone = item['contact']&&item['contact']['telephone'] || '';
        var email = item['contact']&&item['contact']['email'] || '';
        var postCode = item['postCode'] || '';
        var creditNo = item['creditNo'] || '';

        this.buyerInfo.sr_applicantName = companyName;
        if(address){
          this.buyerInfo.sr_address = address;
        }
        if(userName){
          this.buyerInfo.sr_contactName = userName;
        }
        if(phone){
          this.buyerInfo.sr_phone = phone;
        }
        if(email && email!='无'){
          this.buyerInfo.sr_email = email;
        }
        if(postCode){
          this.buyerInfo.sr_code = postCode;
        }
        if(creditNo){
          this.buyerInfo.creditNo = creditNo;
        }
      },

      handleGenerateContract(){
        var _this = this;
        if(!this.contractNo){
          this.$message.error('合同编号不能为空')
          return false;
        }
        if(Number(this.totalPrice)<=0){
          this.$message.error('请填写正确的转让方平台首款与尾款金额')
          return false
        }
        if(_this.payType==2){//分批首尾付款时
          var srFirstPrice = +_this.buyerPayTypeInfo.buyerFirstCharge;
          var srFinalPrice = +_this.buyerPayTypeInfo.buyerFinalCharge;
          if(srFirstPrice+srFinalPrice!=_this.totalPrice){
            this.$message.error('请填写正确的受让方平台首款与尾款金额');
            return;
          }
        }

        // var flag = false;
        // this.$refs.buyerInfo.validate((valid) => {
        //   if (valid) {
        //     flag = false
        //   } else {
        //     flag = true
        //     return
        //   }
        // });
        // if(flag){
        //   this.$message.error('亲~ 信息填写有误，请根据红色提示文字修改信息...')
        //   return;
        // }

        this.$message.success('保存成功');
        if(this.contractProperty==1){ // 自由合同
          console.log('preview');
          this.contractPreviewDiaVisible = true;
        } else {
          this.$router.push('/contractMag')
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
              min-width: 220px;
              margin-right: 20px;
              .clsReg{
                display: flex;
                align-items: center;
                margin-bottom: 10px;
                .intClsName{
                  font-size: 12px;
                  color: #333333;
                  line-height: 20px;
                }
                .statusName{
                  font-size: 12px;
                  color: #666666;
                  line-height: 20px;
                }
              }
              .priceWra{
                display: flex;
                align-items: center;
                .offPriceInput{
                  width: 110px;
                  &::v-deep .el-input__inner{
                    text-align: right;
                    font-family: MicrosoftYaHei;
                  }
                  
                }
                .unit{
                  margin-left: 4px;
                  font-size: 12px;
                  color: #222222;
                }
              }
            }
          }
        }
      }
      .brandTotal{
        margin-top: 6px;
        display: flex;
        align-items: baseline;
        justify-content: flex-end;
        .noNotarization{
          margin-right: 24px;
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
          .totalPrice{
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            font-size: 13px;
            color: #FF6655;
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
        font-size: 12px;
        color: #222222;
        padding-bottom: 35px;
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
            border-radius: 0;
            padding: 0 5px;
            text-align: right;
          }
          ::v-deep .el-input.is-active .el-input__inner, ::v-deep .el-input__inner:focus{
            border-color: #DCDFE6;
          }
          .input-date{
            width: 40px;
          }
          .input-pay{
            width: 80px;
            ::v-deep .el-input__inner{color: #333;text-align: right;}
            ::v-deep .el-input__inner[readonly=readonly]{border: none;}
          }
        }
      }
    }
    .receiveCon{
      display: flex;
      align-items: center;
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
          width: 378px !important;
        }
        ::v-deep .el-input__inner{
          width: 378px !important;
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
      .optBtn{
        display: inline-block;
        height: 32px;
        line-height: 32px;
        background: #FF7200;
        border-radius: 2px;
        padding: 0 15px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: bold;
        font-size: 14px;
        color: #FFFFFF;
        cursor: pointer;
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

</style>