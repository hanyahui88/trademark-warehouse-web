<template>
  <div id="uploadTransfereeDocs" v-loading="loading">
    <div class="uploadWra" :class="limit==1?'uploadWra-one':''">
      <el-upload ref="contract" action="" :on-change="(file, fileList) => onUploadChange(file, fileList, 'contract')"
        :multiple="limit == 1 ? false : true" :auto-upload="false" :show-file-list="false" :limit="limit">
        <div class="upload-item">
          <div class="upload-item-no" v-if="fileList.length==0">
            <img class="icon-add" src="@/assets/images/tradeMarkSales/icon-add.png" alt="" />
            <span class="tips"><span>点击上传</span>支持PDF、jpg、png格式</span>
          </div>
          <div class="fileWra" v-if="fileList.length>0">
            <div class="file-item" v-for="(item, index) in fileList" :key="index" @mouseover="handleMouseover(item)"
              @mouseleave="handleMouseleave(item)">
              <div class="fileL">
                <img src="@/assets/images/tradeMarkSales/icon-success.png" alt="" />
                <span style=" max-width: 290px;height: 16px;line-height: 16px;text-overflow: ellipsis;overflow: hidden;white-space: nowrap;">{{ splitByLastDot(item.name)[0]}}</span>{{ '.'+ splitByLastDot(item.name)[1] }}
              </div>
              <div v-show="item.isHover" class="fileR">
                <span class="ck" @click="handleView(item)">查看</span>
                <span class="sc" @click.stop="handleDelete(item, index)">删除</span>
              </div>
            </div>
          </div>
        </div>
      </el-upload>
      <div class="dateSelect" :key="dateKey">
        <span>到款日期：</span>
        <el-date-picker :disabled="uploadId.length>0" v-model="dateSelect" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" placeholder="选择日期时间"></el-date-picker>
        <img src="@/assets/images/tradeMarkSales/icon-calendar1.png" alt="" />
      </div>
    </div>
  </div>
</template>

