<template>
  <!-- 商标转让信息 -->
  <div id="tmTransferData" v-loading="loading">
    <div class="itemTitle">
      <span class="title">商标转让信息</span>
      <div class="tip tipStyC" v-if="false">
        <img src="@/assets/images/common/warning04.png" alt="" />
        请上传公证书
        <span class="tipStyA">上传文件 2M 以内，支持PNG、JPG、PDF格式，如有多份请自行添加上传</span>
      </div>
      <div class="tip tipStyC" v-if="true">
        <img src="@/assets/images/common/warning04.png" alt="" />
        请上传《商标转让申请受理通知书》
        <span class="tipStyA">上传文件 2M 以内，支持PNG、JPG、PDF格式</span>
        <span class="tipStyB" style="text-decoration: underline;margin-left: 10px;cursor: pointer;"
          @click="watchZrslmb">查看示例</span>
      </div>
      <div class="tip tipStyC" style="margin-left: 10px;" v-if="false">
        《商标转让申请受理通知书》
      </div>
    </div>
    <div class="content">
      <div style="width: 100%;display: flex;overflow: auto;box-sizing: border-box;">
        <div v-for="(item, index) in detailInfo.order.showDtoList" :key="index"
          style="display: flex;margin-bottom: 10px;">
          <div class="upload-box" v-for="(brandItem, index) in item.tmInfoList" :key="index">
            <span v-if="imgKey">
              <el-upload v-show="!applicantIdMap[brandItem.regNo]" :ref="brandItem.regNo" action=""
                :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照', brandItem.regNo)"
                :auto-upload="false" :show-file-list="false" :limit="1">
                <div class="upload-item">
                  <div class="upload-item-no">
                    <i class="el-icon-plus icon-size"></i>
                    <span>上传文件</span>
                  </div>
                </div>
              </el-upload>
              <div class="upload-item upload-hover" v-show="applicantIdMap[brandItem.regNo]">
                <img class="file-img" :src="applicantIdMap[brandItem.regNo]" alt=""
                  v-if="applicantIdMap[brandItem.regNo] && (applicantIdMap[brandItem.regNo].indexOf('.pdf') == -1)" />
                <img class="file-img" :src="pdf" alt="" v-else />
                <div class="upload-hove-loading">
                  <p @click="onPreview(brandItem.regNo)">查看大图</p>
                  <p @click="againUpload(brandItem.regNo)">重新上传</p>
                </div>
              </div>
            </span>
            <span class="applicantfileFoot">
              <p>{{ brandItem.tmName }}</p>
              <p>{{ cgList[brandItem['intCls'] - 1] ? cgList[brandItem['intCls'] - 1]['dictLabel'] : '--' }}</p>
              <p>{{ brandItem.regNo }}</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import _validate from "@/utils/js/validate.js";
  import pdf from "@/assets/images/common/icon-pdf.png";
  import {
    sysDict,
    zyImgUpload
  } from '@/apis/common/common';
  import {
    saveOneContractFile
  } from '@/apis/trademarkSales/contractMag';
  import {
    mapState
  } from 'vuex';
  export default {
    props: {
      detailInfo: {
        type: Object,
        default: () => {
          return {}
        }
      }
    },
    name: '',
    components: {},
    data() {
      return {
        imgKey: 1,
        pdf: pdf,
        applicantIdMap: {},
        attachmentList: [],
        cgList: [],
        tmInfoList: [],
        uploaderIdMap: {},
        loading: false,
      };
    },
    computed: {
      ...mapState("userInfo", {
        userInfo: state => state.warehouseLoginInfoOffice,
      }),
    },
    watch: {
      detailInfo(newVal) {
        newVal.orderFileList.forEach((element, index) => {
          newVal.order.showDtoList.forEach(el => {
            el.tmInfoList.forEach(ell => {
              if (ell.regNo == element.regNo) {
                this.applicantIdMap[ell.regNo] = element.contractUrl
                this.uploaderIdMap[ell.regNo] = element.id
              }
            });
            if (el.regNo == element.regNo) {
              this.applicantIdMap[el.regNo] = element.contractUrl
              this.uploaderIdMap[el.regNo] = element.id
            }
          });
        });
      }
    },
    created() {},
    mounted() {
      this.getCategory();
      if (this.detailInfo) {
        this.detailInfo.orderFileList.forEach((element, index) => {
          this.detailInfo.order.showDtoList.forEach(el => {
            el.tmInfoList.forEach(ell => {
              if (ell.regNo == element.regNo) {
                this.applicantIdMap[ell.regNo] = element.contractUrl
                this.uploaderIdMap[ell.regNo] = element.id
              }
            });
            if (el.regNo == element.regNo) {
              this.applicantIdMap[el.regNo] = element.contractUrl
              this.uploaderIdMap[el.regNo] = element.id
            }
          });
        });
      }
    },

    methods: {
      getCategory() {
        sysDict({
          dictType: "BRAND_CLASS"
        }).then(res => {
          this.cgList = res.data
        })
      },
      async onUploadChange(file, fileList, name, item) {
        let isPDF = "";
        if (file.raw.type == "image/jpeg" || file.raw.type == "application/pdf" || file.raw.type == "image/png") {
          isPDF = file.raw.type;
        }
        const isLt2M = file.raw.size / 1024 / 1024 < 2;
        if (!isPDF) {
          this.$message.error("上传文件只能是 PNG、JPG、PDF 格式!");
          this.$refs[item][0].clearFiles();
        } else if (!isLt2M) {
          this.$message.error("上传文件大小不能超过 2MB!");
          this.$refs[item][0].clearFiles();
        } else {
          let fileUrl = this.handleFileUrl(file, name);
          let res = await this.uploadFile(file, fileUrl);
          this.loading = false
          this.handleAvatarSuccessPDF(res, file, name, {
            type: '',
            ocr: false
          }, item);
        }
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
        this.loading = true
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
                link.download = '商标转让申请受理通知书';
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
        self.$refs[name][0].$children[0].$refs.input.click();
      },
      // 上传限制PDF JPG 2
      beforeAvatarPJUpload(file) {
        let isPDF = "";
        if (file.type == "image/jpeg" || file.type == "application/pdf" || file.type == "image/png") {
          isPDF = file.type;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isPDF) {
          this.$message.error("上传文件只能是 PNG、JPG、PDF 格式!");
          return false
        } else if (!isLt2M) {
          this.$message.error("上传文件大小不能超过 2MB!");
          return false
        } else {
          return true
        }
      },
      handleFileUrl(file, name) {
        let myDate = new Date();
        let url =
          `zhongyuan/contract/${myDate.getFullYear() + (myDate.getMonth() + 1 < 10 ? '0' + (myDate.getMonth() + 1) : myDate.getMonth() + 1) + (myDate.getDate() < 10 ? '0' + (myDate.getDate()) : myDate.getDate())}/${this.detailInfo.order.contractNo}/${myDate.getHours() + '' + myDate.getMinutes() + '' + myDate.getSeconds() + '' + myDate.getMilliseconds() + ''}_${file.name}`;
        return url;
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj, item) {
        let self = this;
        let param = {
          id: this.uploaderIdMap[item] || null,
          contractNo: this.detailInfo.order.contractNo,
          contractType: 85,
          contractUrl: res.data,
          contractTypeName: "商标转让申请受理通知书",
          roleType: 1,
          orderNo: this.detailInfo.order.orderNo,
          regNo: item
        }
        saveOneContractFile(param);
        if (res.code == 9091 && res.subCode == 10002) {
          let params = {
            url: res.data,
          }
          if (!_validate.checkListEmpty(res.data)) {
            params['type'] = item;
            this.applicantIdMap[item] = res.data
          }
          if (this.attachmentList) {
            const hasMatchingType = this.attachmentList.some(element => {
              return element.type === params.type;
            });
            if (hasMatchingType) {
              this.attachmentList.forEach(element => {
                if (element.type === params.type) {
                  element.url = params.url;
                  element.type = params.type;
                  delete element.idStr;
                }
              });
            } else {
              this.attachmentList.push(params);
            }
          } else {
            this.attachmentList = [];
            this.attachmentList.push(params);
          }
          this.imgKey++
        }
        this.$refs[item][0].clearFiles();
        setTimeout(() => {
          this.$emit('getOrderDetail')
        }, 500);
      },
      watchZrslmb() {
        window.open('https://files.quandashi.com/moban/2024/05/13/5a13e430-d46e-4f43-84b4-8bca6b3f2a24/zrslmb.png');
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import './orderMagDetail.scss';

  #tmTransferData {
    .content {
      .upload-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-right: 20px;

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

          p {
            width: 100px;
            text-align: center;
            font-size: 12px;
            color: #999999;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          p:nth-of-type(1) {
            color: #222222;
          }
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
    }
  }
</style>