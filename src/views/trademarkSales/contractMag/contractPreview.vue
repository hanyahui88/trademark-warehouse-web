<template>
  <div class="contractPreview" v-loading="homeLoading">
    <div class="previewWra">
      <div class="previewLeft">
        <div class="materialList">
          <div
            v-for="(material,index) in materialList"
            :key="index"
            class="materialItem"
            :class="{active:clickNum === material.role + material.type}"
          >
            <div
              class="img-box"
              @click="getBrandMaterial(material.role,material.type,material.hasGenerate)"
            >
              <div
                v-if="!material.hasGenerate"
                class="reGenerate"
              >
                <span @click="generateFile(material)">生成文件</span>
              </div>
              <img
                class="coverImg"
                :src="material.cover"
                alt=""
              />
              <span
                v-if="material.hasGenerate"
                class="search"
              >
                <img
                  :src="[clickNum === material.role + material.type ? require('@/assets/images/tradeMarkSales/icon-search-active.png') : require('@/assets/images/tradeMarkSales/icon-search-d.png')]"
                  alt=""
                />
              </span>
            </div>
            
            <p>{{ material.name }}</p>
          </div>
        </div>
      </div>
      <div class="previewRight">
        <div class="preview-img">
          <iframe
            id="previewFile"
            class="preview-tag"
            :src="previewFileUrl+ '#toolbar=1'"
          ></iframe>
        </div>
      </div>
    </div>
    <div class="optFooter">
      <span class="txtBtn" @click="downloadZip()">下载word版</span>
      <!-- <span class="txtBtn" @click="handleEmailDialog()">发买方邮箱</span> -->
      <span class="plainBtn" @click="goBack()">修改合同</span>
      <span class="optBtn" @click="handleGenerateContract()">确认合同</span>
    </div>

    <el-dialog
      :visible.sync="innerVisible"
      width="300px"
      top="25vh"
      :show-close="false"
      append-to-body
      :close-on-click-modal="false"
      class="loadingDia"
    >
      <div class="loadingDiaCon">
        <div class="wra">
          <div class="loading-spinner"></div>
          <div class="txt">合同生成中</div>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      v-dialogDrag
      title="发送材料至买方邮箱"
      class="emailShareDialog"
      :close-on-click-modal="false"
      :visible.sync="emailShareDialogVisible"
      width="420px"
      center
      top="25vh"
      append-to-body
    >
      <div class="emailShareContent">
        <div class="lineItem">
          <div class="label">材料</div>
          <div class="cont">商标转让协议.pdf</div>
        </div>
        <div class="lineItem">
          <div class="label">邮箱</div>
          <el-input v-model="sellerContactEmail" type="mini" class="emailInput" placeholder="请输入买方邮箱"></el-input>
        </div>
        
        <div class="dia-footer">
          <div>
            <el-button class="btn" size="small" type="plain" @click="handleCloseEmailDialog()">取消</el-button>
            <el-button class="btn" size="small" type="primary" @click="handleSendEmail()">确认发送</el-button>
          </div>
        </div>
      </div>
      
    </el-dialog>
  </div>
