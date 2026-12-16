<template>
  <div id="proposalDesignDialog" v-loading="loading">
    <div class="proposal-content">
      <div class="top-section">
        <!-- 提案信息 -->
        <div class="info-section">
          <div class="section-title">提案信息</div>
          <div class="info-content">
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"><span>*</span></span>
                商标名称：
              </span>
              <span class="value">
                <span class="cantEdit">
                  {{detailObj.brandName}}
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"><span>*</span></span>
                商标形式：
              </span>
              <span class="value">
                <span class="cantEdit">
                  {{brandStructOptsMap[detailObj.struct]}}
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"><span>*</span></span>
                商标类别：
              </span>
              <span class="value"
                v-if="pageType != '1'">{{detailObj.intClsList?detailObj.intClsList.join('/'):''}}类</span>
              <span class="value prependSelect" v-else>
                <el-popover placement="top" width="160" v-model="visible" popper-class="designDLGNice">
                  <el-button slot="reference" size="small" type="text" class="brandType noNice">
                    {{ checkedSmallType.length ? checkedSmallType.join(',') : '商标类别' }}</el-button>
                  <div style="padding-top: 12px;">
                    <div class="form-info">
                      <ul class="nice-classify-dlg">
                        <li v-for="(item, index) in intClsListCy" :key="item.id" :class="{ 'active': item.active }"
                          @click.stop="clickActive(item, index)">
                          <span>{{ item.fullName }}</span>
                        </li>
                      </ul>
                      <div class="btn-wrapper">
                        <div style="margin-bottom: 20px;" class="btn cancel" @click="niceClose()">重 置</div>
                        <div style="margin-bottom: 20px;margin-right: 20px;" class="btn" @click="niceCheck()">确 认</div>
                      </div>
                    </div>
                  </div>
                </el-popover>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"><span>*</span></span>
                标签：
              </span>
              <span class="tagsBox">
                <span class="tags" v-for="(item, index) in detailObj.baseLabelDtoList" :key="index">
                  <span v-if="pageType != '1'" class="type noDrop">{{ item.brandCategoryNum }}类</span>
                  <span v-else class="type">{{ item.brandCategoryNum }}类</span>
                  <div v-if="pageType != '1'" class="tag noDrop">
                    {{ item.name }}
                  </div>
                  <!-- <el-select v-else class="tag" v-model="item.tag" placeholder="请选择" :key="index">
                    <el-option v-for="item in item.tags" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select> -->
                  <el-select v-else v-model="item.value" size="mini" placeholder="请选择" filterable remote
                    :remote-method="(query) => handleRemoteSearch(query, item.brandCategoryNum, item)"
                    @focus="(query) => handleRemoteSearch('', item.brandCategoryNum, item)">
                    <el-option v-for="la in item.children" :key="la.idStr" :value="la.idStr" :label="la.name">
                    </el-option>
                  </el-select>
                </span>
              </span>
            </div>
            <div class="info-item" v-if="pageType == '1'">
              <span class="label">
                <span class="requiredIcon"></span>
                策划方向：
              </span>
              <span class="value">
                <el-popover placement="bottom-start" width="200" trigger="click">
                  <div class="dirBtn" slot="reference">
                    <span class="w400" :title="planningDirectionName">{{ planningDirectionName }}</span>
                    <i class="el-icon-caret-bottom caret"></i>
                  </div>
                  <div class="dirPopoverWrapper">
                    <div class="popLeft popWra">
                      <el-input size="small" placeholder="输入关键字检索" v-model="planningDirectionNameIpt"
                        suffix-icon="el-input__icon el-icon-search" @input="handleSearchPlanningDirection"></el-input>

                      <div class="dirListWra">
                        <div v-for="(item, index) in planningDirectionList" :key="index" class="dirItem"
                          :class="{'activeDir': item.idStr == planningDirection}"
                          @click="handleSelectPlanningDirection(item)" @mouseover="handleMouseover(item)" @mouseout="handleMouseout()">
                          <span class="dirLabel" :title="item.keywords">{{ item.keywords }}</span>
                          <div class="dirIcon">
                            <span class="rightIcon"></span>
                          </div>

                        </div>
                      </div>
                    </div>
                    <div class="popRight popWra">
                      <div class="noData" v-if="!viewDirInfo.idStr || viewDirInfo.idStr=='XZ'">暂无数据</div>
                      <div v-else>
                        <div class="viewDirItem">
                          <div class="label">产品服务：</div>
                          <div class="cont">{{ viewDirInfo.name }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">商标类别：</div>
                          <div class="cont">{{ viewDirInfo.intClsList?viewDirInfo.intClsList.join(','):'' }}类</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">方向要求：</div>
                          <div class="cont">{{ viewDirInfo.demand }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">风格要求：</div>
                          <div class="cont">{{ viewDirInfo.style }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">关键字词：</div>
                          <div class="cont">{{ viewDirInfo.keywords }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">参考案例：</div>
                          <div class="cont">{{ viewDirInfo.referenceCases }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">所属端口：</div>
                          <div class="cont">{{ viewDirInfo.belongPort }}</div>
                        </div>
                        <div class="viewDirItem">
                          <div class="label">方向来源：</div>
                          <div class="cont">{{ viewDirInfo.source }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </el-popover>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                所属端口：
              </span>
              <span class="value" v-if="pageType != '1'">{{detailObj.belongPort||'--'}}</span>
              <span style="flex: 1;" v-else>
                <div class="cont">
                  <el-select size="small" v-model="detailObj.belongPort" style="width: 100%;" filterable placeholder="请选择">
                    <el-option
                      v-for="item in belongPortList"
                      :key="item.name"
                      :label="item.name"
                      :value="item.name">
                    </el-option>
                  </el-select>
                </div>
              </span>
            </div>
            <div class="info-item" v-if="pageType != '1'">
              <span class="label">
                <span class="requiredIcon"></span>
                精品提案：
              </span>
              <span class="value">{{detailObj.boutiqueStatus?'是':'否'}}</span>
            </div>
            <div class="info-item" v-if="pageType != '1'">
              <span class="label">
                <span class="requiredIcon"></span>
                设计师：
              </span>
              <span class="value">{{detailObj.designerName||'--'}}</span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                说明：
              </span>
              <span class="value" v-if="pageType != '1'">{{ detailObj.description||'--' }}</span>
              <span style="flex: 1;" v-else>
                <!-- 输入框 -->
                <el-input class="itemIpt" v-model="detailObj.description" :rows="4" type="textarea"
                  placeholder="请输入..."></el-input>
              </span>
            </div>
          </div>
        </div>
        <!-- 设计信息 -->
        <div class="info-section designInfo">
          <div class="section-title">设计信息</div>
          <div class="info-content">
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"><span>*</span></span>
                黑白图：
              </span>
              <span class="value">
                <span class="uploadBoxA">
                  <span style="height: 94px;">
                    <el-upload v-show="!brandDrawImage" ref="brandDrawImage" action=""
                      :on-change="(file, fileList)=>onUploadChange(file, fileList, 'brandDrawImage', 'brandDrawImage')"
                      :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                      :accept="accept.join(',')" style="position: relative;">
                      <div class="upload-item">
                        <div class="upload-item-no">
                          <img class="icon-addC" src="@/assets/images/common/addC.png" alt="" />
                          <span>JPG / 2M以内</span>
                        </div>
                      </div>
                    </el-upload>
                    <div class="upload-item upload-hover" v-show="brandDrawImage">
                      <img class="file-img" :src="
                      brandDrawImage.indexOf('http://') > -1 ||
                      brandDrawImage.indexOf('https://') > -1
                      ? brandDrawImage
                      : imgBaseUrl + brandDrawImage
                      " alt="" v-if="brandDrawImage.indexOf('.pdf') == -1" />
                      <img class="file-img" :src="pdf" alt="" v-else />
                      <div class="upload-hove-loading">
                        <p @click="onPreview('brandDrawImage')">查看</p>
                        <p @click="downLoadFile('brandDrawImage')">下载</p>
                        <p @click="againUpload('brandDrawImage')">重传</p>
                      </div>
                    </div>
                  </span>
                  <span class="label" style="margin-left: 25px;width: 55px !important;">
                    彩色图：
                  </span>
                  <span style="height: 94px;">
                    <el-upload v-show="!brandEffectImage" ref="brandEffectImage" action=""
                      :on-change="(file, fileList)=>onUploadChange(file, fileList, 'brandEffectImage', 'brandEffectImage')"
                      :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                      :accept="accept.join(',')" style="position: relative;">
                      <div class="upload-item">
                        <div class="upload-item-no">
                          <img class="icon-addC" src="@/assets/images/common/addC.png" alt="" />
                          <span>JPG / 2M以内</span>
                        </div>
                      </div>
                    </el-upload>
                    <div class="upload-item upload-hover" v-show="brandEffectImage">
                      <img class="file-img" :src="
                      brandEffectImage.indexOf('http://') > -1 ||
                      brandEffectImage.indexOf('https://') > -1
                      ? brandEffectImage
                      : imgBaseUrl + brandEffectImage
                      " alt="" v-if="brandEffectImage.indexOf('.pdf') == -1" />
                      <img class="file-img" :src="pdf" alt="" v-else />
                      <div class="upload-hove-loading">
                        <p @click="onPreview('brandEffectImage')">查看</p>
                        <p @click="downLoadFile('brandEffectImage')">下载</p>
                        <p @click="againUpload('brandEffectImage')">重传</p>
                      </div>
                    </div>
                  </span>
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                图样源件：
              </span>
              <span class="value">
                <span class="upload">
                  <el-upload ref="drawImageOriginal" action=""
                    :on-change="(file, fileList)=>onUploadChangeSource(file, fileList, 'drawImageOriginal', 'drawImageOriginal')"
                    :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                    style="position: relative;display: inline-block;">
                    <span>上传</span>
                  </el-upload>
                </span>
                <span class="uplTip">5M以内</span>
                <span class="checkPrtFile" @click="onPreview('drawImageOriginal')"
                  v-show="drawImageOriginal">查看源件</span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                应用效果图：
              </span>
              <span class="value" style="height: 94px;">
                <span class="uploadBoxB">
                  <span>
                    <el-upload v-show="!applicationImage" ref="applicationImage" action=""
                      :on-change="(file, fileList)=>onUploadChange(file, fileList, 'applicationImage', 'applicationImage')"
                      :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                      :accept="accept.join(',')" style="position: relative;">
                      <div class="upload-item">
                        <div class="upload-item-no">
                          <img class="icon-addC" src="@/assets/images/common/addC.png" alt="" />
                          <span>JPG / 2M以内</span>
                        </div>
                      </div>
                    </el-upload>
                    <div class="upload-item upload-hover" v-show="applicationImage">
                      <img class="file-img" :src="
                      applicationImage.indexOf('http://') > -1 ||
                      applicationImage.indexOf('https://') > -1
                      ? applicationImage
                      : imgBaseUrl + applicationImage
                      " alt="" v-if="applicationImage.indexOf('.pdf') == -1" />
                      <img class="file-img" :src="pdf" alt="" v-else />
                      <div class="upload-hove-loading">
                        <p @click="onPreview('applicationImage')">查看</p>
                        <p @click="downLoadFile('applicationImage')">下载</p>
                        <p @click="againUpload('applicationImage')">重传</p>
                      </div>
                    </div>
                  </span>
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                效果图源件：
              </span>
              <span class="value">
                <span class="upload">
                  <el-upload ref="applicationImageOriginal" action=""
                    :on-change="(file, fileList)=>onUploadChangeSource(file, fileList, 'applicationImageOriginal', 'applicationImageOriginal')"
                    :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                    style="position: relative;display: inline-block;">
                    <span>上传</span>
                  </el-upload>
                </span>
                <span class="uplTip">5M以内</span>
                <span class="checkPrtFile" @click="onPreview('applicationImageOriginal')"
                  v-show="applicationImageOriginal">查看源件</span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                VI效果图：
              </span>
              <span class="value" style="height: 94px;">
                <span class="uploadBoxB">
                  <span>
                    <el-upload v-show="!viImage" ref="viImage" action=""
                      :on-change="(file, fileList)=>onUploadChangeVI(file, fileList, 'viImage', 'viImage')"
                      :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                      :accept="accept.join(',')" style="position: relative;">
                      <div class="upload-item">
                        <div class="upload-item-no">
                          <img class="icon-addC" src="@/assets/images/common/addC.png" alt="" />
                          <span>JPG / 5M以内</span>
                        </div>
                      </div>
                    </el-upload>
                    <div class="upload-item upload-hover" v-show="viImage">
                      <img class="file-img" :src="
                      viImage.indexOf('http://') > -1 ||
                      viImage.indexOf('https://') > -1
                      ? viImage
                      : imgBaseUrl + viImage
                      " alt="" v-if="viImage.indexOf('.pdf') == -1" />
                      <img class="file-img" :src="pdf" alt="" v-else />
                      <div class="upload-hove-loading">
                        <p @click="onPreview('viImage')">查看</p>
                        <p @click="downLoadFile('viImage')">下载</p>
                        <p @click="againUpload('viImage')">重传</p>
                      </div>
                    </div>
                  </span>
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">
                <span class="requiredIcon"></span>
                VI源件：
              </span>
              <span class="value">
                <span class="upload">
                  <el-upload ref="viImageOriginal" action=""
                    :on-change="(file, fileList)=>onUploadChangeSource(file, fileList, 'viImageOriginal', 'viImageOriginal')"
                    :auto-upload="false" :before-upload="beforeAvatarPJUpload" :show-file-list="false" :limit="1"
                    style="position: relative;display: inline-block;">
                    <span>上传</span>
                  </el-upload>
                </span>
                <span class="uplTip">5M以内</span>
                <span class="checkPrtFile" @click="onPreview('viImageOriginal')" v-show="viImageOriginal">查看源件</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="bottom-section">
        <div class="section-title">操作记录</div>
        <div class="operation-list">
          <div v-if="activities.length == 0" class="no-data">
            暂无数据
          </div>
          <div v-else>
            <el-timeline>
              <el-timeline-item v-for="(activity, index) in activities" :key="index">
                <div class="timeline-content">
                  <span class="time">
                    {{ activity.timestamp }}
                    <span class="name">{{ activity.name }}</span>
                  </span>
                  <span class="content">{{ activity.content }}</span>
                </div>
              </el-timeline-item>
            </el-timeline>
          </div>
        </div>
      </div>
    </div>
    <div class="butBox">
      <div class="tip" v-if="pageType == '2'||pageType == '3'">
        <img src="@/assets/images/common/error02.png" alt="" />
        <span>确认保存将自动进入</span>
        <span style="color: #FF7200;">待审核</span>
      </div>
      <div class="buts btn-wrapper">
        <el-button class="btn cancel" type="primary" @click="cancel()">取 消</el-button>
        <el-button class="btn" type="primary" v-preventReClick="2000" @click="saveBaseAttr()">保 存</el-button>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    zyImgUpload
  } from '@/apis/common/common';
  import {
    intClsList,
  } from '@/utils/js/constant'
  import _validate from "@/utils/js/validate.js";
  import {
    updateDesign,
    getDesignById,
    createDesign,
  } from '@/apis/proposal/proposal';
  import {
    getBaseLabelList,
    getBaseWarehouseList,
  } from '@/apis/basicSetting/basicSetting';
  import {
    mapState
  } from 'vuex';
  import {
    getDataPermissionUserList,
  } from '@/apis/trademarkSales/consultMag';
  import {
    forEach
  } from 'jszip';
  import {
    getPlanningDirectionPage,
  } from "@/apis/trademarkPlan/trademarkPlan";
  export default {
    name: 'ProposalDesignDialog',
    props: {
      pageType: {
        type: String,
        default: '1'
      },
      proposalDesignDialogObj: {
        type: Object,
        default: null
      },
      brandStructOptsMap: {
        type: Object,
        default: null
      },
    },
    data() {
      return {
        originalImage: '',
        effectImage: '',
        activities: [],
        intClsListCy: intClsList,
        visible: false,
        checkedSmallType: [],
        duankou: '',
        shuoming: '',
        brandDrawImage: '',
        brandEffectImage: '',
        applicationImage: '',
        viImage: '',
        drawImageOriginal: '',
        applicationImageOriginal: '',
        viImageOriginal: '',
        applicantIdMap: {},
        applicantData: {},
        imgBaseUrl: "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/",
        detailObj: {
          baseLabelDtoList: [],
          struct: '0',
          brandName: '图形',
        },
        loading: false,
        // , 'image/png'
        accept: ['image/jpg', 'image/jpeg'],
        designerStrMap: {},
        planningDirectionName: '请选择',
        planningDirectionNameIpt: '',
        planningDirectionList: [],
        viewDirInfo: {},
        planningDirection: '',
        belongPortList: [],
      }
    },
    watch: {
      proposalDesignDialogObj() {
        this.handleSearchPlanningDirection();
        this.getDesignById()
      },
      pageType() {
        this.detailObj = Object.assign({}, this.detailObj, {
          baseLabelDtoList: [],
          struct: '0',
          brandName: '图形',
        })
        // 图片
        this.brandDrawImage = ''
        this.brandEffectImage = ''
        this.applicationImage = ''
        this.viImage = ''
        this.drawImageOriginal = ''
        this.applicationImageOriginal = ''
        this.viImageOriginal = ''

      }
    },
    mounted() {
      this.getAllBaseWarehouseList();
      this.handleSearchPlanningDirection();
      this.getdepartmentListPro()
      this.getDesignById()
    },
    computed: {
      ...mapState('userInfo', {
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice, // 仓库登录信息
      }),
    },
    methods: {
      async getAllBaseWarehouseList(){
        await getBaseWarehouseList({
          pageNo: 1,
          pageSize: 500,
        }).then(res => {
          this.belongPortList = res.data.records;
          this.belongPortList.unshift({idStr: '无', name: '无'});
        })
      },
      async handleSearchPlanningDirection() {
        this.planningDirectionName = '自主提案';
        this.planningDirection = 'XZ';
        let res = await getPlanningDirectionPage({
          pageNo: 1,
          pageSize: 20,
          keywords: this.planningDirectionNameIpt,
        });
        if (res.code == '00000') {
          this.planningDirectionList = res.data.records.filter(item => item.keywords != null && item.keywords !== "");
          if (this.planningDirectionList.length > 0) {
            this.planningDirectionList.unshift({
              keywords: '自主提案',
              idStr: 'XZ',
              belongPort: ''
            });
          }
        } else {
          this.planningDirectionList = [];
        }
      },
      handleMouseover(item) {
        this.viewDirInfo = item;
        if (!this.viewDirInfo.intClsList) {
          this.viewDirInfo = {}
          return
        }
        this.viewDirInfo.intClsList = this.viewDirInfo.intClsList?.map(int => String(int).padStart(2, '0'));
      },
      handleMouseout() {
        this.viewDirInfo = {};
      },
      handleSelectPlanningDirection(item) {
        this.planningDirectionName = item.keywords;
        this.planningDirection = item.idStr;
        this.detailObj.belongPort = item.belongPort;
      },
      getdepartmentListPro() {
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'data_statistics'
        }).then(res => {
          if (res.code == '00000' && res.data.length > 0) {
            res.data[0].userDtoList.forEach(element => {
              this.designerStrMap[element.userIdStr] = element.name
            });
          }
        })
      },
      async getDesignById() {
        if (this.pageType == '1') {} else {
          this.activities = []
          this.loading = true
          await getDesignById({
            idStr: this.proposalDesignDialogObj.idStr
          }).then(res => {
            this.loading = false
            if (res.code == '00000') {
              this.detailObj = res.data
              this.detailObj.intClsList = res.data.intClsList.map(item => {
                return item < 10 ? '0' + item : item;
              })
              this.detailObj.baseLabelDtoList = res.data.baseLabelDtoList
              // 图片
              this.brandDrawImage = res.data.brandDrawImage || ''
              this.brandEffectImage = res.data.brandEffectImage || ''
              this.applicationImage = res.data.applicationImage || ''
              this.viImage = res.data.viImage || ''
              this.drawImageOriginal = res.data.drawImageOriginal || ''
              this.applicationImageOriginal = res.data.applicationImageOriginal || ''
              this.viImageOriginal = res.data.viImageOriginal || ''
              this.applicantData['brandDrawImage'] = res.data.brandDrawImage || '';
              this.applicantData['brandEffectImage'] = res.data.brandEffectImage || '';
              this.applicantData['applicationImage'] = res.data.applicationImage || '';
              this.applicantData['viImage'] = res.data.viImage || '';
              this.applicantData['drawImageOriginal'] = res.data.drawImageOriginal || '';
              this.applicantData['applicationImageOriginal'] = res.data.applicationImageOriginal || '';
              this.applicantData['viImageOriginal'] = res.data.viImageOriginal || '';

              // 日志
              let activities = []
              res.data.logList.forEach(element => {
                activities.push({
                  name: `${element.roleName}-${element.operatorName}`,
                  content: `${element.content}`,
                  timestamp: element.createTime
                })
              });
              this.activities = activities
              delete this.detailObj.brandEffectImage
              delete this.detailObj.applicationImage
              delete this.detailObj.viImage
              delete this.detailObj.drawImageOriginal
              delete this.detailObj.applicationImageOriginal
              delete this.detailObj.viImageOriginal
            }
          })
        }
      },
      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let selectId = this.checkedSmallType.indexOf(String(item.id < 10 ? "0" + item.id : item.id));
          if (selectId !== -1) {
            this.checkedSmallType.splice(selectId, 1);
          }
        } else {
          item.active = true
          this.checkedSmallType = [...this.checkedSmallType]
          this.checkedSmallType.push(String(item.id < 10 ? "0" + item.id : item.id))
        }
        const setData = new Set(this.checkedSmallType);
        this.checkedSmallType = [...setData];
      },
      niceClose() {
        this.checkedSmallType = []
        this.intClsListCy.forEach(element => {
          element.active = false
        });
        this.detailObj.baseLabelDtoList = []
        this.visible = false
      },
      getBaseLabelList(brandCategoryNum) {
        this.belongLabelLoading = true;
        let params = {
          pageNo: 1,
          pageSize: 100,
          brandCategoryNum
        }
        return getBaseLabelList(params).then(res => {
          return res.data.records
        })
      },
      async niceCheck() {
        if (this.checkedSmallType.length > 0) {
          let baseLabelDtoList = []
          this.loading = true
          for (const element of this.checkedSmallType) {
            await this.getBaseLabelList(element).then(res => {
              let children = []
              res.forEach(item => {
                children.push(item)
              })
              baseLabelDtoList.push({
                brandCategoryNum: element,
                value: res.length ? res[0].idStr : '',
                children,
                id: `${element}-${Date.now()}`
              })
            })
          };
          this.detailObj.baseLabelDtoList = [...baseLabelDtoList];
        } else {
          this.detailObj.baseLabelDtoList = []
        }
        this.loading = false
        this.visible = false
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
        let res = await zyImgUpload(params);
        return res;
      },
      handleFileUrl(file, name) {
        let url = 'zhongyuan/';
        url = url + name + '/' + new Date().getTime() + '_' + file.name;
        return url;
      },
      async onUploadChange(file, fileList, name, item) {
        let isPDF = "";
        if (file.raw.type == "image/jpeg" || file.raw.type == "'image/jpg'") {
          isPDF = file.raw.type;
        }
        const isLt2M = file.raw.size / 1024 / 1024 < 2;
        if (!isPDF) {
          this.$message.error("上传文件只能是 JPG 格式!");
          this.$refs[item].clearFiles();
        } else if (!isLt2M) {
          this.$message.error("上传文件大小不能超过 2MB!");
          this.$refs[item].clearFiles();
        } else {
          let fileUrl = this.handleFileUrl(file, name);
          let res = await this.uploadFile(file, fileUrl);
          this.handleAvatarSuccessPDF(res, file, name, {
            type: '',
            ocr: false
          });
        }
      },
      async onUploadChangeVI(file, fileList, name, item) {
        let isPDF = "";
        if (file.raw.type == "image/jpeg" || file.raw.type == "'image/jpg'") {
          isPDF = file.raw.type;
        }
        const isLt2M = file.raw.size / 1024 / 1024 < 5;
        if (!isPDF) {
          this.$message.error("上传文件只能是 JPG 格式!");
          this.$refs[item].clearFiles();
        } else if (!isLt2M) {
          this.$message.error("上传文件大小不能超过 5MB!");
          this.$refs[item].clearFiles();
        } else {
          let fileUrl = this.handleFileUrl(file, name);
          let res = await this.uploadFile(file, fileUrl);
          this.handleAvatarSuccessPDF(res, file, name, {
            type: '',
            ocr: false
          });
        }
      },
      async onUploadChangeSource(file, fileList, name, item) {
        const isLt2M = file.raw.size / 1024 / 1024 < 5;
        if (!isLt2M) {
          this.$message.error("上传文件大小不能超过 5MB!");
          this.$refs[item].clearFiles();
        } else {
          let fileUrl = this.handleFileUrl(file, name);
          let res = await this.uploadFile(file, fileUrl);
          this.handleAvatarSuccessPDF(res, file, name, {
            type: '',
            ocr: false
          });
        }
      },
      // 上传成功回调PDF
      handleAvatarSuccessPDF(res, file, name, obj) {
        let self = this;
        if (res.code == 9091 && res.subCode == 10002) {
          let params = {
            attachmentUrl: res.data,
          }
          switch (name) {
            case 'brandDrawImage':
              self.brandDrawImage = res.data;
              params['attachmentType'] = '7';
              params['attachmentName'] = '黑白图';
              if (self.applicantIdMap['brandDrawImage']) {
                params['idStr'] = self.applicantIdMap['brandDrawImage'];
              }
              this.save(params)
              break;
            case 'brandEffectImage':
              self.brandEffectImage = res.data;
              params['attachmentType'] = '8';
              params['attachmentName'] = '彩色图';
              if (self.applicantIdMap['brandEffectImage']) {
                params['idStr'] = self.applicantIdMap['brandEffectImage'];
              }
              this.save(params)
              break;
            case 'applicationImage':
              self.applicationImage = res.data;
              params['attachmentType'] = '9';
              params['attachmentName'] = '应用效果图';
              if (self.applicantIdMap['applicationImage']) {
                params['idStr'] = self.applicantIdMap['applicationImage'];
              }
              this.save(params)
              break;
            case 'viImage':
              self.viImage = res.data;
              params['attachmentType'] = '10';
              params['attachmentName'] = 'VI效果图';
              if (self.applicantIdMap['viImage']) {
                params['idStr'] = self.applicantIdMap['viImage'];
              }
              this.save(params)
              break;
            case 'drawImageOriginal':
              self.drawImageOriginal = res.data;
              params['attachmentType'] = '11';
              params['attachmentName'] = '商标图样源件';
              if (self.applicantIdMap['drawImageOriginal']) {
                params['idStr'] = self.applicantIdMap['drawImageOriginal'];
              }
              this.save(params)
              break;
            case 'applicationImageOriginal':
              self.applicationImageOriginal = res.data;
              params['attachmentType'] = '12';
              params['attachmentName'] = '应用效果图源件';
              if (self.applicantIdMap['applicationImageOriginal']) {
                params['idStr'] = self.applicantIdMap['applicationImageOriginal'];
              }
              this.save(params)
              break;
            case 'viImageOriginal':
              self.viImageOriginal = res.data;
              params['attachmentType'] = '13';
              params['attachmentName'] = 'VI源件';
              if (self.applicantIdMap['viImageOriginal']) {
                params['idStr'] = self.applicantIdMap['viImageOriginal'];
              }
              this.save(params)
              break;
            default:
              break;
          }
          this.applicantData[name] = res.data;
        } else {
          self.$message.warning(res.subMessage);
        }
        setTimeout(() => {
          // this.getOperateLoglist();
        }, 5000);
        self.$refs[name].clearFiles();
      },
      async saveBaseAttr() {
        let intClsList = []
        let labelList = []
        if (this.checkedSmallType.length > 0) {
          this.checkedSmallType.forEach(element => {
            intClsList.push(element)
          })
        }
        if (this.detailObj.baseLabelDtoList.length > 0) {
          for (let index = 0; index < this.detailObj.baseLabelDtoList.length; index++) {
            if (this.detailObj.baseLabelDtoList[index].value == '') {
              this.$message.warning('请选择标签')
              return
            }
            labelList.push(this.detailObj.baseLabelDtoList[index].value)
          }
        }
        if (labelList.length == 0) {
          this.$message.warning('请选择商标类别')
          return
        }
        if (!this.detailObj.brandDrawImage) {
          this.$message.warning('请上传黑白图')
          return
        }
        let params = {
          ...this.detailObj,
          intClsList,
          labelList,
          planningDirection: null,
          struct: '0',
        }
        delete params.baseLabelDtoList
        if (this.pageType == '1') {
          await createDesign(params).then(res => {
            if (res.code == '00000') {
              this.$message.success('保存成功')
              this.$emit('submited')
            }
          })
        } else {
          params = {
            brandDrawImage: this.brandDrawImage,
            brandEffectImage: this.brandEffectImage,
            applicationImage: this.applicationImage,
            viImage: this.viImage,
            drawImageOriginal: this.drawImageOriginal,
            applicationImageOriginal: this.applicationImageOriginal,
            viImageOriginal: this.viImageOriginal,
            idStr: this.proposalDesignDialogObj.idStr,
            proposalNo: params.proposalNo,
            brandName: params.brandName,
          }
          await updateDesign(params).then(res => {
            if (res.code == '00000') {
              this.$message.success('保存成功')
              this.$emit('submited')
            }
          })
        }
      },
      save(params) {
        let detailObj = this.detailObj
        switch (params.attachmentType) {
          case '7':
            detailObj['brandDrawImage'] = params.attachmentUrl
            break;
          case '8':
            detailObj['brandEffectImage'] = params.attachmentUrl
            break;
          case '9':
            detailObj['applicationImage'] = params.attachmentUrl
            break;
          case '10':
            detailObj['viImage'] = params.attachmentUrl
            break;
          case '11':
            detailObj['drawImageOriginal'] = params.attachmentUrl
            break;
          case '12':
            detailObj['applicationImageOriginal'] = params.attachmentUrl
            break;
          case '13':
            detailObj['viImageOriginal'] = params.attachmentUrl
            break;
          default:
            break;
        }
        this.detailObj = {
          ...detailObj
        }
      },
      // 上传限制PDF JPG 2
      beforeAvatarPJUpload(file) {
        let isPDF = "";
        if (file.type == "image/jpeg" || file.type == "'image/jpg'") {
          isPDF = file.type;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        return new Promise((resolve, reject) => {
          if (!isPDF) {
            this.$message.error("上传文件只能是 JPG 格式!");
            reject();
          } else if (!isLt2M) {
            this.$message.error("上传文件大小不能超过 2MB!");
            reject();
          } else {
            resolve();
          }
          resolve();
        });
      },
      beforeAvatarPJUploadSource(file) {
        const isLt2M = file.size / 1024 / 1024 < 5;
        return new Promise((resolve, reject) => {
          if (!isLt2M) {
            this.$message.error("上传文件大小不能超过 5MB!");
            reject();
          }
          resolve();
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
      async handleRemoteSearch(query, intCls, curLabelInfo, isDefault = 0) {
        var that = this;
        let params = {
          pageNo: 1,
          pageSize: 20,
          name: query,
          brandCategoryNum: (intCls + '').padStart(2, '0')
        };
        let res = await getBaseLabelList(params);
        if (res.code == '00000') {
          let arr = res.data.records || [];
          that.$set(curLabelInfo, 'children', arr);
          if (isDefault == 1 && arr.length > 0) {
            curLabelInfo.value = arr[0].idStr;
          }
        } else {
          that.$set(curLabelInfo, 'children', []);
        }
      },
      // 下载
      downLoadFile(type) {
        let filename = ''
        let url =
          this.applicantData[type].indexOf("http://") > -1 ||
          this.applicantData[type].indexOf("https://") > -1 ?
          this.applicantData[type] :
          this.imgBaseUrl + this.applicantData[type];
        switch (type) {
          case 'brandDrawImage':
            filename = '黑白图';
            break;
          case 'brandEffectImage':
            filename = '彩色图';
            break;
          case 'applicationImage':
            filename = '应用效果图';
            break;
          case 'viImage':
            filename = 'VI效果图';
            break;
          default:
            break;
        }
        let httpsUrl = url.replace('http://', 'https://')
        fetch(httpsUrl)
          .then(response => response.blob()) // 获取Blob对象
          .then(blob => {
            // 动态获取文件扩展名（如 .jpg、.png）
            const extension = url.split('.').pop().split(/\#|\?/)[0];
            filename = `${filename}.${extension}`; // 例如 "黑白图.jpg"
            const objectUrl = URL.createObjectURL(blob); // 创建可下载的URL
            const link = document.createElement('a'); // 创建a标签
            link.href = objectUrl;
            link.download = filename; // 设置下载的文件名
            document.body.appendChild(link); // 将a标签添加到DOM中
            link.click(); // 触发点击事件，开始下载
            document.body.removeChild(link); // 下载完成后移除a标签
          })
          .catch(error => console.error(error));
      },
      // 重新上传
      againUpload(name) {
        let self = this;
        self.$refs[name].$children[0].$refs.input.click();
      },
      cancel() {
        this.intClsListCy.forEach(element => {
          element.active = false
        });
        this.$emit('cancelDialog')
      },
    }
  }
</script>

<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #proposalDesignDialog {
    height: 760px;
    box-sizing: border-box;
    padding: 10px;
    padding-bottom: 0;
    position: relative;
    background-color: #F7F7F8;

    .proposal-content {
      height: 100%;
      display: flex;
      flex-direction: column;
      margin-bottom: 56px;
      overflow: auto;
    }

    .top-section {
      height: 70%;
      display: flex;
      gap: 10px;
      margin-bottom: 20px;

      .info-section {
        background-color: #fff;
        height: 533px;
        width: 50%;
        flex: 1;
        border-radius: 4px;
        box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
      }
    }

    .bottom-section {
      background-color: #fff;
      border-radius: 4px;
      margin-bottom: 68px;
      box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
    }

    .section-title {
      padding: 12px 15px 8px;
      font-size: 14px;
      font-weight: bold;
    }

    .info-content {
      padding: 15px;
      height: calc(100% - 80px);
      overflow: auto;

      .info-item {
        margin-bottom: 16px;
        line-height: 20px;
        display: flex;

        .label {
          width: 75px;
          margin-right: 8px;
          font-size: 13px;
          color: #666666;
          line-height: 32px;

          .requiredIcon {
            display: inline-block;
            width: 5px;

            span {
              color: red;
            }
          }
        }

        .value {
          line-height: 32px;
          color: #303133;
          flex: 1;

          .cantEdit {
            display: inline-block;
            width: 100%;
            height: 32px;
            line-height: 32px;
            background: #F6F6F6;
            border-radius: 2px;
            cursor: no-drop;
            box-sizing: border-box;
            padding-left: 10px;
          }

          .upload {
            font-size: 12px;
            color: #666666;
            line-height: 16px;
            text-decoration: underline;
            cursor: pointer;

            span {
              text-decoration: underline;
            }

            &:hover {
              color: #1C86FF;
            }
          }

          .uplTip {
            font-size: 12px;
            color: #999999;
            line-height: 18px;
            margin: 0 24px 0 5px;
          }

          .checkPrtFile {
            font-size: 12px;
            color: #666666;
            line-height: 16px;
            text-decoration: underline;
            cursor: pointer;

            &:hover {
              color: #FF7200;
            }
          }
        }

        .itemIpt,
        &::v-deep .el-input__inner {
          font-size: 13px;
          color: #333;
          width: 100%;
          height: 32px;
        }

        .form-info {
          width: 950px;
        }

        .brandType {
          box-sizing: border-box;
          padding: 0 10px;
          background: #FFFFFF;
          border-radius: 2px;
          border: 1px solid #DDDDDD;
          width: 370px;
          height: 32px;
          text-align: left;
          font-size: 13px;
          color: #999999;
        }

        .tagsBox {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-gap: 8px;

          .tags {
            display: flex;
            margin-bottom: 2px;

            .noDrop {
              cursor: no-drop;
            }

            .type {
              width: 50px;
              height: 26px;
              line-height: 26px;
              text-align: center;
              background: #FFF1E5;
              border-radius: 2px;
              font-size: 12px;
              color: #FF7200;
              margin-right: 4px;
            }

            .tag {
              box-sizing: border-box;
              padding: 0 5px;
            }

            .tag,
            ::v-deep .el-input__inner {
              flex: 1;
              height: 26px;
              line-height: 26px;
              background: #F6F6F6;
              border-radius: 2px;
              font-size: 12px;
              color: #333333;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              box-sizing: border-box;
              border: none !important;
            }
          }

          ::v-deep .el-input {
            border: none;
          }
        }
      }
    }

    .designInfo {
      .label {
        width: 90px !important;
      }

      .info-content {
        padding-bottom: 0;
        height: auto;
      }

      .uploadBoxA {
        display: flex;

        .upload-item {
          width: 94px !important;
          height: 94px !important;

          .icon-size {
            margin-bottom: 0;
          }
        }

        .upload-hove-loading {
          width: 94px !important;
          height: 94px !important;
        }
      }

      .uploadBoxB {
        .upload-item {
          width: 278px !important;
          height: 100px !important;
        }

        .upload-hove-loading {
          width: 278px !important;
          height: 100px !important;
        }
      }

      .info-item {
        margin-bottom: 14px;
      }

      .info-item:nth-last-of-type(1) {
        margin-bottom: 0;
      }
    }

    .upload-item {
      width: 94px;
      height: 94px;
      background: #FFFFFF;
    }

    .upload-hover {
      display: inline-flex;
      justify-content: center;
      align-items: center;

      .file-img {
        width: 94px;
        height: 94px;
        background: #FFFFFF;
        object-fit: contain;
      }

      .upload-hove-loading {
        width: 94px;
        height: 94px;
      }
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
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 400;
        color: #d2d2d2;

        .icon-size {
          font-size: 29px;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .icon-addC {
          display: inline-block;
          width: 16px;
          height: 16px;
          margin-top: 10px;
        }

        span {
          line-height: 28px;
          color: #bbb;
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
        width: 94px;
        height: 94px;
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

    .design-files {
      .file-item {
        margin-bottom: 15px;

        .file-label {
          margin-bottom: 8px;
          color: #606266;
        }

        .file-preview {
          width: 100%;
          height: 120px;
          border: 1px dashed #d9d9d9;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .preview-img {
            width: 100px;
            height: 100px;
          }

          .image-slot {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            color: #909399;
            font-size: 30px;
          }

          .file-actions {
            margin-top: 8px;
          }
        }
      }
    }

    .operation-list {
      padding: 15px;
      overflow-y: auto;
      padding-bottom: 0;
      min-height: 85px;

      .el-timeline-item {
        padding-bottom: 1px;
      }

      .timeline-content {
        flex-direction: column;
        font-size: 12px;

        .time {
          margin-bottom: 4px;
          font-size: 12px;
          color: #666666;
          line-height: 20px;

          .name {
            padding: 0 10px 0 20px;
            color: #373737;
          }
        }

        .content {
          color: #666666;
          line-height: 20px;

          ::v-deep .timeLineName {
            color: #333333;
          }
        }
      }

      .no-data {
        text-align: center;
        line-height: 55px;
        font-size: 12px;
        color: #bbb;
      }
    }

    .butBox {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 56px;
      line-height: 56px;
      background: #FFFFFF;
      box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
      display: flex;
      justify-content: flex-end;
      align-items: center;

      .tip {
        font-size: 12px;
        color: #666;

        img {
          display: inline-block;
          width: 12px;
          height: 12px;
          margin-right: 5px;
          position: relative;
          top: 1px;
        }
      }

      .buts {
        margin-top: 0;
        margin-right: 40px;

        .btn {
          margin-left: 16px;
          width: 160px;
        }
      }
    }
  }

  .dirBtn {
    width: 370px;
    height: 30px;
    border: 1px solid #dddddd;
    border-radius: 2px;
    padding: 0 15px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: #333;
    cursor: pointer;

    .w400 {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
      max-width: 400px;
    }

    .caret {
      font-size: 16px;
      color: #666666;
    }
  }
</style>
<style lang="scss">
  .nice-classify-dlg {
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 12px;

    li {
      float: left;
      cursor: pointer;
      margin: 4px;

      span {
        width: 96px;
        height: 32px;
        box-sizing: border-box;
        line-height: 32px;
        padding-left: 8px;
        border: 1px solid #e4e4e4;
        margin-left: -1px;
        margin-top: -1px;
        display: block;
        text-align: left;
      }
    }

    .active span {
      position: relative;
      background: rgba(255, 114, 0, 0.1);
      border-radius: 1px 0px 0px 0px;
      color: #FF7200;
    }

    .haveData {
      border-color: #ffb072;
      color: #ff7200;
      background: #FFF0E5;
    }
  }

  .btn-wrapper {
    margin-top: 21px;
    display: flex;
    justify-content: flex-end;
  }

  .btn {
    width: 80px;
  }

  ::v-deep .noNice {
    color: #999;
    position: relative;
    top: -2px;
  }

  ::v-deep .hasNice {
    color: #FF7200;
    background: rgba(255, 114, 0, 0.1);
  }

  .dirPopoverWrapper {
    width: 470px;
    box-shadow: 0px 2px 6px 2px rgba(12, 27, 50, 0.1);
    border-radius: 2px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);

    .popWra {
      flex: 1;
      padding: 10px 15px;
      box-sizing: border-box;
    }

    .popLeft {
      border-right: 1px solid #eeeeee;

      .dirListWra {
        width: 100%;
        height: 256px;
        overflow: auto;
      }

      .activeDir {
        color: #FF7200 !important;
      }

      .dirItem {
        height: 32px;
        line-height: 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-left: 10px;
        font-size: 12px;
        color: #222222;
        cursor: pointer;

        &:hover {
          background: #F6F6F6;
        }

        &:hover .rightIcon {
          background-image: url('@/assets/images/trademarkPlan/icon-right-act.png');
        }

        .dirLabel {
          max-width: 120px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .dirIcon {
          width: 50px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 10px;
          box-sizing: border-box;
        }

        .rightIcon {
          width: 10px;
          height: 10px;
          display: inline-block;
          background-image: url('@/assets/images/trademarkPlan/icon-right.png');
          background-size: cover;
          /* 让背景图片覆盖整个元素 */
          transition: background-image 0.3s ease;
          /* 添加过渡效果 */
          // &:hover{
          //   background-image: url('@/assets/images/trademarkPlan/icon-right-act.png');
          // }
        }
      }
    }

    .popRight {
      padding-top: 16px;

      .viewDirItem {
        display: flex;
        line-height: 20px;
        font-size: 12px;
        color: #333333;
        margin-bottom: 5px;

        .label {
          width: 60px;
          color: #999999;
        }

        .cont {
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          /* 限制行数 */
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }

      .noData {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 120px;
        color: #BBBBBB;
        font-size: 12px;
      }

    }
  }

  .designDLGNice {
    .form-info {
      width: 950px;
    }
  }
</style>