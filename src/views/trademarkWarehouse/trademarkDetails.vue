<template>
  <div class="container" v-loading="belongLabelLoading">
    <div class="top-section">
      <div class="flex-container">
        <div class="image-area">
          <img
            v-if="detailObj.logoOriginalUrl"
            :src="
              detailObj.logoOriginalUrl.indexOf('http://') > -1 ||
              detailObj.logoOriginalUrl.indexOf('https://') > -1
                ? detailObj.logoOriginalUrl
                : imgBaseUrl + detailObj.logoOriginalUrl
            "
            alt=""
          />
          <div
            v-else
            style="
              color: #ccc;
              font-size: 12px;
              width: 140px;
              line-height: 140px;
              text-align: center;
            "
          >
            - 暂无图样 -
          </div>
        </div>
        <div class="text-area">
          <div class="first-row">
            <div class="text">
              <span class="brandName">{{ detailObj.tmName }}</span>
              <div class="status">
                <span>{{ detailObj.statusName }}</span>
                <el-tooltip
                  class="item"
                  effect="light"
                  content=""
                  placement="bottom"
                >
                  <i class="el-icon-warning-outline"></i>
                  <div v-if="detailObj.flowList" slot="content">
                    <div class="brandProcess">
                      <p>商标流程</p>
                      <el-timeline :reverse="reverse">
                        <el-timeline-item
                          v-for="(activity, index) in detailObj.flowList"
                          :key="index"
                          :timestamp="activity.lastTime"
                        >
                          {{ activity.name }}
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
              <el-descriptions-item label="商标类别"
                >{{ detailObj.intClsName }}
                <span
                  v-if="detailObj.country == '中国'"
                  class="brandTypeId"
                  @click="goodsDetail(detailObj.encryptionKey)"
                  >{{ detailObj.regNo }}></span
                >
                <span
                  v-if="detailObj.country != '中国'"
                  style="font-size: 12px; margin-left: 8px"
                  >{{ detailObj.regNo }}</span
                >
              </el-descriptions-item>

              <el-descriptions-item label="申请人名"
                >{{ detailObj.applicantName }}
                <el-tooltip
                  class="item"
                  effect="light"
                  content=""
                  placement="bottom"
                >
                  <i class="el-icon-warning-outline"></i>
                  <div slot="content">
                    <p style="margin-bottom: 6px; color: #333">
                      官方数据：<span
                        class="TMAssignStus"
                        style="margin-left: 0"
                        >已申请{{
                          detailObj.brandApplicantNum
                            ? detailObj.brandApplicantNum
                            : "0"
                        }}件</span
                      >
                      <span class="TMAssignStus"
                        >已注册{{
                          detailObj.brandRegNum ? detailObj.brandRegNum : "0"
                        }}
                        件</span
                      >
                      <span class="TMAssignStus"
                        >已转让{{
                          detailObj.brandTransferNum
                            ? detailObj.brandTransferNum
                            : "0"
                        }}件</span
                      >
                      <span class="TMAssignStus"
                        >转让补正{{
                          detailObj.brandIncreaseNum
                            ? detailObj.brandIncreaseNum
                            : "0"
                        }}件</span
                      >
                    </p>
                    <p style="color: #333">
                      订单数据：<span
                        class="TMAssignStus"
                        style="margin-left: 0"
                        >转让中数量{{
                          detailObj.transferNum ? detailObj.transferNum : "0"
                        }}件</span
                      >
                      <span class="TMAssignStus"
                        >已售数量{{
                          detailObj.sellerNum ? detailObj.sellerNum : "0"
                        }}件</span
                      >
                    </p>
                  </div>
                </el-tooltip>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions title="" :column="1">
              <el-descriptions-item label="关键日期">
                <span class="keyDate">{{ detailObj.appDate }}申请</span>
                <span class="keyDate"
                  >{{ detailObj.announcementDate }}初审
                  <span class="disable" v-if="!detailObj.announcementImgUrl"
                    >{{ detailObj.announcementIssue }}公告</span
                  >
                  <span
                    v-if="detailObj.announcementImgUrl"
                    @click="openFile(detailObj.announcementImgUrl)"
                    >{{ detailObj.announcementIssue }}公告</span
                  >
                </span>
                <span class="keyDate"
                  >{{ detailObj.regDate }}注册
                  <span class="disable" v-if="!detailObj.regImgUrl"
                    >{{ detailObj.regIssue }}公告</span
                  >
                  <span
                    v-if="detailObj.regImgUrl"
                    @click="openFile(detailObj.regImgUrl)"
                    >{{ detailObj.regIssue }}公告</span
                  >
                </span>
                <span class="keyDate">{{ detailObj.invalidDate }}失效</span>
              </el-descriptions-item>
              <el-descriptions-item label="适用范围">
                <el-tooltip
                  class="item"
                  effect="light"
                  :content="detailObj.scope"
                  placement="top-start"
                >
                  <span>
                    {{ detailObj.scope }}
                  </span>
                </el-tooltip>
              </el-descriptions-item>
              <el-descriptions-item label="有效群组">{{
                detailObj.goodCode
              }}</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
        <div class="regCert">
          <div class="bod"></div>
          <div class="upload-box">
            <span class="fileTitle">电子版注册证</span>
            <!-- <el-upload v-show="!eCert" ref="eCert" :action="uploadUrl" :on-success="
              (response, file) => {
                return handleAvatarSuccessPDF(
                  response,
                  file,
                  'eCert',
                  { type: '', ocr: false }
                );
              }
            " :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
              :data="{ type: 1, fileSize: 0 }">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload> -->

            <el-upload
              v-show="!eCert"
              ref="eCert"
              action=""
              :on-change="
                (file, fileList) => onUploadChange(file, fileList, 'eCert')
              "
              :auto-upload="false"
              :before-upload="beforeAvatarPJUpload"
              :show-file-list="false"
              :limit="1"
            >
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="eCert">
              <img
                class="file-img"
                :src="
                  eCert.indexOf('http://') > -1 ||
                  eCert.indexOf('https://') > -1
                    ? eCert
                    : imgBaseUrl + eCert
                "
                alt=""
                v-if="eCert.indexOf('.pdf') == -1"
              />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('eCert')">查看</p>
                <p @click="downLoadFile('eCert')">下载</p>
                <p @click="againUpload('eCert')">重传</p>
              </div>
            </div>
          </div>
          <div class="upload-box">
            <span class="fileTitle">纸质版注册证</span>
            <!-- <el-upload v-show="!pCert" ref="pCert" :action="uploadUrl" :on-success="
              (response, file) => {
                return handleAvatarSuccessPDF(
                  response,
                  file,
                  'pCert',
                  { type: '', ocr: false }
                );
              }
            " :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
              :data="{ type: 1, fileSize: 0 }">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload> -->
            <el-upload
              v-show="!pCert"
              ref="pCert"
              action=""
              :on-change="
                (file, fileList) => onUploadChange(file, fileList, 'pCert')
              "
              :auto-upload="false"
              :before-upload="beforeAvatarPJUpload"
              :show-file-list="false"
              :limit="1"
            >
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="pCert">
              <img
                class="file-img"
                :src="
                  pCert.indexOf('http://') > -1 ||
                  pCert.indexOf('https://') > -1
                    ? pCert
                    : imgBaseUrl + pCert
                "
                alt=""
                v-if="pCert.indexOf('.pdf') == -1"
              />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('pCert')">查看</p>
                <p @click="downLoadFile('pCert')">下载</p>
                <p @click="againUpload('pCert')">重传</p>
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
                <el-descriptions-item :label-style="labelStyle" label="商标名称"
                  ><span class="descriptInfo">{{
                    detailObj.tmName ? detailObj.tmName : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="所属标签"
                  ><span class="descriptInfo">{{
                    detailObj.labelNames ? detailObj.labelNames : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="商标形式"
                  ><span class="descriptInfo">{{
                    detailObj.structName ? detailObj.structName : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="商标属性"
                  ><span class="descriptInfo">{{
                    detailObj.attrName ? detailObj.attrName : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="来源方式"
                  ><span class="descriptInfo">{{
                    detailObj.source ? detailObj.source : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="品牌释义"
                  ><span class="descriptInfo">{{
                    detailObj.brandDefinition ? detailObj.brandDefinition : "--"
                  }}</span>
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
            <el-tab-pane label="销售信息" name="2">
              <el-descriptions border :column="1" size="small">
                <el-descriptions-item
                  :label-style="labelStyle"
                  v-if="
                    rolePermissionList.some(
                      obj => obj.code == 'brand_wh_wh_detail_price'
                    )
                  "
                  label="销售价格"
                  ><span class="descriptInfo">{{
                    fen2yuanFixed(detailObj.sellPrice)
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="销售状态"
                  ><span class="descriptInfo">{{
                    detailObj.sellStatus ? detailObj.sellStatus : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="挂售状态"
                  ><span class="descriptInfo">{{
                    detailObj.saleStatusName ? detailObj.saleStatusName : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="所属仓库"
                  ><span class="descriptInfo">{{
                    detailObj.storeName ? detailObj.storeName : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="销售备注"
                  ><span class="descriptInfo">{{
                    detailObj.remark ? detailObj.remark : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="咨询次数"
                  ><span class="descriptInfo">{{
                    detailObj.consultNum ? detailObj.consultNum : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="上架日期"
                  ><span class="descriptInfo">{{
                    detailObj.upDate ? detailObj.upDate : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="下架日期"
                  ><span class="descriptInfo">{{
                    detailObj.downDate ? detailObj.downDate : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="下架原因"
                  ><span class="descriptInfo">{{
                    detailObj.downReason ? detailObj.downReason : "--"
                  }}</span>
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
            <el-tab-pane label="交易信息" name="3">
              <el-descriptions border :column="1" size="small">
                <el-descriptions-item
                  :label-style="labelStyle"
                  v-if="
                    rolePermissionList.some(
                      obj => obj.code == 'brand_wh_wh_detail_price'
                    )
                  "
                  label="成交价格"
                  ><span class="descriptInfo">{{
                    fen2yuanFixed(detailObj.tradePrice)
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="成交日期"
                  ><span class="descriptInfo">{{
                    detailObj.tradeDate ? detailObj.tradeDate : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="交易状态"
                  ><span class="descriptInfo">{{
                    detailObj.tradeStatus ? detailObj.tradeStatus : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="交易渠道"
                  ><span class="descriptInfo">{{
                    detailObj.tradeChannel ? detailObj.tradeChannel : "--"
                  }}</span>
                </el-descriptions-item>
                <el-descriptions-item :label-style="labelStyle" label="交易人员"
                  ><span class="descriptInfo">{{
                    detailObj.tradePerson ? detailObj.tradePerson : "--"
                  }}</span>
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div class="lower-left-section">
          <div class="upload-box">
            <span class="fileTitle">图样效果图</span>
            <!-- <el-upload v-show="!designSketch" ref="designSketch" :action="uploadUrl" :on-success="
                (response, file) => {
                  return handleAvatarSuccessPDF(
                    response,
                    file,
                    'designSketch',
                    { type: '', ocr: false }
                  );
                }
              " :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
              :data="{ type: 1, fileSize: 0 }">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload> -->
            <el-upload
              v-show="!designSketch"
              ref="designSketch"
              action=""
              :on-change="
                (file, fileList) =>
                  onUploadChange(file, fileList, 'designSketch')
              "
              :auto-upload="false"
              :before-upload="beforeAvatarPJUpload"
              :show-file-list="false"
              :limit="1"
              style="position: relative"
            >
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="designSketch">
              <img
                class="file-img"
                :src="
                  designSketch.indexOf('http://') > -1 ||
                  designSketch.indexOf('https://') > -1
                    ? designSketch
                    : imgBaseUrl + designSketch
                "
                alt=""
                v-if="designSketch.indexOf('.pdf') == -1"
              />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('designSketch')">查看</p>
                <p @click="downLoadFile('designSketch')">下载</p>
                <p @click="againUpload('designSketch')">重传</p>
              </div>
            </div>
            <span
              class="fileFoot"
              v-if="leftOrigin"
              @click="openOrigin('leftOrigin')"
              >查看源件</span
            >
            <span
              class="fileFoot"
              v-if="!leftOrigin"
              @click="designSketchUpload()"
            >
              <el-upload
                ref="designSketchSource"
                action=""
                :on-change="
                  (file, fileList) =>
                    onUploadChange(file, fileList, 'designSketchSource')
                "
                :auto-upload="false"
                :before-upload="beforeAvatarPJUpload"
                :show-file-list="false"
                :limit="1"
              >
                <span style="text-decoration: underline"
                  >没有源件，立即上传</span
                >
              </el-upload>
            </span>
          </div>
          <div class="upload-box">
            <span class="fileTitle">应用效果图</span>
            <!-- <el-upload v-show="!appEffect" ref="appEffect" :action="uploadUrl" :on-success="
                (response, file) => {
                  return handleAvatarSuccessPDF(
                    response,
                    file,
                    'appEffect',
                    { type: '', ocr: false }
                  );
                }
              " :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
              :data="{ type: 1, fileSize: 0 }">
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload> -->

            <el-upload
              v-show="!appEffect"
              ref="appEffect"
              action=""
              :on-change="
                (file, fileList) => onUploadChange(file, fileList, 'appEffect')
              "
              :auto-upload="false"
              :before-upload="beforeAvatarPJUpload"
              :show-file-list="false"
              :limit="1"
              style="position: relative"
            >
              <div class="upload-item">
                <div class="upload-item-no">
                  <i class="el-icon-plus icon-size"></i>
                  <span>上传文件</span>
                </div>
              </div>
            </el-upload>
            <div class="upload-item upload-hover" v-show="appEffect">
              <img
                class="file-img"
                :src="
                  appEffect.indexOf('http://') > -1 ||
                  appEffect.indexOf('https://') > -1
                    ? appEffect
                    : imgBaseUrl + appEffect
                "
                alt=""
                v-if="appEffect.indexOf('.pdf') == -1"
              />
              <img class="file-img" :src="pdf" alt="" v-else />
              <div class="upload-hove-loading">
                <p @click="onPreview('appEffect')">查看</p>
                <p @click="downLoadFile('appEffect')">下载</p>
                <p @click="againUpload('appEffect')">重传</p>
              </div>
            </div>
            <span
              class="fileFoot"
              v-if="rightOrigin"
              @click="openOrigin('rightOrigin')"
              >查看源件</span
            >
            <span
              class="fileFoot"
              v-if="!rightOrigin"
              @click="appEffectUpload()"
            >
              <el-upload
                ref="appEffectSource"
                action=""
                :on-change="
                  (file, fileList) =>
                    onUploadChange(file, fileList, 'appEffectSource')
                "
                :auto-upload="false"
                :before-upload="beforeAvatarPJUpload"
                :show-file-list="false"
                :limit="1"
              >
                <span style="text-decoration: underline"
                  >没有源件，立即上传</span
                >
              </el-upload>
            </span>
          </div>
        </div>
      </div>
      <div class="right-section">
        <span
          style="
            display: inline-block;
            font-size: 14px;
            font-weight: bold;
            color: #373737;
            line-height: 20px;
            margin-bottom: 16px;
          "
          >操作记录</span
        >
        <div v-if="loglistkey" class="operationRecords">
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in loglist"
              :key="index"
              :timestamp="item.createTime"
              placement="top"
            >
              <div style="display: flex">
                <span class="source">
                  <span v-if="item.roleName.length > 0"
                    >{{ item.roleName }} -
                  </span>
                  <span>{{ item.operatorName }}</span>
                </span>
                <el-tooltip
                  v-if="item.content.length > 14"
                  class="item"
                  effect="light"
                  :content="item.content"
                  placement="top-start"
                >
                  <span class="info">{{ item.content }}</span>
                </el-tooltip>
                <span class="info" v-if="item.content.length <= 14">{{
                  item.content
                }}</span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from "@/store/index";
import pdf from "@/assets/images/common/icon-pdf.png";
import {
  getWarehouseById,
  getAttachmentListByWarehouseId,
  getWarehouseByRegNoAndIntCls,
  saveAttachment,
  getOperateLoglist
} from "@/apis/trademarkWarehouse/trademarkWarehouse";
import { zyImgUpload } from "@/apis/common/common";
import _validate from "@/utils/js/validate.js";
import { mapState } from "vuex";
import { isOkResponse, responseData } from '@/utils/http/response';
export default {
  data() {
    return {
      detailObj: {},
      reverse: false,
      belongLabelLoading: false,
      activeTab: "1",
      applicantData: {},
      applicantIdMap: {},
      uploadUrl: `https://phoenix.quandashi.com/upload/upload`,
      imgBaseUrl: "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/",
      eCert: "",
      pCert: "",
      designSketch: "",
      rightOrigin: "",
      appEffect: "",
      leftOrigin: "",
      loglistkey: 1,
      loglist: [],
      labelStyle: {
        width: "100px",
        "vertical-align": "middle"
      },
      pdf: pdf,
      prarmIdStr: ""
    };
  },
  computed: {
    ...mapState("userInfo", {
      rolePermissionList: state => state.rolePermissionList
    })
  },
  mounted() {
    if (this.$route.query.brandId) {
      this.prarmIdStr = this.$route.query.brandId;
      this.getWarehouseById();
      this.getAttachmentListByWarehouseId();
      this.getOperateLoglist();
    } else {
      this.getWarehouseByRegNoAndIntCls();
    }
  },
  methods: {
    async getWarehouseById() {
      this.belongLabelLoading = true;
      await getWarehouseById({
        idStr: this.prarmIdStr
      }).then(res => {
        this.detailObj = res.data;
        this.belongLabelLoading = false;
      });
    },
    async getOperateLoglist() {
      await getOperateLoglist({
        warehouseId: this.prarmIdStr
      }).then(res => {
        this.loglistkey++;
        this.loglist = res.data;
      });
    },
    async getWarehouseByRegNoAndIntCls() {
      await getWarehouseByRegNoAndIntCls({
        regNo: this.$route.query.regNo,
        intCls: this.$route.query.intCls
      }).then(res => {
        // 缺少 regNo/intCls 时后端返回 A0004 且 data 为 null，
        // 旧代码直接取 res.data.idStr 会抛 TypeError 打挂整页
        const warehouse = responseData(res, {});
        this.prarmIdStr = warehouse.idStr;
        if (!isOkResponse(res)) {
          this.belongLabelLoading = false;
          return;
        }
        this.belongLabelLoading = true;
        this.getWarehouseById();
        this.getOperateLoglist();
        this.getAttachmentListByWarehouseId();
        if (Array.isArray(warehouse) && warehouse.length > 0) {
          warehouse.forEach(element => {
            if (element.attachmentType == "1") {
              this.appEffect = element.attachmentUrl;
              this.applicantData["appEffect"] = element.attachmentUrl;
              this.applicantIdMap["appEffect"] = element.idStr;
            } else if (element.attachmentType == "2") {
              this.designSketch = element.attachmentUrl;
              this.applicantData["designSketch"] = element.attachmentUrl;
              this.applicantIdMap["designSketch"] = element.idStr;
            } else if (element.attachmentType == "5") {
              this.eCert = element.attachmentUrl;
              this.applicantData["eCert"] = element.attachmentUrl;
              this.applicantIdMap["eCert"] = element.idStr;
            } else if (element.attachmentType == "6") {
              this.pCert = element.attachmentUrl;
              this.applicantData["pCert"] = element.attachmentUrl;
              this.applicantIdMap["pCert"] = element.idStr;
            } else if (element.attachmentType == "3") {
              this.rightOrigin = element.attachmentUrl;
            } else if (element.attachmentType == "4") {
              this.leftOrigin = element.attachmentUrl;
            }
          });
        }
      });
    },
    async getAttachmentListByWarehouseId() {
      await getAttachmentListByWarehouseId({
        warehouseId: this.prarmIdStr
      }).then(res => {
        if (res.data.length > 0) {
          res.data.forEach(element => {
            if (element.attachmentType == "1") {
              this.appEffect = element.attachmentUrl;
              this.applicantData["appEffect"] = element.attachmentUrl;
              this.applicantIdMap["appEffect"] = element.idStr;
            } else if (element.attachmentType == "2") {
              this.designSketch = element.attachmentUrl;
              this.applicantData["designSketch"] = element.attachmentUrl;
              this.applicantIdMap["designSketch"] = element.idStr;
            } else if (element.attachmentType == "5") {
              this.eCert = element.attachmentUrl;
              this.applicantData["eCert"] = element.attachmentUrl;
              this.applicantIdMap["eCert"] = element.idStr;
            } else if (element.attachmentType == "6") {
              this.pCert = element.attachmentUrl;
              this.applicantData["pCert"] = element.attachmentUrl;
              this.applicantIdMap["pCert"] = element.idStr;
            } else if (element.attachmentType == "3") {
              this.rightOrigin = element.attachmentUrl;
            } else if (element.attachmentType == "4") {
              this.leftOrigin = element.attachmentUrl;
            }
          });
        }
      });
    },
    async uploadFile(file, fileUrl) {
      let params = Object.assign(
        {},
        {
          type: 15,
          fileSize: file.raw.size,
          file: file.raw,
          fileUrl: fileUrl,
          timestamp: new Date().getTime(),
          sign: new Date().getTime(),
          format: "json"
        }
      );
      let res = await zyImgUpload(params);
      return res;
    },
    handleFileUrl(file, name) {
      let url = "zhongyuan/";
      let fMap = new Map([
        ["appEffect", "apply_effect/"],
        ["designSketch", "logo_effect/"],
        ["eCert", "electronic_certificate/"],
        ["pCert", "paper_certificate/"]
      ]);
      url =
        url +
        fMap.get(name) +
        this.detailObj.regNo +
        "/" +
        this.detailObj.intCls +
        "/" +
        file.name;
      console.log(url);
      return url;
    },
    async onUploadChange(file, fileList, name) {
      console.log(name);
      let fileUrl = this.handleFileUrl(file, name);
      let res = await this.uploadFile(file, fileUrl);
      this.handleAvatarSuccessPDF(res, file, name, { type: "", ocr: false });
    },
    // 上传成功回调PDF
    handleAvatarSuccessPDF(res, file, name, obj) {
      let self = this;
      if (res.code == 9091 && res.subCode == 10002) {
        if (!_validate.checkListEmpty(res.data)) {
          let params = {
            attachmentUrl: res.data
          };
          switch (name) {
            case "eCert":
              self.eCert = res.data;
              params["attachmentType"] = 5;
              params["attachmentName"] = "电子版注册证";
              if (self.applicantIdMap["eCert"]) {
                params["idStr"] = self.applicantIdMap["eCert"];
              }
              this.save(params);
              break;
            case "pCert":
              self.pCert = res.data;
              params["attachmentType"] = 6;
              params["attachmentName"] = "纸质版注册证";
              if (self.applicantIdMap["pCert"]) {
                params["idStr"] = self.applicantIdMap["pCert"];
              }
              this.save(params);
              break;
            case "designSketch":
              self.designSketch = res.data;
              params["attachmentType"] = 2;
              params["attachmentName"] = "图样效果图";
              if (self.applicantIdMap["designSketch"]) {
                params["idStr"] = self.applicantIdMap["designSketch"];
              }
              this.save(params);
              break;
            case "appEffect":
              self.appEffect = res.data;
              params["attachmentType"] = 1;
              params["attachmentName"] = "应用效果图";
              if (self.applicantIdMap["appEffect"]) {
                params["idStr"] = self.applicantIdMap["appEffect"];
              }
              this.save(params);
              break;
            case "designSketchSource":
              self.designSketchSource = res.data;
              params["attachmentType"] = 4;
              params["attachmentName"] = "图样效果图源件";
              if (self.applicantIdMap["designSketchSource"]) {
                params["idStr"] = self.applicantIdMap["designSketchSource"];
              }
              this.save(params);
              break;
            case "appEffectSource":
              self.appEffectSource = res.data;
              params["attachmentType"] = 3;
              params["attachmentName"] = "应用效果图源件";
              if (self.applicantIdMap["appEffectSource"]) {
                params["idStr"] = self.applicantIdMap["appEffectSource"];
              }
              this.save(params);
              break;
            default:
              break;
          }
          this.applicantData[name] = res.data;
        }
      } else {
        self.$message.warning(res.subMessage);
      }
      setTimeout(() => {
        this.getOperateLoglist();
        this.getAttachmentListByWarehouseId();
      }, 5000);
      self.$refs[name].clearFiles();
    },
    async save(params) {
      params["warehouseId"] = this.prarmIdStr;
      params["type"] = 1;
      await saveAttachment(params).then(res => {
        if (res.code === "00000") {
          this.$message.success("上传成功");
          this.getAttachmentListByWarehouseId();
        }
      });
    },
    goodsDetail(encryptionKey) {
      let ref = (window.opener && window.opener.document.referrer) || "";
      let href = "";
      if (
        encryptionKey &&
        (location.hostname == "localhost" ||
          location.hostname == "apre-wh.quandashi.com")
      ) {
        if (ref.indexOf("qianjianjihua") > -1) {
          href =
            "http://apre-client.qianjianjihua.com/search/searchdetail?id=" +
            encryptionKey;
        } else {
          href =
            "http://apre-client-v2.quandashi.com/search/searchdetail?id=" +
            encryptionKey;
        }
      } else {
        if (ref.indexOf("qianjianjihua") > -1) {
          href =
            "http://client.qianjianjihua.com/search/searchdetail?id=" +
            encryptionKey;
        } else {
          href =
            "http://client-v2.quandashi.com/search/searchdetail?id=" +
            encryptionKey;
        }
      }
      window.open(
        href,
        "_blank",
        "width=1280,height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes"
      );
    },
    // 上传限制PDF JPG 2
    beforeAvatarPJUpload(file) {
      let isPDF = "";
      if (file.type == "image/jpeg" || file.type == "application/pdf") {
        isPDF = file.type;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      return new Promise((resolve, reject) => {
        // if (!isPDF) {
        //   this.$message.error("上传文件只能是 PDF或JPG 格式!");
        //   reject();
        // } else if (!isLt2M) {
        //   this.$message.error("上传文件大小不能超过 2MB!");
        //   reject();
        // } else {
        //   resolve();
        // }
        resolve();
      });
    },
    // 预览
    onPreview(name) {
      let self = this;
      if (!_validate.checkEmpty(name)) {
        let url =
          self.applicantData[name].indexOf("http://") > -1 ||
          self.applicantData[name].indexOf("https://") > -1
            ? self.applicantData[name]
            : self.imgBaseUrl + self.applicantData[name];
        window.open(url, "_blank");
      } else {
        _tools.openTip(self, "预览链接有误，请稍后刷新重试！", "warning");
      }
    },
    // 下载
    downLoadFile(type) {
      let filename = "";
      // 1. 拼接完整URL
      let url =
        this.applicantData[type].indexOf("http://") > -1 ||
        this.applicantData[type].indexOf("https://") > -1
          ? this.applicantData[type]
          : this.imgBaseUrl + this.applicantData[type];
      // 2. 根据类型设置基础文件名
      switch (type) {
        case "eCert":
          filename = "电子版注册证";
          break;
        case "pCert":
          filename = "纸质版注册证";
          break;
        case "designSketch":
          filename = "图样效果图";
          break;
        case "appEffect":
          filename = "应用效果图";
          break;
        default:
          filename = "下载文件";
          break;
      }

      let httpsUrl = url.replace("http://", "https://");

      // 5. 下载逻辑（增加异常提示）
      fetch(httpsUrl)
        .then(response => {
          // 增加响应状态校验
          if (!response.ok) {
            throw new Error(`请求失败：${response.status}`);
          }
          return response.blob();
        })
        .then(blob => {
          const extension = url.split(".").pop().split(/\#|\?/)[0];
          filename = `${this.detailObj.regNo}-${filename}.${extension}`; // 例如 "黑白图.jpg"
          const objectUrl = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = objectUrl;
          link.download = filename; // 此时filename已包含正确扩展名
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          // 释放URL对象，避免内存泄漏
          URL.revokeObjectURL(objectUrl);
        })
        .catch(error => {
          console.error("下载失败：", error);
          // 给用户友好提示
          alert(`文件下载失败：${error.message}`);
        });
    },
    // 重新上传
    againUpload(name) {
      let self = this;
      self.$refs[name].$children[0].$refs.input.click();
    },
    fen2yuanFixed(val) {
      if (val) {
        if (val == "" || typeof Number(val) !== "number") return val;
        return "￥" + val / 100;
      } else {
        return 0;
      }
    },
    openFile(url) {
      window.open(url, "_blank");
    },
    openOrigin(type) {
      if (type == "leftOrigin") {
        if (this.leftOrigin) {
          window.open(
            this.leftOrigin.indexOf("http") > -1
              ? this.leftOrigin
              : "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/" + this.leftOrigin,
            "_blank"
          );
        } else {
          this.$alert("商标信息导入时未添加该源文件地址", "未添加提示", {
            confirmButtonText: "我知道了",
            callback: action => {}
          });
        }
      } else if (type == "rightOrigin") {
        if (this.rightOrigin) {
          window.open(
            this.rightOrigin.indexOf("http") > -1
              ? this.rightOrigin
              : "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/" + this.rightOrigin,
            "_blank"
          );
        } else {
          this.$alert("商标信息导入时未添加该源文件地址", "未添加提示", {
            confirmButtonText: "我知道了",
            callback: action => {}
          });
        }
      }
    },
    designSketchUpload() {
      this.$refs.designSketch.submit();
    },
    appEffectUpload() {
      this.$refs.appEffect.submit();
    }
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/elementSelf.scss";

.container {
  padding: 10px;
  box-sizing: border-box;

  .top-section {
    width: 100%;
    height: 180px;
    margin-bottom: 10px;

    .flex-container {
      height: 180px;
      background: #ffffff;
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
        border: 1px solid #e4e4e4;
        display: inline-flex;
        justify-content: center;
        align-items: center;

        img {
          width: 140px;
          height: 140px;
          object-fit: contain;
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
              min-width: 74px;
              height: 22px;
              line-height: 22px;
              text-align: center;
              background: rgba(255, 114, 0, 0.1);
              border-radius: 1px;
              font-size: 12px;
              font-family: MicrosoftYaHei;
              color: #ff7200;
              padding: 0 5px;
              box-sizing: border-box;
            }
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
          color: #ff7200;
          text-decoration: underline;
          margin-left: 8px;
          cursor: pointer;
        }

        .el-icon-warning-outline {
          margin-left: 8px;
        }
      }

      .regCert {
        display: flex;
        width: 275px;
        position: relative;

        .bod {
          width: 1px;
          height: 40px;
          background-color: #e4e4e4;
          margin-right: 50px;
          margin-top: 50px;
        }
      }
    }
  }

  .bottom-section {
    display: flex;
    justify-content: space-between;

    & > div {
      margin: 10px;
    }

    .left-section {
      width: 100%;
      margin: 0;

      .elTabs {
        height: 383px;
        background: #ffffff;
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

        .descriptInfo {
          display: inline-block;
        }
      }

      .lower-left-section {
        height: 194px;
        display: flex;
        margin-top: 10px;
        box-sizing: border-box;
        padding: 20px;
        background: #ffffff;
        box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
        border-radius: 4px;

        .upload-box {
          width: unset;
          margin-right: 36px;

          .upload-item {
            width: 94px;
            height: 94px;
            background: #ffffff;
          }

          .upload-hover {
            display: inline-flex;
            justify-content: center;
            align-items: center;

            .file-img {
              width: 94px;
              height: 94px;
              background: #ffffff;
              object-fit: contain;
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
      background: #ffffff;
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
        background-color: #ebeced;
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
      font-family: MicrosoftYaHei;
      font-weight: 400;
      color: #373737;
      line-height: 19px;
      margin-bottom: 8px;
    }
    .fileFoot {
      font-size: 13px;
      font-family: MicrosoftYaHei;
      font-weight: 400;
      color: #373737;
      line-height: 19px;
      cursor: pointer;
      text-decoration: underline;
      margin-top: 8px;
      &:hover {
        color: #ff7200;
      }
    }

    .upload-item {
      width: 80px;
      height: 113px;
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
        width: 80px;
        height: 113px;
        object-fit: contain;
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
      font-family: MicrosoftYaHei, MicrosoftYaHei;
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

.TMAssignStus {
  margin: 0 5px;
  color: #333;
}

.keyDate {
  margin-right: 24px;

  span {
    color: #0099ff;
    text-decoration: underline;
    cursor: pointer;
  }
  .disable {
    color: #ccc;
    cursor: no-drop;
  }
}

.el-tabs__item.is-active {
  font-size: 14px;
  font-family: MicrosoftYaHei, MicrosoftYaHei;
  font-weight: bold;
  color: #373737;
}

.el-descriptions-item__label.is-bordered-label {
  font-size: 12px;
  font-family: MicrosoftYaHei;
  color: #222222;
}

.el-tabs__active-bar {
  margin-left: 10px;
  width: 30px !important;
}

::v-deep .el-descriptions-item__cell {
  width: 200px;
}
</style>
