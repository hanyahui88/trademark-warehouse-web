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
                <span @click="generateMaterial(material)">生成文件</span>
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
          <div class="txt">合同生成中，请稍后...</div>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      v-dialogDrag
      title="错误信息"
      class="errorTipDialog"
      :close-on-click-modal="false"
      :visible.sync="errorTipDialog"
      :show-close="true"
      width="370px"
      center
      top="25vh"
    >
      <div class="tipContent">
        <p>亲~交易合同/材料生成出现点状况，请重新生成!</p>
      </div>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button
          type="primary"
          size="small"
          class="reLoadBtn"
          @click="againGenerateContract()"
        >重新生成</el-button>
      </span>
    </el-dialog>

  </div>
</template>
<script>
import { generateContract, downMaterialZip, confirmContract } from '@/apis/trademarkSales/contractMag';
export default{
  data(){
    return{
      homeLoading: false,
      contractNo: '',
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

      brandWordFile: '',
      errorTipDialog: false,
    }
  },
  mounted(){
    this.contractNo = this.$route.query.contractNo;
    this.generateMaterial();//生成材料
  },
  methods: {
    generateMaterial(){
      let params = {
        contractNo: this.contractNo
      }
      this.innerVisible = true;
      this.brandTransZrFile = '';
      this.brandWordFile = '';
      generateContract(params).then(res=>{
        this.innerVisible = false;
        if(res.code==='00000'){
          let attachmentList = res.data.attachmentList;
          for(var i = 0; i < attachmentList.length; i++){
            if(attachmentList[i].contractType==5 && attachmentList[i].roleType==1){
              this.brandTransZrFile = attachmentList[i]['contractUrl'].indexOf("http://") > -1 || attachmentList[i]['contractUrl'].indexOf("https://") > -1 ? attachmentList[i]['contractUrl'] : this.UPLOAD_OSS_URL + attachmentList[i]['contractUrl'];;
              continue;
            }
            if(attachmentList[i].contractType==6 && attachmentList[i].roleType==1){
              this.brandWordFile = attachmentList[i]['contractUrl'].indexOf("http://") > -1 || attachmentList[i]['contractUrl'].indexOf("https://") > -1 ? attachmentList[i]['contractUrl'] : this.UPLOAD_OSS_URL + attachmentList[i]['contractUrl'];;
              continue;
            }
          }
          this.materialList[0].hasGenerate = this.brandTransZrFile ? true : false;
          this.getBrandMaterial(1,5,true);
        } else {
          this.errorTipDialog = true;
        }
      }).catch(err=>{
        this.errorTipDialog = true;
      });
    },
    againGenerateContract(){
      this.errorTipDialog = false;
      this.generateMaterial();
    },
    getBrandMaterial(role,type,hasGenerate){
      var _this = this;
      switch (type){
        case 5:
          this.previewFileUrl = _this.brandTransZrFile;
      }
    },
    downloadZip(){
      if(!this.brandWordFile){
        this.errorTipDialog = true;
        return
      }
      window.location = this.brandWordFile;
      this.$message.success('下载成功，请查看浏览器下载内容');
    },
    // 关闭弹窗
    goBack() {
      this.clickNum = 6;
      this.previewFileUrl = require('@/assets/images/tradeMarkSales/zhanwei.png');
      this.brandTransZrFile = '';
      this.brandWordFile = '';
      this.$router.push({
        path: '/contractGenerate',
        query: {
          contractNo: this.contractNo,
          type: 'edit'
        }
      })
    },
    handleGenerateContract(){
      this.homeLoading = true;
      let params = {
        contractNo: this.contractNo,
      }
      confirmContract(params).then(res=>{
        this.homeLoading = false;
        if(res.code==='00000'){
          this.$message.success('恭喜！合同确认成功');
          setTimeout(() => {
            this.$router.push({path: '/contractMag',})
          }, 500);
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
      width: 750px;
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
      width: 140px;
      text-align: center;
      display: inline-block;
      height: 32px;
      line-height: 32px;
      background: #FF7200;
      border-radius: 2px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-size: 14px;
      color: #FFFFFF;
      cursor: pointer;
      margin-left: 15px;
      &:hover {
        background: #FF7200;
        opacity: 0.8;
        color: #fff;
      }
    }
    .plainBtn{
      width: 140px;
      text-align: center;
      display: inline-block;
      height: 30px;
      line-height: 30px;
      background: rgba(255,114,0,0.1);
      border-radius: 2px;
      border: 1px solid #FF7200;
      color: #FF7200;
      border-radius: 2px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-size: 14px;
      cursor: pointer;
      margin-left: 15px;
      &:hover {
        background: #FF7200;
        color: #FFFFFF;
      }
    }
    .txtBtn{
      width: 140px;
      text-align: center;
      display: inline-block;
      height: 30px;
      line-height: 30px;
      border: 1px solid #FF7200;
      color: #FF7200;
      border-radius: 2px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-size: 14px;
      cursor: pointer;
      margin-left: 15px;
      &:hover {
        background: #FFF7F1;
        color: #ff7200;
      }
    }
  }
}

.errorTipDialog{
  .tipContent{
    text-align: center;
    img{
      width: 150px;
    }
    p{
      line-height: 30px;
      margin-top: 15px;
    }
    span{color: red}
  }
  .reLoadBtn{
    background-color: #ff7200;
    border-color: #ff7200;
    color: #FFFFFF;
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
      margin: 0 auto;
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

</style>