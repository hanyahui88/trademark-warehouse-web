<template>
  <div class="container">


    <div class="top-section">
      <div class="flex-container">
        <div class="image-area">
          <img src="@/assets/images/common/ewm.png" alt="" />
        </div>
        <div class="text-area">
          <div class="first-row">
            <div class="text">
              <span class="brandName">D哒出行</span>
              <div class="status">
                <span>已注册</span>
                <el-tooltip class="item" effect="light" content="" placement="bottom">
                  <i class="el-icon-warning-outline"></i>
                  <div slot="content">
                    <div class="brandProcess">
                      <p>商标流程</p>
                      <el-timeline :reverse="reverse">
                        <el-timeline-item v-for="(activity, index) in activities" :key="index"
                          :timestamp="activity.timestamp">
                          {{ activity.content }}
                        </el-timeline-item>
                      </el-timeline>
                    </div>
                  </div>
                </el-tooltip>
              </div>
            </div>
          </div>
          <div class="top">
            <el-descriptions title="" :column="3">
              <el-descriptions-item label="商标类别">09类 科学仪器
                <span class="brandTypeId">43981209></span>
              </el-descriptions-item>

              <el-descriptions-item label="申请人名">何建国
                <el-tooltip class="item" effect="light" content="" placement="bottom">
                  <i class="el-icon-warning-outline"></i>
                  <div slot="content">
                    已申请 231 件，已注册 192 件，已转让 69件，转让补正 0 件
                  </div>
                </el-tooltip>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions title="" :column="1">
              <el-descriptions-item label="关键日期">2020-09-10申请 2021-01-20初审 1728公告 2021-04-21注册 1740公告
                2031-04-20失效2020-09-10申请 2021-01-20初审 1728公告 2021-04-21注册 1740公告 2031-04-20失效
              </el-descriptions-item>
              <el-descriptions-item label="适用范围">
                <el-tooltip class="item" effect="light" content="计算机软件(已录制)；人脸识别设备；电子计算机软件(已录制)；人脸识别设备；电子"
                  placement="top-start">
                  <span>
                    计算机软件(已录制)；人脸识别设备；电子计算机软件(已录制)；人脸识别设备；电子
                  </span>
                </el-tooltip>
              </el-descriptions-item>
              <el-descriptions-item label="有效群组">0901；0902；0904；0907；0901；0902；0904；0907；</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
        <div class="regCert">
          <div class="bod"></div>
          <div class="upload-box">
            <span class="fileTitle">电子版注册证</span>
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
                <p @click="onPreview('applicantProxy')">查看</p>
                <p @click="againUpload('applicantProxy')">下载</p>
                <p @click="onDelete('applicantProxy')">重传</p>
              </div>
            </div>
          </div>
          <div class="upload-box">
            <span class="fileTitle">纸质版注册证</span>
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
                <p @click="onPreview('applicantProxy')">查看</p>
                <p @click="againUpload('applicantProxy')">下载</p>
                <p @click="onDelete('applicantProxy')">重传</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-section">
      <div class="left-section">
        <div class="elTabs">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="设计信息" name="1">
              <el-descriptions border :column="1" size="small">
                <el-descriptions-item label="商标名称">kooriookami</el-descriptions-item>
                <el-descriptions-item label="所属标签">18100000000</el-descriptions-item>
                <el-descriptions-item label="商标形式">苏州市</el-descriptions-item>
                <el-descriptions-item label="商标属性">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="来源方式">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="品牌释义">
                  <span style="max-width: 800px;display: inline-block;">
                    江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道江苏省苏州市吴中区吴中大道1
                    1188 号
                  </span>
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
            <el-tab-pane label="销售信息" name="2">
              <el-descriptions border :column="1" size="small">
                <el-descriptions-item label="销售价格">kooriookami</el-descriptions-item>
                <el-descriptions-item label="销售状态">18100000000</el-descriptions-item>
                <el-descriptions-item label="挂售状态">苏州市</el-descriptions-item>
                <el-descriptions-item label="所属仓库">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="销售备注">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="咨询次数">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="上架日期">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="下架日期">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="下架原因">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
            <el-tab-pane label="交易信息" name="3">
              <el-descriptions border :column="1" size="small">
                <el-descriptions-item label="成交价格">kooriookami</el-descriptions-item>
                <el-descriptions-item label="成交日期">18100000000</el-descriptions-item>
                <el-descriptions-item label="交易状态">苏州市</el-descriptions-item>
                <el-descriptions-item label="交易渠道">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
                <el-descriptions-item label="交易人员">江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div class="lower-left-section">
          <div class="upload-box">
            <span class="fileTitle">图样效果图</span>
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
                <p @click="onPreview('applicantProxy')">查看</p>
                <p @click="againUpload('applicantProxy')">下载</p>
                <p @click="onDelete('applicantProxy')">重传</p>
              </div>
            </div>
          </div>
          <div class="upload-box">
            <span class="fileTitle">应用效果图</span>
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
                <p @click="onPreview('applicantProxy')">查看</p>
                <p @click="againUpload('applicantProxy')">下载</p>
                <p @click="onDelete('applicantProxy')">重传</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="right-section">
        <span
          style="display: inline-block;font-size: 14px;font-weight: bold;color: #373737;line-height: 20px;margin-bottom: 16px;">操作记录</span>
        <div class="operationRecords">
          <el-timeline>
            <el-timeline-item v-for="(item, index) in [1,1,1,1,1,,1,11,,1,1,1,1,1,1,1,1,1,1]" :key="index"
              timestamp="2024-01-01 15:33:46" placement="top">
              <div style="display: flex;">
                <span class="source">平台</span>
                <el-tooltip class="item" effect="light" content="计算机软件(已录制)；人脸识别设备；电子计算机软件(已录制)；人脸识别设备；电子"
                  placement="top-start">
                  <span class="info">修改了商标状态为【下架】，原因：交易成交修改了商标状态为【下架】，原因：交易成交</span>
                </el-tooltip>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    getWarehouseById,
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import _validate from "@/utils/js/validate.js";
  export default {
    data() {
      return {
        reverse: true,
        activities: [{
          content: '商标注册申请 | 注册证发文',
          timestamp: '2021-06-02'
        }, {
          content: '商标注册申请 | 注册证发文',
          timestamp: '2021-06-03'
        }, {
          content: '商标注册申请 | 注册证发文',
          timestamp: '2021-06-06'
        }, {
          content: '商标注册申请 | 注册证发文',
          timestamp: '2021-06-05'
        }, {
          content: '商标注册申请 | 注册证发文',
          timestamp: '2021-06-04'
        }, ],
        activeTab: '1',
        applicantData: {},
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
      };
    },
    mounted() {
      this.getWarehouseById();
    },
    methods: {
      async getWarehouseById() {
        await getWarehouseById({
          idStr: this.$route.query.brandId
        }).then(res => {
          console.log(res);
        })
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        console.log(res);
        let self = this;
        if (res.code == 9091 && res.subCode == 10002) {
          if (!_validate.checkListEmpty(res.data.urls)) {
            self.applicantProxy = res.data.urls[0];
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

<style lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  .container {
    padding: 10px;
    padding-top: 0px;
    box-sizing: border-box;

    .top-section {
      width: 100%;
      height: 180px;
      margin-bottom: 10px;

      .flex-container {
        height: 180px;
        background: #FFFFFF;
        box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
        border-radius: 4px;
        box-sizing: border-box;
        padding: 20px;
        padding-right: 8px;
        display: flex;
        align-items: flex-start; // 保证在顶部对齐

        .image-area {
          width: 140px;
          height: 140px;
          border-radius: 4px;
          border: 1px solid #E4E4E4;

          img {
            width: 140px;
            height: 140px;
            object-fit: cover; // 保证图片覆盖整个区域
          }
        }

        .text-area {
          display: flex;
          flex-direction: column;
          justify-content: space-around; // 文字区域内部上下间隔平均分布
          margin-left: 20px; // 与图片区域的间隔
          margin-right: 50px; // 与图片区域的间隔

          .first-row {
            display: flex;
            justify-content: space-between; // 保证文字和按钮在两侧
            padding-bottom: 10px;

            .text {
              display: flex;
              align-items: center;

              // 文字样式
              .brandName {
                font-size: 20px;
                font-family: MicrosoftYaHei, MicrosoftYaHei;
                font-weight: bold;
                color: #373737;
                line-height: 26px;
              }

              .status {
                margin-left: 12px;
                width: 74px;
                height: 22px;
                line-height: 22px;
                text-align: center;
                background: rgba(255, 114, 0, 0.1);
                border-radius: 1px;
                font-size: 12px;
                font-family: MicrosoftYaHei;
                color: #FF7200;
              }
            }

            .button {
              // 按钮样式
            }
          }

          .top {
            .el-descriptions-item__label {
              font-size: 12px;
              color: #999999;
            }

            .el-descriptions-item__content {
              font-size: 12px;
              display: inline-block !important;
              text-overflow: ellipsis;
              overflow: hidden;
              white-space: nowrap;
            }
          }

          .brandTypeId {
            font-size: 12px;
            color: #FF7200;
            text-decoration: underline;
            margin-left: 8px;
            cursor: pointer;
          }

          .el-icon-warning-outline {
            margin-left: 8px;
          }

          .text-row {
            // 其他文本行的样式
          }
        }

        .regCert {
          display: flex;
          width: 275px;
          position: relative;

          .bod {
            width: 1px;
            height: 40px;
            background-color: #E4E4E4;
            margin-right: 50px;
            margin-top: 50px;
          }


        }
      }
    }

    .bottom-section {
      display: flex;
      justify-content: space-between;

      &>div {
        margin: 10px;
      }

      .left-section {
        width: 100%;
        margin: 0;

        .elTabs {
          height: 383px;
          background: #FFFFFF;
          box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #fff;
          padding: 10px 20px;
          padding-top: 0;
          box-sizing: border-box;

          .el-tabs__nav-wrap::after {
            display: none;
          }
        }

        .lower-left-section {
          height: 167px;
          display: flex;
          margin-top: 10px;
          box-sizing: border-box;
          padding: 20px;
          background: #FFFFFF;
          box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
          border-radius: 4px;

          .upload-box {
            width: unset;
            margin-right: 23px;

            .upload-item {
              width: 94px;
              height: 94px;
              background: #FFFFFF;
            }

            .upload-hover {
              .file-img {
                width: 94px;
                height: 94px;
                background: #FFFFFF;
                object-fit: cover;
              }

              .upload-hove-loading {
                width: 94px;
                height: 94px;
              }
            }
          }
        }
      }

      .right-section {
        margin: 0;
        margin-left: 10px;
        display: inline-block;
        width: 30%;
        background: #FFFFFF;
        box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
        border-radius: 4px;
        box-sizing: border-box;
        padding: 20px;

        .operationRecords {
          overflow-y: auto;
          height: 480px;
          box-sizing: border-box;
          padding-right: 10px;
        }

        /*滑动条*/
        .operationRecords::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }

        .operationRecords::-webkit-scrollbar-track {
          background-color: #fefefe;
        }

        .operationRecords::-webkit-scrollbar-thumb {
          background-color: #EBECED;
          border-radius: 4px;
        }

        .source {
          font-size: 12px;
          color: #373737;
          line-height: 20px;
          margin-right: 8px;
          white-space: nowrap;
        }

        .info {
          display: inline-block;
          font-size: 12px;
          color: #666666;
          line-height: 20px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;

        }
      }
    }

    .upload-box {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 30px;

      .fileTitle {
        font-size: 13px;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 400;
        color: #373737;
        line-height: 19px;
        margin-bottom: 8px;
      }

      .upload-item {
        width: 80px;
        height: 113px;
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
          width: 80px;
          height: 113px;
          object-fit: cover;
        }

        .upload-hove-loading {
          position: absolute;
          top: 0;
          left: 0;
          width: 80px;
          height: 113px;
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

  .brandProcess {
    padding: 10px;

    p {
      font-size: 12px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      color: #222222;
      line-height: 20px;
      margin-bottom: 12px;
    }

    .el-timeline {
      .el-timeline-item {
        margin-left: 90px;
        padding-bottom: 8px;
      }

      .el-timeline-item__timestamp {
        position: absolute;
        top: -5px;
        left: -90px;
      }

      .el-timeline-item__content {
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #333333;
        line-height: 20px;
      }
    }
  }
</style>