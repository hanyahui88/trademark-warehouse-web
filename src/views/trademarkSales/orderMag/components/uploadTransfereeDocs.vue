<template>
  <div id="uploadTransfereeDocs" v-loading="loading">
    <div class="uploadWra" :class="limit==1?'uploadWra-one':''">
      <el-upload ref="contract" action="" :on-change="(file, fileList) => onUploadChange(file, fileList, 'contract')"
        :multiple="limit == 1 ? false : true" :auto-upload="false" :show-file-list="false" :limit="limit">
        <div class="upload-item">
          <div class="upload-item-no">
            <img class="icon-add" src="@/assets/images/tradeMarkSales/icon-add.png" alt="" />
            <span class="tips"><span>点击上传</span>支持PDF、jpg、png格式</span>
          </div>
        </div>
      </el-upload>
      <div class="fileWra">
        <div class="file-item" v-for="(item, index) in fileList" :key="index" @mouseover="handleMouseover(item)"
          @mouseleave="handleMouseleave(item)">
          <div class="fileL">
            <img src="@/assets/images/tradeMarkSales/icon-success.png" alt="" />
            <span style=" max-width: 290px;
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;">{{ splitByLastDot(item.name)[0]}}</span>{{ '.'+ splitByLastDot(item.name)[1] }}
          </div>
          <div v-show="item.isHover" class="fileR">
            <span class="ck" @click="handleView(item)">查看</span>
            <span class="sc" @click="handleDelete(item, index)">删除</span>
          </div>
        </div>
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
      }
    },
    data() {
      return {
        fileList: [],
        loading: false,
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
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
        // TODO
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
        margin-top: 12px;

        .file-item {
          padding: 0 8px;
          height: 36px;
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
    }

    .uploadWra-one {
      // height: 130px;
    }
  }
</style>