</template>
<script>
import { downMaterialZip, sendFileMail,queryContractInfo,saveTmSourceOrder } from '@/apis/trademarkSales/contractMag';
export default{
  data(){
    return{
      homeLoading: false,
      contractNo: '',
      JYOrderNo: '',
      innerVisible: false,
      loading: false,
      showRemark: false,
      UPLOAD_OSS_URL: 'https://tm-other.oss-cn-beijing.aliyuncs.com/',
      materialList: [
        {name: '买方商标转让协议',cover: require('@/assets/images/tradeMarkSales/xy1.png'),role: 1, type: 5, hasGenerate: true},
        // {name: '商标转让协议-受让方',cover: require('@/assets/images/tradeMarkSales/xy2.png'),role: 2, type: 5, hasGenerate: false},
        // {name: '商标转让委托书-转让方',cover: require('@/assets/images/tradeMarkSales/xy3.png'),role: 1, type: 15, hasGenerate: false},
        // {name: '商标转让委托书-受让方',cover: require('@/assets/images/tradeMarkSales/xy4.png'),role: 2, type: 15, hasGenerate: false},
        // {name: '商标独占使用授权书',cover: require('@/assets/images/tradeMarkSales/xy5.jpg'),role: 1, type: 10, hasGenerate: false},
        // {name: '商标转让证明',cover: require('@/assets/images/tradeMarkSales/xy6.png'),role: 1, type: 20, hasGenerate: false},
      ],
      clickNum: 6,
      previewFileUrl: require('@/assets/images/tradeMarkSales/zhanwei.png'),
      brandTransZrFile: '',

      emailShareDialogVisible: false,
      sellerContactEmail: '',
    }
  },
  mounted(){
    this.contractNo = this.$route.query.contractNo;
    this.JYOrderNo = this.$route.query.JYOrderNo;
    // this.getMaterial();//查看材料
    this.$nextTick(()=>{
      this.innerVisible = true;
    })
    setTimeout(() => {
      this.innerVisible = false;
    }, 3000);
  },
  methods: {
    getMaterial(){
      let params = {
        contractNo: this.contractNo
      }
      queryContractInfo(params).then(res=>{
        if(res.code==='00000'){
          let tmInfoList = res.data.contract.tmInfoList;
          let arr = [];
          if(tmInfoList.length > 0){
            tmInfoList.forEach(tm=>{
              arr.push(tm.tmName+'-'+tm.intCls+'类/'+tm.regNo)
            })
            this.brandInfo = arr.join('/');
          }
          this.buyer = res.data.buyer;
          this.buyerFile = res.data.buyerFile;
          this.seller = res.data.seller;
          this.sellerFile = res.data.sellerFile;
          this.isEdit = res.data.isEdit;
      
          this.brandTransZrFile = this.UPLOAD_OSS_URL+this.sellerFile[5][0]['contractUrl'];
          this.materialList[0].hasGenerate = this.sellerFile[5] && this.sellerFile[5][0] && this.sellerFile[5][0]['contractUrl'] ? true : false;

          this.buyerContactEmail = this.buyer.contactEmail;
          this.sellerContactEmail = this.seller.contactEmail;
          
          this.getBrandMaterial(1,5,true);
        } else {
          this.$message.error(res.msg);
        }
      })
    },
    getBrandMaterial(role,type,hasGenerate){
      var _this = this;
      switch (type){
        case 5:
          this.previewFileUrl = _this.brandTransZrFile || 'https://tm-files.oss-cn-beijing.aliyuncs.com/pdf/2024/05/11/8db06e9c-0c68-47d1-a6c8-e9e5ef462630/商标转让协议-转让方.pdf';
      }
    },
    generateFile(material){
      if(material.type==5){
        this.getMaterial();//查看材料
      } else {
        generateOtherFile({
          agentId: this.userInfo.userId,
          contractNo: this.contractNo,
          roleType: material.role,
          fileType: material.type,
        }).then(res=>{
          if(res.code=='00000' && res.data){
            if(material.role==1){
              if(material.type==15){
                this.brandTransWtsZrFile = this.UPLOAD_OSS_URL + res.data;
                this.hasTransWtsZrFile = true;
                this.materialList[2].hasGenerate = true;
              } else if(material.type==10){
                this.brandExclusiveUseFile = this.UPLOAD_OSS_URL + res.data;
                this.hasExclusiveUseFile = true;
                this.materialList[4].hasGenerate = true;
              } else if(material.type==20){
                this.brandTransferZrCertificate = this.UPLOAD_OSS_URL + res.data;
                this.hasTransferZrCertificate = true;
                this.materialList[5].hasGenerate = true;
              }
            } else if(material.role == 2){
              if(material.type==15){
                this.brandTransWtsSrFile = this.UPLOAD_OSS_URL + res.data;
                this.hasTransWtsSrFile = true;
                this.materialList[3].hasGenerate = true;
              }
            }
          } else {
            this.$message.error(res.msg);
          }
        })
      }
    },
    
    downloadZip(){
      this.loading = true;
      downMaterialZip({contractNo: this.contractNo}).then(res=>{
        this.loading = false;
        if(res.code==='00000'){
          window.location = res.data;
        }
      })
    },
    handleEmailDialog(){
      this.emailShareDialogVisible = true;
    },
    handleCloseEmailDialog(){
      this.emailShareDialogVisible = false;
      this.sellerContactEmail = '';
    },
    handleSendEmail(){
      if(!this.sellerContactEmail){
        this.$message.error('请输入邮箱');
        return false;
      }
      if(!(/^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/.test(this.sellerContactEmail))){
        this.$message.error('请输入正确的邮箱');
        return false;
      }
      this.loading = true;
      let params = {
        contractNo: this.contractNo,
        mailCode: this.sellerContactEmail,
      }
      sendFileMail(params).then(res=>{
        this.loading = false;
        if(res.code==='00000'){
          this.$message.success('发送成功');
          setTimeout(() => {
            this.handleCloseEmailDialog();
          }, 2000);
        } else {
          this.$message.error(res.msg);
        }
      })
    },
    // 关闭弹窗
    goBack() {
      this.clickNum = 6;
      this.previewFileUrl = require('@/assets/images/tradeMarkSales/zhanwei.png');
      this.brandTransZrFile = '';
      this.$router.go(-1);
    },
    handleGenerateContract(){
      if(!this.JYOrderNo){
        this.$message.warning('交易合同订单号不能为空');
        return;
      }
      this.homeLoading = true;
      let params = {
        contractNo: this.contractNo,
        orderNo: this.JYOrderNo,
        platform: 1
      }
      saveTmSourceOrder(params).then(res=>{
        this.homeLoading = false;
        if(res.code==='00000'){
          this.$message.success('恭喜！合同确认成功');
          setTimeout(() => {
            // 跳转订单详情
            this.$router.push({path: '/contractMag',query: {}})
          }, 2000);
        } else {
          this.$message.error(res.msg)
        }
      })
    },
  },
}
</script>
<style lang="scss" scoped>
.contractPreview{
  background: #FAFAFA;
  padding-bottom: 60px;
  

  .previewWra{
    display: flex;
    overflow: auto;
    margin-top: 10px;
    .previewLeft{
      width: 230px;
      background: #FFFFFF;
      margin-right: 20px;
    }
    .materialList{
      display: flex;
      flex-wrap: wrap;
      .materialItem{
        margin: 20px auto;
        &:nth-of-type(2n){
          margin-right: 0;
        }
        .img-box{
          position: relative;
          padding: 10px;
          background-color: #F8F9FA;
          border: 1px solid #D5DAE4;
          width: 150px;
          overflow: hidden;
          box-sizing: border-box;
          .coverImg{
            width: 100%;
            height: 190px;
          }
          .search{
            cursor: pointer;
            position: absolute;
            right: 0;
            bottom: 0;
            width: 20px;
            height: 20px;
            img{
              width: 20px;
              height: 20px;
            }
          }
        }
        .reGenerate{
          position: absolute;
          top: 0;
          left: 0;
          width: 150px;
          height: 212px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,0.4);
          span{
            display: inline-block;
            width: 100px;
            height: 28px;
            line-height: 28px;
            background: #FF9900;
            border-radius: 2px;
            color: #fff;
            font-size: 14px;
            text-align: center;
            cursor: pointer;
          }
        }
        p{
          margin-top: 15px;
          width: 100%;
          text-align: center;
          font-size: 13px;
          color: #666;
        }
      }
      .materialItem.active{
        .img-box{
          border-color: #ff7200;
        }
        .search{
          background-color: rgba(255, 114, 0, 0.2);
        }
      }
    }
    .previewRight{
      width: 650px;
      height: 100%;
      background: #FFFFFF;
      .preview-img{
        padding: 15px;
        height: 865px;
        .preview-tag{
          width: 100%;
          height: 100%;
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
      font-size: 14px;
      color: #FFFFFF;
      cursor: pointer;
      margin-left: 15px;
    }
    .plainBtn{
      display: inline-block;
      height: 30px;
      line-height: 30px;
      background: rgba(255,114,0,0.1);
      border-radius: 2px;
      border: 1px solid #FF7200;
      color: #FF7200;
      border-radius: 2px;
      padding: 0 15px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-size: 14px;
      cursor: pointer;
      margin-left: 15px;
    }
    .txtBtn{
      display: inline-block;
      height: 30px;
      line-height: 30px;
      border: 1px solid #FF7200;
      color: #FF7200;
      border-radius: 2px;
      padding: 0 15px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-size: 14px;
      cursor: pointer;
      margin-left: 15px;
    }
  }
}

.loadingDia{
  &::v-deep .el-dialog__body, &::v-deep .el-dialog__header {
    padding: 0;
    border-radius: 16px;
  }
  ::v-deep .el-dialog{
    background: none;
    box-shadow: none;
  }
  .loadingDiaCon{
    width: 300px;
    height: 220px;
    position: relative;
    border-radius: 16px;
    background-image: url('@/assets/images/tradeMarkSales/loading-bg.png');
    background-size: 300px 220px;
    background-repeat: no-repeat;
    background-position: center;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    // .wra{
    //   display: flex;
    //   align-items: center;
    //   justify-content: center;
    // }
    .loading-spinner {
      border: 4px solid rgba(0, 0, 0, 0.1);
      border-top: 4px solid #ff7200;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin-left: 5px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .txt{
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      font-size: 14px;
      color: #222222;
      margin-top: 20px;
    }
  }
}
.emailShareDialog{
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
  .emailShareContent{
    padding: 24px 30px;
    box-sizing: border-box;
    background: #fff;
    .lineItem{
      display: flex;
      align-items: center;
      margin-bottom: 24px;
    }
    .label{
      font-weight: 400;
      font-size: 12px;
      color: #666666;
      width: 45px;
    }
    .cont{
      font-weight: 400;
      font-size: 12px;
      color: #222222;
    }
    .emailInput{
      width: 310px;
      font-size: 12px;
      ::v-deep .el-input__inner{
        height: 32px;
      }
    }
  }
  .dia-footer {
    text-align: right;
    margin-top: 70px;
    .btn {
      width: 100px;
      font-size: 14px;
    }
  }
}
</style>