<template>
  <div class="trademarkDetails">
    <div class="left">
      <div class="left-top">

        <div class="flex-container">
          <div class="image-area">
            <img src="@/assets/images/common/ewm.png" alt="" />
          </div>
          <div class="text-area">
            <div class="first-row">
              <div class="text">
                <span>D哒出行</span>
                <span>已注册</span>
                <el-tooltip class="item" effect="dark" content="" placement="bottom">
                  <i class="el-icon-warning-outline"></i>
                  <div slot="content">
                    商标流程：<br />
                    2021-06-02 商标注册申请 | 注册证发文<br />
                    2021-04-21 商标注册申请 | 注册公告 商标注册公告（一）<br />
                    2021-01-20 商标注册申请 | 初审公告 商标初步审定公告<br />
                    2020-10-17 商标注册申请 | 受理通知书发文<br />
                    2020-09-10 商标注册申请 | 申请收文
                  </div>
                </el-tooltip>
              </div>
              <el-button class="button">更多商标信息>></el-button>
            </div>
            <div class="text-row">
              <span>2020-09-10申请</span>
              <span>2020-09-10申请</span>
              <span>2020-09-10申请</span>
              <span>2020-09-10申请</span>
              <span>2020-09-10申请</span>
            </div>
            <div class="text-row">
              申请人名：龙齐芳
              <el-tooltip class="item" effect="dark" content="" placement="bottom">
                <i class="el-icon-warning-outline"></i>
                <div slot="content">已申请 231 件，已注册 192 件，已转让 69件，转让补正 0 件</div>
              </el-tooltip>
            </div>
            <div class="text-row">适用范围：计算机软件(已录制)；人脸识别设备；电子体重秤；智能手机；汽车音响设备；自拍杆(手持单脚架)；电插头；电子防盗装置；3D眼镜；移动电源(可充电电池)</div>
            <div class="text-row">有效群组：0901；0902；0904；0907；0908；0909；0913；0920；0921；0922；</div>
          </div>
        </div>
      </div>
      <div class="left-middle">
        <div class="left-middle-left">
          <span class="title">设计信息</span>
          <el-table :data="tableData">
            <el-table-column prop="date" label="日期">
            </el-table-column>
            <el-table-column prop="name" label="姓名">
            </el-table-column>
            <el-table-column prop="address" label="地址">
            </el-table-column>
          </el-table>
        </div>
        <div class="left-middle-right">
          <span class="title">设计信息</span>
          <el-table :data="tableData">
            <el-table-column prop="date" label="日期">
            </el-table-column>
            <el-table-column prop="name" label="姓名">
            </el-table-column>
            <el-table-column prop="address" label="地址">
            </el-table-column>
          </el-table>
        </div>
        <div class="left-middle-right">
          <span class="title">设计信息</span>
          <el-table :data="tableData">
            <el-table-column prop="date" label="日期">
            </el-table-column>
            <el-table-column prop="name" label="姓名">
            </el-table-column>
            <el-table-column prop="address" label="地址">
            </el-table-column>
          </el-table>
        </div>
      </div>
      <div class="left-bottom">
        <div class="upload-box">
          <el-upload v-show="!applicantProxy" ref="applicantProxy" :action="uploadUrl" :on-success="
                  (response, file) => {
                    return handleAvatarSuccessPDF(
                      response,
                      file,
                      'applicantProxy',
                      { type: '', ocr: false }
                    );
                  }
                " :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
            :data="{ type: 5, fileSize: 0 }">
            <div class="upload-item">
              <div class="upload-item-no">
                <i class="el-icon-plus icon-size"></i>
                <span>上传文件</span>
              </div>
            </div>
          </el-upload>
          <div class="upload-item upload-hover" v-show="applicantProxy">
            <img class="file-img" :src="
                    applicantProxy.indexOf('http://') > -1 ||
                      applicantProxy.indexOf('https://') > -1
                      ? applicantProxy
                      : imgBaseUrl + applicantProxy
                  " alt="" />
            <div class="upload-hove-loading">
              <p @click="onPreview('applicantProxy')">预览</p>
              <p @click="againUpload('applicantProxy')">重新上传</p>
              <p @click="onDelete('applicantProxy')">删除</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="right">
      <div class="right-top">右侧上部</div>
      <div class="right-bottom">
        <span class="title">操作记录</span>
        <div class="recordItem">
          <span>2024-02-01 15:29:06</span>
          <span>【平台】</span>
          <span>修改了商标状态为【下架】，原因：交易成交</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'trademarkDetails',
    data() {
      return {
        applicantProxy: '',
        uploadUrl: `https://phoenix.quandashi.com/upload/upload`,
        imgBaseUrl: "https://tm-files.oss-cn-beijing.aliyuncs.com/",
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1517 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1519 弄'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1516 弄'
        }]
      }
    },
    methods: {
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        console.log(res);
        let self = this;
        self.loadingInstance.close();
        if (res.code == 9091 && res.subCode == 10002) {
          if (obj.ocr) {
            if (!_validate.checkListEmpty(res.data.url.urls)) {
              self.applicantData[name] = res.data.url.urls[0];
              if (obj.type == 0) {
                if (!_validate.checkEmpty(res.data.ocr)) {
                  if (_validate.checkEmpty(self.applicantData.applicantName)) {
                    self.applicantData.applicantName = res.data.ocr.words_result['姓名'].words;
                  }
                  if (_validate.checkEmpty(self.applicantData.applicantAddress)) {
                    self.applicantData.applicantAddress = res.data.ocr.words_result['住址'].words;
                  }
                  self.checkAddress();
                  if (_validate.checkEmpty(self.applicantData.idCard)) {
                    self.applicantData.idCard = res.data.ocr.words_result['公民身份号码'].words;
                  }
                  if (_validate.checkEmpty(self.effectiveDateStart) && !_validate.checkEmpty(res.data.ocr.words_result[
                      '签发日期'].words)) {
                    let year = res.data.ocr.words_result['签发日期'].words.toString().slice(0, 4);
                    let mounth = res.data.ocr.words_result['签发日期'].words.toString().slice(4, 6);
                    let date = res.data.ocr.words_result['签发日期'].words.toString().slice(6, 8);
                    self.applicantData.limitStartTime = year + '-' + mounth + '-' + date + " 00:00:00"
                    self.effectiveDateStart = year + '-' + mounth + '-' + date + " 00:00:00"
                  }
                  if (_validate.checkEmpty(self.effectiveDateEnd) && !_validate.checkEmpty(res.data.ocr.words_result[
                      '失效日期'].words)) {
                    let year = res.data.ocr.words_result['失效日期'].words.toString().slice(0, 4);
                    let mounth = res.data.ocr.words_result['失效日期'].words.toString().slice(4, 6);
                    let date = res.data.ocr.words_result['失效日期'].words.toString().slice(6, 8);
                    self.applicantData.limitEndTime = year + '-' + mounth + '-' + date + " 23:59:59"
                    self.effectiveDateEnd = year + '-' + mounth + '-' + date + " 23:59:59"
                  }
                }
              } else if (obj.type == 1) {
                if (!_validate.checkEmpty(res.data.ocr)) {
                  if (_validate.checkEmpty(self.applicantData.applicantName)) {
                    self.applicantData.applicantName = res.data.ocr.words_result['单位名称'].words;
                  }
                  if (_validate.checkEmpty(self.applicantData.applicantAddress)) {
                    self.applicantData.applicantAddress = res.data.ocr.words_result['地址'].words;
                  }
                  if (_validate.checkEmpty(self.applicantData.creditCode)) {
                    self.applicantData.creditCode = res.data.ocr.words_result['社会信用代码'].words;
                    if (self.applicantData.applicantType == 0 && self.applicantData.applicantDetailType == 2 && self
                      .applicantData.idCard == '') {
                      self.applicantData.idCard = self.applicantData.creditCode
                    }
                  }
                  if (_validate.checkEmpty(self.effectiveDateStart) && res.data.ocr.words_result['成立日期'].words != '无') {
                    self.applicantData.limitStartTime = res.data.ocr.words_result['成立日期'].words.replace('年', '-')
                      .replace('月', '-').replace('日', '') + ' 00:00:00'
                    self.effectiveDateStart = res.data.ocr.words_result['成立日期'].words.replace('年', '-').replace('月',
                      '-').replace('日', '') + ' 00:00:00'
                    self.applicantData.limitType = true;
                  }
                  self.checkAddress();
                  // if (_validate.checkEmpty(self.applicantData.limitEndTime) && res.data.ocr.words_result['有效期'].words != '无' && res.data.ocr.words_result['有效期'].words != '年月日') {
                  //   if (res.data.ocr.words_result['有效期'].words == '不约定期限' && res.data.ocr.words_result['有效期起始日期'].words != '无' && res.data.ocr.words_result['有效期起始日期'].words != '年月日') {
                  //     self.applicantData.limitEndTime = res.data.ocr.words_result['有效期起始日期'].words.replace('年', '-').replace('月', '-').replace('日', '') + ' 00:00:00'
                  //   } else {
                  //     self.applicantData.limitEndTime = res.data.ocr.words_result['有效期'].words.replace('年', '-').replace('月', '-').replace('日', '') + ' 23:59:59'
                  //   }
                  // }
                }
              }
            }
          } else {
            if (!_validate.checkListEmpty(res.data.urls)) {
              self.applicantData[name] = res.data.urls[0];
            }
          }
          if (name == 'applicantProxy') {
            self.genWtsJpgV2(res.data.urls[0]);
          }
        } else {
          self.$message.warning(res.subMessage);
        }
        self.$refs[name].clearFiles();
      },
      // 上传限制PDF JPG 2
      beforeAvatarPJUpload(file) {
        let isPDF = "";
        if (file.type == "image/jpeg" || file.type == "application/pdf") {
          isPDF = file.type;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        return new Promise((resolve, reject) => {
          if (!isPDF) {
            this.$message.error("上传文件只能是 PDF或JPG 格式!");
            reject();
          } else if (!isLt2M) {
            this.$message.error("上传文件大小不能超过 2MB!");
            reject();
          } else {
            this.loadingInstance = Loading.service({
              text: "上传中...",
            });
            resolve();
          }
        });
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
      onDelete(name) {
        let self = this;
        self.applicantData[name] = "";
      },
      // 重新上传
      againUpload(name) {
        let self = this;
        self.$refs[name].$children[0].$refs.input.click();
      },
    },
  };