<script>
  import {
    zyImgUpload
  } from '@/apis/common/common';
  export default {
    name: '',
    components: {},
    props: {
      limit: {
        type: Number,
        default: 1,
      },
      uploadRow: {
        type: Object,
        default: () => {}
      },
      uploadId: {
        type: String,
        default: ''
      },
      uploadType: {
        type: Number,
        default: 0
      },
    },
    data() {
      return {
        fileList: [],
        loading: false,
        dateSelect: null,
        dateKey:0,
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      if (this.uploadType == 110) {
        this.dateSelect = this.uploadRow.items[0].paymentTime||this.getCurrentTime()
      } else if (this.uploadType == 115) {
        this.dateSelect = this.uploadRow.items[1].paymentTime||this.getCurrentTime()
      } else if (this.uploadType == 125) {
        this.dateSelect = this.uploadRow.items[0].paymentTime||this.getCurrentTime()
      }
      this.dateKey++
    },

    methods: {
      getCurrentTime() {
        let curYear = new Date().getFullYear().toString();
        let curMonth =
          new Date().getMonth() + 1 < 10 ?
          "0" + (new Date().getMonth() + 1).toString() :
          (new Date().getMonth() + 1).toString();
        let curDate =
          new Date().getDate() < 10 ?
          "0" + new Date().getDate().toString() :
          new Date().getDate().toString();
        let curHour =
          new Date().getHours() < 10 ?
          "0" + new Date().getHours().toString() :
          new Date().getHours().toString();
        let curMin =
          new Date().getMinutes() < 10 ?
          "0" + new Date().getMinutes().toString() :
          new Date().getMinutes().toString();
        let curSec =
          new Date().getSeconds() < 10 ?
          "0" + new Date().getSeconds().toString() :
          new Date().getSeconds().toString();
        return curYear + '-' + curMonth + '-' + curDate + ' ' + curHour + ':' + curMin + ':' + curSec;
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
      handleFileUrl(file, name) {
        let myDate = new Date();
        let url =
          `zhongyuan/contract/${myDate.getFullYear() + (myDate.getMonth() + 1 < 10 ? '0' + (myDate.getMonth() + 1) : myDate.getMonth() + 1)  + (myDate.getDate() < 10 ? '0' + (myDate.getDate()) : myDate.getDate())}/${this.uploadRow.contractNo}/${myDate.getHours()+'' + myDate.getMinutes()+'' + myDate.getSeconds()+'' + myDate.getMilliseconds()+''}_${file.name}`;
        return url;
      },
      async onUploadChange(file, fileList, name) {
        const typeArr = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
        const isJPG = typeArr.indexOf(file.raw.type) !== -1;
        const isLt2M = file.size / 1024 / 1024 < 1;
        if (!isJPG) {
          this.$message.warning('只能是jpg、png或pdf格式!');
          this.$refs.contract.clearFiles();
          return;
        }
        let fileUrl = this.handleFileUrl(file, name);
        let res = await this.uploadFile(file, fileUrl);
        this.loading = false
        this.handleAvatarSuccessPDF(res, file, name, {
          type: '',
          ocr: false
        });
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        let self = this;
        if (res.code == 9091 && res.subCode == 10002) {
          this.fileList = [];
          let obj = {
            name: file.name,
            fileUrl: res.data,
            isHover: false
          };
          this.fileList.push(obj);
        } else {
          self.$message.warning(res.subMessage);
        }
        self.$refs[name].clearFiles();
      },
      handleMouseover(obj) {
        this.$set(obj, 'isHover', true);
      },
      handleMouseleave(obj) {
        this.$set(obj, 'isHover', false);
      },
      handleView(obj) {
        let fileUrl = obj.fileUrl.indexOf("http://") > -1 || obj.fileUrl.indexOf("https://") > -1 ? obj.fileUrl : this
          .baseUrl + obj.fileUrl;
        window.open(fileUrl, "_blank");
      },
      handleDelete() {
        this.fileList = [];
        this.$refs.contract.clearFiles();
      },
      // 保存
      handleSave() {
        if (!this.fileList || this.fileList.length == 0) {
          this.$message.error('请上传合同附件');
          return;
        }
        let params = {

        };
        this.loading = true;
        followUpFeedback(params).then(res => {
          this.loading = false;
          if (res.code == '00000') {
            this.$message.success('操作成功');
            this.$emit('updateSuccess');
            this.handleCloseDialog();
          }
        })
      },
      splitByLastDot(str) {
        var lastDotIndex = str.lastIndexOf('.');
        if (lastDotIndex !== -1) {
          var part1 = str.substring(0, lastDotIndex);
          var part2 = str.substring(lastDotIndex + 1);
          return [part1, part2];
        }
        return [str, ''];
      }
    },
  }
</script>

<style lang='scss' scoped>
  #uploadTransfereeDocs {
    padding: 24px 30px;
    box-sizing: border-box;
    background: #fff;

    .footer {
      text-align: right;

      .btn {
        width: 100px;
        font-size: 14px;
      }
    }

    ::v-deep .el-upload {
      width: 100%;
    }

    .upload-item {
      width: 100%;
      height: 100px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px dashed #ccc;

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

        .icon-add {
          width: 22px;
          margin-bottom: 8px;
        }

        .tips {
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #CCCCCC;

          span {
            color: #ff7200;
            margin-right: 5px;
          }
        }
      }
    }

    .uploadWra {
      height: 240px;

      .fileWra {
        display: flex;
        height: 100%;
        align-items: center;

        .file-item {
          padding: 0 8px;
          height: 36px;
          width: 100%;
          background: #ffffff;
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: space-between;

          &:hover {
            background: #F5F5F5;
          }

          .fileL {
            display: flex;
            align-items: center;
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 13px;
            color: #333333;

            img {
              width: 14px;
              height: 14px;
              margin-right: 8px;
            }
          }

          .fileR {
            display: flex;
            align-items: center;
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 12px;

            .ck {
              color: #333333;
              text-decoration: underline;
              cursor: pointer;
            }

            .sc {
              color: #FF4422;
              text-decoration: underline;
              cursor: pointer;
              margin-left: 18px;
            }
          }
        }
      }
      .dateSelect{
        margin-top: 20px;
        display: flex;
        position: relative;
        span{
          display: inline-block;
          width: 80px;
          height: 32px;
          line-height: 32px;
          font-size: 13px;
          color: #666666;
        }
        ::v-deep .el-input{
          display: inline-block;
          width: 100%;
          height: 32px;
          line-height: 32px;
          .el-input__inner{
            width: 100%;
            height: 32px;
            line-height: 32px;
            padding-left: 10px;
          }
          .el-input__icon{
            line-height: 32px;
          }
          .el-icon-time{
            display: none;
          }
          .el-input__suffix{
            display: none
          }
        }
        img{
          display: inline-block;
          width: 20px;
          height: 20px;
          position: absolute;
          right: 10px;
          top: 5px;
        }
      }
    }

    .uploadWra-one {
      // height: 130px;
    }
  }
</style>