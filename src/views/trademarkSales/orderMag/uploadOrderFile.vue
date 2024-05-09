<template>
  <div id="uploadOrderFile">
    <div class="uploadTransfereeDocs" v-if="uploadType == 1">
      <div class="container">
        <div class="section">
          <div class="section-title" style="line-height: 34px;padding-right: 35px;padding-bottom: 6px;">主体性质
          </div>
          <el-radio-group class="groupBox" style="" v-model="accountType" @change="onChangeAccountType"
            :disabled="radioDisabled">
            <el-radio-button label="1">企业账号</el-radio-button>
            <el-radio-button label="2">个人账号</el-radio-button>
          </el-radio-group>
        </div>
        <div class="section" :key="imgKey">
          <div class="section-title" style="padding: 0;">相关材料</div>
          <div v-if="accountType == 1">
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">营业执照</span>
              </div>
            </div>
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证头像面</span>
              </div>
            </div>
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证国徽面</span>
              </div>
            </div>
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证正反面</span>
              </div>
            </div>
          </div>
          <div v-if="accountType == 2">
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证头像面</span>
              </div>
            </div>
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证国徽面</span>
              </div>
            </div>
            <div class="fileItem">
              <div class="upload-box">
                <el-upload v-show="!applicantIdMap['11']" ref="11" action=""
                  :on-change="(file, fileList) => onUploadChange(file, fileList, '营业执照')" :auto-upload="false"
                  :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1">
                  <div class="upload-item">
                    <div class="upload-item-no">
                      <i class="el-icon-plus icon-size"></i>
                      <span>上传文件</span>
                    </div>
                  </div>
                </el-upload>
                <div class="upload-item upload-hover" v-show="applicantIdMap['11']">
                  <img class="file-img" :src="applicantIdMap['11']" alt=""
                    v-if="applicantIdMap['11'] && (applicantIdMap['11'].indexOf('.pdf') == -1)" />
                  <img class="file-img" :src="pdf" alt="" v-else />
                  <div class="upload-hove-loading">
                    <p @click="onPreview('11')">查看大图</p>
                    <p @click="againUpload('11')">重新上传</p>
                  </div>
                </div>
                <span class="applicantfileFoot">身份证正反面</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="uploadCertificate" v-if="uploadType == 2">
      uploadCertificate
    </div>
    <div class="uploadAppReceipt" v-if="uploadType == 3">
      uploadAppReceipt
    </div>
    <div class="section bottom">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" @click="save">保存</el-button>
    </div>
  </div>
</template>

<script>
  export default {
    name: '',
    props: {
      uploadType: {
        type: Number,
        default: 1
      },
    },
    components: {},
    data() {
      return {
        applicantIdMap: {},
        accountType: 1,
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      windowClose() {
        this.$emit('closeDialog')
      },
      save() {},
    },
  }
</script>

<style lang='scss' scoped>
  #uploadOrderFile {
    padding-bottom: 70px;

    .uploadTransfereeDocs {

      .container {
        padding: 10px;
        padding-top: 0;
        box-sizing: border-box;
      }

      .section {
        display: inline-block;
        width: 100%;
        min-height: 34px;
        background-color: #fff;
        padding: 0px 30px 10px;
        margin-top: 10px;
        box-sizing: border-box;
      }

      .section-title {
        font-weight: bold;
        font-size: 14px;
        color: #222222;
        line-height: 20px;
        padding-bottom: 16px;
      }

      .groupBox {
        ::v-deep .el-radio-button__inner {
          width: 120px;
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

      .fileItem {
        float: left;
        width: 90px;
        margin-right: 16px;
      }

      .upload-box {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-right: 16px;
        margin-top: 16px;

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
        }

        .upload-item {
          width: 90px;
          height: 128px;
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

    .uploadCertificate {}

    .uploadAppReceipt {}

    .bottom {
      display: inline-block;
      width: 100%;
      min-height: 34px;
      background-color: #fff;
      padding: 16px 30px;
      margin-top: 10px;
      box-sizing: border-box;
      position: absolute;
      bottom: 0;
      right: 0;
      text-align: right;

      ::v-deep .el-button--default {
        width: 72px;
        height: 32px;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        padding: 8px 20px;
      }

      ::v-deep .el-button--primary {
        width: 72px;
        height: 32px;
        border-radius: 2px;
        padding: 8px 20px;
      }
    }
  }
</style>