</script>

<style scoped lang="scss">
  .trademarkDetails {
    display: flex;
    height: calc(100vh - 70px);
    gap: 10px;

    .left {
      width: 70%;
      display: flex;
      flex-direction: column;
      gap: 10px;

      .left-top {
        background-color: #f3f3f3;

        .flex-container {
          display: flex;
          align-items: flex-start; // 保证在顶部对齐

          .image-area {
            width: 100px; // 正方形的宽度
            height: 100px; // 正方形的高度

            img {
              width: 100%;
              height: 100%;
              object-fit: cover; // 保证图片覆盖整个区域
            }
          }

          .text-area {
            display: flex;
            flex-direction: column;
            justify-content: space-around; // 文字区域内部上下间隔平均分布
            margin-left: 10px; // 与图片区域的间隔

            .first-row {
              display: flex;
              justify-content: space-between; // 保证文字和按钮在两侧

              .text {
                // 文字样式
              }

              .button {
                // 按钮样式
              }
            }

            .text-row {
              // 其他文本行的样式
            }
          }
        }
      }

      .left-middle {
        flex: 2;
        display: flex;
        gap: 10px;

        .left-middle-left {
          flex: 1;
          background-color: #e0e0e0;

          .title {}

          dl {

            dd,
            dt {
              float: left;
            }
          }
        }

        .left-middle-right {
          flex: 1;
          background-color: #d0d0d0;
        }
      }

      .left-bottom {
        flex: 1;
        background-color: #c0c0c0;

        .upload-box {
          width: 100%;
          display: flex;
          align-items: flex-end;

          .upload-item {
            width: 114px;
            height: 160px;
            background: #f8f9f9;
            border-radius: 2px;
            border: 1px solid #f0f0f0;

            .upload-item-no {
              width: 100%;
              height: 100%;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              font-family: SourceHanSansSC-Normal, SourceHanSansSC;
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

            .file-img {
              width: 100px;
              height: 142px;
              object-fit: cover;
            }

            .upload-hove-loading {
              position: absolute;
              top: 0;
              left: 0;
              width: 114px;
              height: 160px;
              background: rgba(34, 34, 34, 0.8);
              color: #fff;
              display: none;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              p {
                width: 70px;
                height: 30px;
                text-align: center;
                line-height: 32px;
                line-height: 30px;
                border: 1px solid #fff;
                border-radius: 2px;
                margin-bottom: 8px;
                cursor: pointer;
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
            font-family: SourceHanSansSC-Normal, SourceHanSansSC;
            font-weight: 400;
            color: #999999;
            line-height: 20px;
            padding-left: 16px;
          }
        }
      }
    }

    .right {
      width: 30%;
      display: flex;
      flex-direction: column;
      gap: 10px;

      .right-top {
        flex: 1;
        background-color: #b0b0b0;
      }

      .right-bottom {
        flex: 1;
        background-color: #a0a0a0;
      }
    }
  }
</style>