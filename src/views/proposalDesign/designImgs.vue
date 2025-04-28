<template>
  <div id="designImgs">

    <div id="serchContent">
      <div class="condition-wrapper">
        <!-- 筛选条件头部 -->
        <div class="flex" style="position: relative;">
          <div class="conditionTitle">筛选条件：</div>
          <!-- 已选筛选条件展示区域 -->
          <div class="condition-info" :class="isOpen?'openedInfo':'closedInfo'">
            <div class="conditionList">
              <!-- 已选条件组 -->
              <div class="checked-group" ref="checkedGroup">
                <!-- 遍历已选条件 -->
                <span v-for="item in checkedConditionArr" :key="item.id" :title="item.dictLabel"
                  class="checked-group-box">
                  {{ item.dictLabel }}
                  <!-- 删除单个条件按钮 -->
                  <span style="margin: 0 4px; cursor: pointer;position: absolute;right: 0;"
                    @click="closeCheckCondition(item.type, item)"><img
                      src="@/assets/images/trademarkWarehouse/icon-cha.png" alt="" /></span>
                </span>
                <!-- 清除全部条件按钮 -->
                <span v-if="checkedConditionArr.length" class="checked-group-del"
                  @click="deletedAllSearchCondition">全部清除</span>
              </div>
            </div>
            <!-- 条件折叠时的更多按钮 -->
            <div class="ellMore" ref="ellMore">
              <span>...</span>
              <span v-if="checkedConditionArr.length" class="checked-group-del"
                @click="deletedAllSearchCondition">全部清除</span>
            </div>
          </div>

          <!-- 历史筛选条件区域 -->
          <div class="condition-history">
            <!-- 保存筛选按钮 -->
            <span class="saveConditionBtn" @click="showSaveConditionDia()">
              <img src="@/assets/images/trademarkWarehouse/icon-save.png" alt="" /> <span>保存筛选</span>
            </span>
            <!-- 历史筛选条件下拉框 -->
            <el-popover placement="bottom-end" width="400" trigger="click" v-model="filterState" style="top: 79px">
              <!-- 历史条件搜索框 -->
              <div class="filter-search-box">
                <el-input placeholder="请输入关键字" suffix-icon="el-icon-search" v-model="selectedHistoryConditionSearch">
                </el-input>
                <!-- 历史条件列表 -->
                <!-- 过滤搜索内容 -->
                <div class="filter-search-content globalScroll">
                  <!-- 遍历历史条件选项 -->
                  <div class="filter-item" v-for="(item, index) in historyConditionOptions"
                    v-show="item.conditionName.includes(selectedHistoryConditionSearch)" :key="index"
                    :style="{color: item.id == selectedHistoryCondition ? '#ff7200' : '#222'}"
                    @click="changeSelCondition(item)">
                    <!-- 条件项 -->
                    <div class="filter-li">
                      <!-- 条件名称 -->
                      <span class="conditionName">{{ item.conditionName }}</span>
                      <!-- 删除按钮 -->
                      <img @click.stop="deleteFilter(item)" src="@/assets/images/common/delete.png" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <!-- 历史条件下拉触发器 -->
              <div class="filter-box" slot="reference">
                <nav class="filter-name">{{ selectedHistoryConditionName ? selectedHistoryConditionName : '已存筛选' }}
                </nav>
                <i v-if="filterState" class="el-icon-caret-top" style="color: #ff7200"></i>
                <i v-else class="el-icon-caret-bottom"></i>
              </div>
            </el-popover>
          </div>

          <!-- 展开/收起按钮 -->
          <div class="slide">
            <el-tooltip class="item" effect="dark" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()"
                :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')"
                alt="" />
            </el-tooltip>
          </div>
        </div>

        <!-- 筛选条件主体内容 -->
        <div class="flex conditionContent" v-show="!isOpen">
          <!-- 商标名称搜索区域 -->
          <div class="associatSearch">
            <!-- 搜索类型选择 -->
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :title="item.dictLabel"
                :label="item.dictLabel" :value="item.dictValue" style="width: 152px;"></el-option>
            </el-select>
            <!-- 双重条件搜索框 -->
            <span v-if="iptType==3">
              名称包含：<el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vagueA" class="seacBox"
                @keyup.enter.native="handleSelIpt()">
              </el-input>
              且 名称不含：<el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vagueB" class="seacBox"
                @keyup.enter.native="handleSelIpt()">
              </el-input>
            </span>
            <!-- 单一条件搜索框 -->
            <span v-else>
              <el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vague" class="seacBox seacBoxOnly"
                @keyup.enter.native="handleSelIpt()"></el-input>
            </span>
            <!-- 搜索按钮 -->
            <div class="associatSearchIcon" @click="handleSelIpt()">
              <img src="@/assets/images/trademarkWarehouse/icon-search-white.png" class="searchBtn" alt="" />
            </div>
          </div>
          <div class="mainCondition">
            <!-- 日期筛选弹出框 -->
            <el-popover ref="datePopover" placement="bottom" width="200" content="" :visible.sync="datePopoverVisible"
              @show="showDatePopoverVisible" @hide="hideDatePopoverVisible">
              <div class="popoverWrapper">
                <!-- 日期类型选择 -->
                <div class="popoverItem">
                  <div class="ppLabel">日期类型</div>
                  <el-select v-model="dateType" placeholder="日期类型" size="mini" class="dateTypeSel">
                    <el-option v-for="item in dateTypeOpts" :key="item.dictValue" :label="item.dictLabel"
                      :value="item.dictValue"></el-option>
                  </el-select>
                </div>

                <div class="popoverItem">
                  <div class="ppLabel">日期选择</div>
                  <el-date-picker v-model="dateRange" class="datePicker" type="daterange"
                    :picker-options="pickerOptions" size="mini" range-separator="至" start-placeholder="开始日期"
                    end-placeholder="结束日期" value-format="yyyy-MM-dd">
                  </el-date-picker>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDate()">重置</span>
                  <span class="confirmBtn" @click="confirmDate()">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="datePopoverVisible = true ">日期筛选 <img
                  :src="datePopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')"
                  style="width: 10px;" alt="" /></span>
            </el-popover>

            <!-- 说明 -->
            <div class="prependSelect">
              <span class="label">说明</span>
              <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('describe')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in describe" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </div>

            <!-- 所属部门 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">所属部门</span>
              <el-popover ref="departPopover" placement="bottom-end" width="200" content=""
                :visible.sync="departPopoverVisible" @show="showDepartPopoverVisible" @hide="hideDepartPopoverVisible">
                <div class="departPopoverWrapper">
                  <div class="departWra">
                    <el-tree class="tree" :data="departmentList" show-checkbox :props="defaultProps" node-key="idStr"
                      :default-checked-keys="checkedDepart" ref="departTree" highlight-current default-expand-all
                      :expand-on-click-node="false" @check-change="handleDepartChange">
                      <span class="custom-tree-node" slot-scope="{ node }">
                        <el-tooltip v-if="node.label.length > 6" class="item" effect="light" :content="node.label"
                          placement="top-start">
                          <span class="nodeLabel">{{ node.label }}</span>
                        </el-tooltip>
                        <span v-else class="nodeLabel">{{ node.label }}</span>
                      </span>
                    </el-tree>
                  </div>
                  <div class="departFoot">
                    <div class="resetBtn" @click="resetDepart()">重 置</div>
                    <div class="confirmBtn" @click="changeCondition('department')">确 认</div>
                  </div>
                </div>
                <span slot="reference" class="brandType"
                  @click="departPopoverVisible = true, checkedDepart = checkedConditionObj.belongDepartmentIds">
                  {{ checkedConditionObj.belongDepartmentIds.length ? `已选 ${checkedConditionObj.belongDepartmentIds.length} 个` : '请选择' }}
                  <i :class="checkedConditionObj.belongDepartmentIds.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'"
                    class="icon-down"></i>
                </span>
              </el-popover>
            </div>

            <!-- 设计师 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">设计师</span>
              <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in isBrandDefinitionOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <!-- 所属端口 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">所属端口</span>
              <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in isBrandDefinitionOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <!-- 商标类别 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <el-popover placement="top" width="160" v-model="visible">
                <el-button slot="reference" size="small" type="text" class="brandType noNice">商标类别</el-button>
                <div>
                  <div class="form-info">
                    <ul class="nice-classify">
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
            </div>

            <!-- 精品提案 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">精品提案</span>
              <el-select v-model="checkedConditionObj.premiumProposal" @change="changeCondition('premiumProposal')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in premiumProposalOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>
          </div>
        </div>
      </div>
      <el-dialog v-loading="homeLoading" :visible.sync="showSaveConditionDiaVisible" width="342px" top="25vh"
        title="保存筛选条件" :show-close="true" :append-to-body="false" :close-on-click-modal="false" class="dialogWrapper">
        <div class="lineItem">
          <div class="label"><span style="color: red;">*</span> 自定义筛选名称</div>
          <div class="con">
            <el-input v-model="conditionName" type="text" size="small" class="ipt" placeholder="请输入，50字以内"
              maxlength="50" show-word-limit></el-input>
          </div>
        </div>
        <div class="footer">
          <el-button class="btn" size="small" type="plain" @click="closeSaveDia()">取消</el-button>
          <el-button class="btn" size="small" type="primary" @click="handleSubmitSaveDia()">确认</el-button>
        </div>
      </el-dialog>
    </div>

    <div class="bottom-section">
      <div style="background-color: #fff;box-sizing: border-box;padding: 20px;">
        <div class="right-btn">
          <el-button type="primary" @click='batchAllocation()'
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量审核
          </el-button>
        </div>
      </div>
    </div>

    <div class="pendingApproval">
      <div class="designImgBox">
        <div class="designItem" v-for="(item, index) in brandList" :key="index">
          <!-- 左上角可勾选，右上角固定显示“设计师”，图片下方分两行，第一行靠左显示，第二行左右靠边布局 -->
          <!-- <img src="@/assets/images/tradeMarkSales/dgjBg.png" alt="" /> -->
          <div class="item-header">
            <el-checkbox v-model="item.checked"></el-checkbox>
            <span class="designer-label">设计师</span>
          </div>
          <div class="item-content">
            <img src="@/assets/images/tradeMarkSales/icon-search-active.png" alt="" />
            <div class="content-info">
              <div class="info-row"></div>
              <div class="info-row"><span>09-25</span><span>商标名称</span></div>
              <div class="info-row bottom">
                <span class="btn" @click="updateDesign()">上传</span>
                <span class="btn" @click="passDesign(item.name)">通过</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog :visible.sync="proposalDesignDialogShow" top="50px" class="proposalDesignDialog" width="1000px"
      title="提案设计" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <proposalDesignDialog :proposalDesignDialogObj="proposalDesignDialogObj" :pageType="'3'">
      </proposalDesignDialog>
    </el-dialog>
    <el-dialog :visible.sync="batchReviewDialogShow" class="batchReviewDialog confirmDialog" width="380px" title=""
      :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <batchReviewDialog @cancelDialog="batchReviewDialogShow = false" :batchReviewDialogArr="batchReviewDialogArr">
      </batchReviewDialog>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getWarehousePageList,
    getBaseAttrList,
    getBaseLabelList,
    getWarehouseFieldCount,
    brandUpOrDown,
    getConditionList,
    saveCondition,
    getBrandEncryptionKey,
    batchRemove
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import {
    getDepartmentTreeByUserId,
    getDataPermissionUserList,
    getConsultByAllPageList,
    getConsultByBrandPageList,
    getConsultByCustomerPageList,
  } from '@/apis/trademarkSales/consultMag';
  import proposalDesignDialog from './components/proposalDesignDialog.vue';
  import batchReviewDialog from './components/batchReviewDialog.vue';
  import {
    intClsList,
    groupsData
  } from '@/utils/js/constant'
  import {
    mapState
  } from 'vuex';
  let CHECKED_CON_MAP = new Map();
  export default {
    name: '',
    components: {
      proposalDesignDialog,
      batchReviewDialog,
    },
    props: {
      pageType: {
        type: String,
        default: '1'
      },
    },
    data() {
      return {
        isOpen: false,
        checkedConditionArr: [],
        checkedConditionObj: {
          intCls: [],
          terms: [],

          hasBrandName: null,
          noHasBrandName: null,
          applicantNames: null,

          isEffectPicture: null,
          sameTmNameType: null,
          regYear: null,
          isBrandDefinition: null,
          premiumProposal: null,
          isRemark: null,
          applicantType: null,

          brandApplicantMin: null,
          brandApplicantMax: null,
          brandRegMin: null,
          brandRegMax: null,
          brandTransferMin: null,
          brandTransferMax: null,
          brandIncreaseMin: null,
          brandIncreaseMax: null,

          appStartDate: null,
          appEndDate: null,
          announcementStartDate: null,
          announcementEndDate: null,
          regStartDate: null,
          regEndDate: null,
          upStartDate: null,
          upEndDate: null,
          downStartDate: null,
          downEndDate: null,
          tradeStartDate: null,
          tradeEndDate: null,

          regNos: null,
          brandDefinition: null,
          noHasBrandDefinition: null,
          scope: null,
          remark: null,

          struct: [],
          upOrDown: null,
          relateAttrId: [],
          downReasons: [],

          brandChineseNumType: [],
          brandChineseNumMin: '',
          brandChineseNumMax: '',
          brandEnglishNumType: [],
          brandEnglishNumMin: '',
          brandEnglishNumMax: '',

          sellMinPrice: null,
          sellMaxPrice: null,

          relateLabelIds: null,
          sellStatus: [],
          statusName: [],
          relateStoreId: [],

          intCls: [],
          terms: [],
          belongDepartmentIds: [],
        },
        iptType: '1',
        iptTypeOptions: [{
          dictValue: '1',
          dictLabel: '商标名包含'
        }, {
          dictValue: '2',
          dictLabel: '商标名不含'
        }, {
          dictValue: '3',
          dictLabel: '商标名包含且不含'
        }],
        popoverNumObj: {
          brandApplicantMin: null,
          brandApplicantMax: null,
          brandRegMin: null,
          brandRegMax: null,
          brandTransferMin: null,
          brandTransferMax: null,
          brandIncreaseMin: null,
          brandIncreaseMax: null,
        },
        vague: '',
        vagueA: '',
        vagueB: '',
        datePopoverVisible: false,
        dateType: 1,
        dateTypeOpts: [{
          dictValue: 1,
          dictLabel: '创建时间'
        }, {
          dictValue: 2,
          dictLabel: '分配时间'
        }, {
          dictValue: 3,
          dictLabel: '设计时间'
        }, ],
        dateRange: [],
        pickerOptions: {},
        selectedHistoryConditionSearch: '',
        historyConditionOptions: [],
        selectedHistoryCondition: null,
        selectedHistoryConditionName: null,
        filterState: false,
        visible: false,
        intClsListCy: intClsList,
        checkedSmallType: [],
        describe: [{
            dictValue: 1,
            dictLabel: '有说明'
          },
          {
            dictValue: 2,
            dictLabel: '无说明'
          }
        ],
        homeLoading: false,
        showSaveConditionDiaVisible: false,
        conditionName: '',
        isBrandDefinitionOpts: [{
            dictLabel: '全部',
            dictValue: null
          },
          {
            dictLabel: '有释义',
            dictValue: 1
          },
          {
            dictLabel: '无释义',
            dictValue: 0
          }
        ],
        premiumProposalOpts: [{
            dictLabel: '精品',
            dictValue: 1
          },
          {
            dictLabel: '非精品',
            dictValue: 0
          },
        ],
        homePagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        departPopoverVisible: false,
        departmentList: [],
        defaultProps: {
          children: 'children',
          label: 'name',
          isLeaf: (data, node) => {
            if (node.level === 2) {
              return true
            }
          }
        },
        checkedDepart: [],
        brandStructOpts: [],
        brandList: [{
            name: 1,
            checked: false,
          },
          {
            name: 2,
            checked: false,
          },
          {
            name: 3,
            checked: false,
          },
          {
            name: 4,
            checked: false,
          },
          {
            name: 5,
            checked: false,
          },
          {
            name: 6,
            checked: false,
          },
          {
            name: 7,
            checked: false,
          },
          {
            name: 8,
            checked: false,
          },
          {
            name: 9,
            checked: false,
          },
          {
            name: 10,
            checked: false,
          },
        ],
        proposalDesignDialogShow: false,
        proposalDesignDialogObj: {},
        batchReviewDialogShow: false,
        batchReviewDialogArr: [],
        idStrList: [],
      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList, // 角色权限列表
        roleDepartmentId: state => state.roleDepartmentId, // 角色部门ID
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice, // 仓库登录信息
      }),
      selectedTotal() {
        return this.multipleSelection1.length;
      },
    },
    watch: {
      checkedConditionArr: {
        handler(newVal) {
          if (this.checkedConditionArr.length > 0) {
            if (this.isOpen && this.$refs.checkedGroup) {
              this.$nextTick(() => {
                let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
                if (checkedGroupH > 36) {
                  this.setTableHeight();
                  if (this.screenWidth >= 1575) {
                    this.setSearchContentHeight(220);
                  } else {
                    this.setSearchContentHeight(220);
                  }
                } else {
                  this.setTableHeight('default');
                  if (this.screenWidth >= 1575) {
                    this.setSearchContentHeight(150);
                    // this.setSearchContentHeight(115);
                  } else {
                    this.setSearchContentHeight(150);
                  }
                }
              })
            } else {
              if (this.isOpen) {
                this.setTableHeight('default');
                if (this.screenWidth >= 1575) {
                  this.setSearchContentHeight(150);
                } else {
                  this.setSearchContentHeight(150);
                }
              } else {
                this.setTableHeight('init');
                this.setSearchContentHeight(60);
              }
            }
          } else {
            if (this.isOpen) {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(150);
              } else {
                this.setSearchContentHeight(150);
              }
            } else {
              this.setTableHeight('init');
              this.setSearchContentHeight(60);
            }
          }
          this.$nextTick(() => {
            if (this.$refs.checkedGroup) {
              let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
              if (checkedGroupH > 36) {
                if (!this.isOpen) {
                  this.$refs.ellMore.style.display = 'block';
                } else {
                  this.$refs.ellMore.style.display = 'none';
                }
              } else {
                this.$refs.ellMore.style.display = 'none';
              }
            }
          })

        },
        deep: true,
        immediate: true,
      },
      pageType: {
        handler(newVal) {
          this.getConditionListFn()
        }
      }
    },
    created() {},
    mounted() {
      this.getConditionListFn()
      this.getDepartmentList()
    },
    methods: {
      changeSelCondition(item) {
        this.selectedHistoryCondition = item.id;
        this.selectedHistoryConditionName = item.conditionName;
        this.filterState = false;
        let key = this.historyConditionOptions.filter(item => item.id == this.selectedHistoryCondition)[0].conditionName
        this.getConditionListFn(key);
      },
      getConditionListFn(key) {
        getConditionList({
          type: Number(this.pageType) + 1,
          conditionName: key || ''
        }).then(res => {
          if (res.code == 0) {
            if (!key || key == '') {
              this.historyConditionOptions = res.data;
              this.dcHistoryConditionOptions = res.data;
            } else {
              let arr = res.data && res.data.length ? JSON.parse(res.data[0].content) : [];
              this.handleSelectedCondition(arr)
            }
          } else {
            this.historyConditionOptions = [];
          }
        })
      },
      handleSelectedCondition(data) {
        var that = this;
        if (!data || data.length == 0) {
          return
        }
        console.log(data);
        that.deletedAllSearchCondition('1');
        CHECKED_CON_MAP = new Map();


        let arr1 = [],
          arr2 = [],
          arr3 = [],
          arr4 = [];
        data.forEach(item => {
          CHECKED_CON_MAP.set(item.type, item);
          if (item.type == 'containVague') {
            that.iptType = item.dictValue.split(';')[0] || 1
            if (that.iptType == 3) {
              this.vagueA = item.dictLabel.split(' 且 不包含: ')[0].split('商标名称包含: ')[1] || '';
              this.vagueB = item.dictLabel.split(' 且 不包含: ')[1] || '';
            } else {
              this.vague = item.dictValue.split(';')[1] || '';
            }
            if (this.iptType == 1) {
              this.checkedConditionObj.hasBrandName = this.vague;
              this.checkedConditionObj.noHasBrandName = null;
              this.checkedConditionObj.applicantNames = null;
            } else if (this.iptType == 2) {
              this.checkedConditionObj.hasBrandName = null;
              this.checkedConditionObj.noHasBrandName = this.vague;
              this.checkedConditionObj.applicantNames = null;
            } else if (this.iptType == 3) {
              this.checkedConditionObj.hasBrandName = this.vagueA;
              this.checkedConditionObj.noHasBrandName = this.vagueB;
              this.checkedConditionObj.applicantNames = null;
            } else if (this.iptType == 4) {
              this.checkedConditionObj.hasBrandName = null;
              this.checkedConditionObj.noHasBrandName = null;
              this.checkedConditionObj.applicantNames = this.vague;
            }
          } else if (item.type == 'isEffectPicture') {
            this.checkedConditionObj.isEffectPicture = item.dictValue;
          } else if (item.type == 'sameTmNameType') {
            this.checkedConditionObj.sameTmNameType = item.dictValue;
          } else if (item.type == 'regYear') {
            this.checkedConditionObj.regYear = item.dictValue;
          } else if (item.type == 'isBrandDefinition') {
            this.checkedConditionObj.isBrandDefinition = item.dictValue;
          } else if (item.type == 'applicantType') {
            this.checkedConditionObj.applicantType = item.dictValue;
          } else if (item.type == 'brandApplicant') {
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandApplicantMin = str.split(' - ')[0] || null;
            this.popoverNumObj.brandApplicantMax = str.split(' - ')[1] || null;
            this.checkedConditionObj.brandApplicantMin = str.split(' - ')[0] || null;
            this.checkedConditionObj.brandApplicantMax = str.split(' - ')[1] || null;
          } else if (item.type == 'brandReg') {
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandRegMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandRegMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandRegMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandRegMax = str.split(' - ')[1] || null;;
          } else if (item.type == 'brandTransfer') {
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandTransferMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandTransferMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandTransferMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandTransferMax = str.split(' - ')[1] || null;;
          } else if (item.type == 'brandIncrease') {
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandIncreaseMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandIncreaseMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandIncreaseMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandIncreaseMax = str.split(' - ')[1] || null;;
          } else if (item.type == 'dateRange') {
            this.dateType = item.dictValue.split(';')[0] + '';
            this.dateRange = item.dictValue.split(';')[1].split(',');
            if (this.dateType == '1') {
              this.checkedConditionObj.appStartDate = this.dateRange[0];
              this.checkedConditionObj.appEndDate = this.dateRange[1];
            } else if (this.dateType == '2') {
              this.checkedConditionObj.announcementStartDate = this.dateRange[0];
              this.checkedConditionObj.announcementEndDate = this.dateRange[1];
            } else if (this.dateType == '3') {
              this.checkedConditionObj.regStartDate = this.dateRange[0];
              this.checkedConditionObj.regEndDate = this.dateRange[1];
            } else if (this.dateType == '4') {
              this.checkedConditionObj.upStartDate = this.dateRange[0];
              this.checkedConditionObj.upEndDate = this.dateRange[1];
            } else if (this.dateType == '5') {
              this.checkedConditionObj.downStartDate = this.dateRange[0];
              this.checkedConditionObj.downEndDate = this.dateRange[1];
            } else if (this.dateType == '6') {
              this.checkedConditionObj.tradeStartDate = this.dateRange[0];
              this.checkedConditionObj.tradeEndDate = this.dateRange[1];
            }
          } else if (item.type == 'regNo') {
            this.diyRegNoIpt = item.dictValue;
            this.checkedConditionObj.regNos = item.dictValue ? item.dictValue.split('\n').join(',') : '';
          } else if (item.type == 'brandDefinition') {
            // this.diyBrandDefinitionIpt = item.dictValue;
            // this.checkedConditionObj.brandDefinition = item.dictValue;

            that.bdIptType = item.dictValue.split(';')[0] || '1';
            if (that.bdIptType == 3) {
              this.diyBrandDefinitionIpt = item.dictLabel.split(' 且 不包含: ')[0].split('品牌释义包含: ')[1] || '';
              this.diyNoBrandDefinitionIpt = item.dictLabel.split(' 且 不包含: ')[1] || '';
            } else if (that.bdIptType == 1) {
              this.diyBrandDefinitionIpt = item.dictLabel.split(': ')[1] || '';
            } else if (that.bdIptType == 2) {
              this.diyNoBrandDefinitionIpt = item.dictLabel.split(': ')[1] || '';
            }
            if (this.bdIptType == 1) {
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = null;
            } else if (this.bdIptType == 2) {
              this.checkedConditionObj.brandDefinition = null;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            } else if (this.bdIptType == 3) {
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            }
          } else if (item.type == 'scope') {
            this.diyScopeIpt = item.dictValue;
            this.checkedConditionObj.scope = item.dictValue;
          } else if (item.type == 'remark') {
            this.diyRemarkIpt = item.dictValue;
            this.checkedConditionObj.remark = item.dictValue;
          } else if (item.type == 'structName') {
            this.checkedConditionObj.struct = item.dictValue.split('、');
            for (let i = 0; i < this.brandStructOpts.length; i++) {
              if (item.dictValue.indexOf(this.brandStructOpts[i].dictValue) > -1) {
                this.$set(this.brandStructOpts[i], 'active', true);
              }
            }

            // this.checkedConditionObj.struct = item.dictValue;
            // this.colData1.forEach(col=>{
            //   if(col.prop == item.type){
            //     this.$set(col,'curSelect',item.dictValue);
            //   }
            // })
          } else if (item.type == 'saleStatusName') {
            this.checkedConditionObj.upOrDown = item.dictValue;
            this.colData1.forEach(col => {
              if (col.prop == item.type) {
                this.$set(col, 'curSelect', item.dictValue);
              }
            })
          } else if (item.type == 'attrName') {
            this.checkedConditionObj.relateAttrId = item.dictValue.split('、');
            for (let i = 0; i < this.attrNameOpts.length; i++) {
              if (item.dictValue.indexOf(this.attrNameOpts[i].dictValue) > -1) {
                this.$set(this.attrNameOpts[i], 'active', true);
              }
            }

            // let ss = this.attrNameOpts.find(it => it.dictValue === item.dictValue) ? item.dictValue : null;
            // this.checkedConditionObj.relateAttrId = ss;
            // this.colData1.forEach(col=>{
            //   if(col.prop == item.type){
            //     this.$set(col,'curSelect',ss);
            //   }
            // })
          } else if (item.type == 'statusName') {
            this.checkedConditionObj.statusName = item.dictValue.split('、');
            for (let i = 0; i < this.statusNameOpts.length; i++) {
              if (item.dictValue.indexOf(this.statusNameOpts[i].dictValue) > -1) {
                this.$set(this.statusNameOpts[i], 'active', true);
              }
            }
          } else if (item.type == 'sellStatus') {
            this.checkedConditionObj.sellStatus = item.dictValue.split('、');
            for (let i = 0; i < this.sellStatusOpts.length; i++) {
              if (item.dictValue.indexOf(this.sellStatusOpts[i].dictValue) > -1) {
                this.$set(this.sellStatusOpts[i], 'active', true);
              }
            }

          } else if (item.type == 'storeName') {
            this.checkedConditionObj.relateStoreId = item.dictValue.split('、');
            for (let i = 0; i < this.storeNameOpts.length; i++) {
              if (item.dictValue.indexOf(this.storeNameOpts[i].dictValue) > -1) {
                this.$set(this.storeNameOpts[i], 'active', true);
              }
            }
          } else if (item.type == 'brandChineseNum') {
            if (item.dictValue.indexOf('-') > -1) {
              this.checkedConditionObj.brandChineseNumMin = item.dictValue.split('-')[0];
              this.checkedConditionObj.brandChineseNumMax = item.dictValue.split('-')[1];
              this.bcNumMin = item.dictValue.split('-')[0];
              this.bcNumMax = item.dictValue.split('-')[1];
            } else {
              arr1.push(item.dictValue);
              this.brandChineseNumOpts.forEach(bn => {
                if (bn.dictValue == item.dictValue) {
                  this.$set(bn, 'active', true);
                }
              })
            }
          } else if (item.type == 'brandEngNum') {
            if (item.dictValue.indexOf('-') > -1) {
              this.checkedConditionObj.brandEnglishNumMin = item.dictValue.split('-')[0];
              this.checkedConditionObj.brandEnglishNumMax = item.dictValue.split('-')[1];
              this.beNumMin = item.dictValue.split('-')[0];
              this.beNumMax = item.dictValue.split('-')[1];
            } else {
              arr2.push(item.dictValue);
              this.brandEngNumOpts.forEach(bn => {
                if (bn.dictValue == item.dictValue) {
                  this.$set(bn, 'active', true);
                }
              })
            }
          } else if (item.type == 'sellPrice') {
            this.checkedConditionObj.sellMinPrice = item.dictValue.split('-')[0];
            this.checkedConditionObj.sellMaxPrice = item.dictValue.split('-')[1];
            if (item.isZdy == '1') {
              this.minPrice = item.dictValue.split('-')[0];
              this.maxPrice = item.dictValue.split('-')[1];
            } else {
              this.curSelPriceVal = item.dictValue;
            }
          } else if (item.type == 'labelNames') {
            let ss = this.labelNameOpts.find(it => it.dictValue === item.dictValue) ? item.dictValue : null;
            ss && arr3.push(ss);
          } else if (item.type == '45types') {
            arr4.push(item.dictValue + '');
            // if(item.dictValue.length > 2){
            //   item.dictLabel = item.dictValue.substring(0,2) + ' ' + item.dictLabel;
            // }
          }
        })
        Object.assign(that.checkedConditionArr, data);

        that.$nextTick(() => {
          that.checkedConditionObj.brandChineseNumType = arr1;
          that.checkedConditionObj.brandEnglishNumType = arr2;
          that.selLnArr = arr3;
          that.checkedConditionObj.relateLabelIds = that.selLnArr.join(',');

          let intCls = [],
            terms = [];
          that.checkedSmallType = arr4;
          that.checkedSmallType.forEach(item => {
            if (item.length > 3) {
              terms.push(item);
            } else {
              intCls.push(Number(item));
            }
          })
          that.checkedConditionObj.intCls = intCls;
          that.checkedConditionObj.terms = terms;

          that.homePagination.pageNo = 1;
          that.getList();
          that.getWarehouseFieldCountFn();
        })
      },
      setTableHeight(type) {
        this.$emit('setTableHeight', type);
        let tableDom = this.$refs.tableContent;
        if (tableDom) {
          if (type == 'default') {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 298px)';
            } else {
              tableDom.style.height = 'calc(100vh - 300px)';
            }
          } else if (type == 'init') {
            tableDom.style.height = 'calc(100vh - 210px)';
          } else {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 368px)';
            } else {
              tableDom.style.height = 'calc(100vh - 370px)';
            }
          }
        }
      },
      setSearchContentHeight(height) {
        let searchDom = this.$refs.searchContent;
        if (searchDom) {
          searchDom.style.height = height ? `${height}px` : 'auto';
        }
      },
      confirmDate() {
        this.checkedConditionObj.appStartDate = null;
        this.checkedConditionObj.appEndDate = null;
        this.checkedConditionObj.announcementStartDate = null;
        this.checkedConditionObj.announcementEndDate = null;
        this.checkedConditionObj.regStartDate = null;
        this.checkedConditionObj.regEndDate = null;
        this.checkedConditionObj.upStartDate = null;
        this.checkedConditionObj.upEndDate = null;
        this.checkedConditionObj.downStartDate = null;
        this.checkedConditionObj.downEndDate = null;
        this.checkedConditionObj.tradeStartDate = null;
        this.checkedConditionObj.tradeEndDate = null;
        if (this.dateRange) {
          if (this.dateType == '1') {
            this.checkedConditionObj.appStartDate = this.dateRange[0];
            this.checkedConditionObj.appEndDate = this.dateRange[1];
            let obj = {
              dictLabel: `创建时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '2') {
            this.checkedConditionObj.announcementStartDate = this.dateRange[0];
            this.checkedConditionObj.announcementEndDate = this.dateRange[1];
            let obj = {
              dictLabel: `分配时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '3') {
            this.checkedConditionObj.regStartDate = this.dateRange[0];
            this.checkedConditionObj.regEndDate = this.dateRange[1];
            let obj = {
              dictLabel: `设计时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '4') {
            this.checkedConditionObj.upStartDate = this.dateRange[0];
            this.checkedConditionObj.upEndDate = this.dateRange[1];
            let obj = {
              dictLabel: `审核时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          }
        } else {
          this.handleCloseCon('dateRange');
        }
        this.datePopoverVisible = false;
        this.$refs['datePopover'].doClose();
      },
      setSearchCondition(type, item, isNice, isQueryCount, notQu) {
        console.log("🚀 ~ setSearchCondition ~ type, item, isNice, isQueryCount, notQu:", type, item, isNice,
          isQueryCount, notQu)
        this.selectedHistoryCondition = '';
        this.selectedHistoryConditionName = "";
        this.selectedHistoryConditionSearch = "";
        if (!isNice && !CHECKED_CON_MAP.has(type)) { // 非45大类
          CHECKED_CON_MAP.set(type, item);

          // 下面做了区分需要拓展商标价格编辑和包含文字的时候
          if (typeof item !== 'string') {
            item.type = type;
            this.checkedConditionArr.push(item);
          } else {
            if (type == 'containVague') {

            } else if (type == 'bidPrice') {

            }
            this.checkedConditionArr.push({
              dictLabel: item,
              type: type
            });
          }
        } else if (!isNice && CHECKED_CON_MAP.has(type)) {
          let findEditItem = CHECKED_CON_MAP.get(type);

          if (typeof item !== 'string') {
            let curFindIdx = this.checkedConditionArr.findIndex(ele => ele.type == findEditItem.type && ele.dictValue ==
              findEditItem.dictValue);
            if (curFindIdx > -1) {
              this.checkedConditionArr.splice(curFindIdx, 1);
            }
            CHECKED_CON_MAP.set(type, item);
            if (findEditItem.dictValue == item.dictValue && (item && item.active)) { // 如果是上次已经放到筛选条件数组的直接反选

            } else {
              item.type = type;
              this.checkedConditionArr.push(item);
            }
          } else {
            let curFindIdx;
            if (typeof findEditItem == 'string') {
              curFindIdx = this.checkedConditionArr.findIndex(ele => ele.dictLabel == findEditItem);
            } else {
              curFindIdx = this.checkedConditionArr.findIndex(ele => ele.dictValue == findEditItem.dictValue);
            }
            if (curFindIdx > -1) {

              if ((type == 'bidPrice' || type == 'applicantNum' || type == 'applicantTransferNum' || type ==
                  'brandTransferCount' || type == 'zrbzTotal') && fromCertain) {
                if (typeof findEditItem !== 'string') {
                  this.$set(findEditItem, 'active', false);
                }
                this.$emit('deleteSearchCondition', type, item, 'noSearch');
              }
            }
            CHECKED_CON_MAP.set(type, item);
            this.checkedConditionArr.push({
              dictLabel: item,
              type: type
            });

          }
        } else { // 45大类
          if (item && item.active) {
            item.type = type;
            this.checkedConditionArr.push(item);

          } else {
            let curFindIdx = this.checkedConditionArr.findIndex(ele => ele.dictValue == item.dictValue);
            if (curFindIdx > -1) {
              this.checkedConditionArr.splice(curFindIdx, 1);
            }

          }
        }
        this.$nextTick(() => {
          if (notQu != 1) {
            if (isQueryCount != 1) {
              this.getWarehouseFieldCountFn();
            }
            this.getList()
          }
        })
      },
      deletedAllSearchCondition(clearHis) {
        this.chosenGroupIds = []
        this.checkedConditionArr = [];
        if (clearHis != 1) {
          this.selectedHistoryCondition = '';
          this.selectedHistoryConditionName = "";
          this.selectedHistoryConditionSearch = "";
          this.historyConditionOptions = this.dcHistoryConditionOptions;
        }

        this.vague = "";
        this.vagueA = "";
        this.vagueB = "";
        this.iptType = '1';
        this.checkedConditionObj.hasBrandName = null;
        this.checkedConditionObj.noHasBrandName = null;
        this.checkedConditionObj.applicantNames = null;

        this.checkedConditionObj.downReasons = []
        this.checkedConditionObj.intCls = [];
        this.checkedConditionObj.terms = [];
        this.checkedSmallType = [];
        this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0]
          .resetChecked();

        this.checkedConditionObj.isEffectPicture = null;
        this.checkedConditionObj.sameTmNameType = null;
        this.checkedConditionObj.regYear = null;
        this.checkedConditionObj.isBrandDefinition = null;
        this.checkedConditionObj.premiumProposal = null;
        this.checkedConditionObj.applicantType = null;
        this.popoverNumObj.brandApplicantMin = null;
        this.popoverNumObj.brandApplicantMax = null;
        this.checkedConditionObj.brandApplicantMin = null;
        this.checkedConditionObj.brandApplicantMax = null;
        this.popoverNumObj.brandRegMin = null;
        this.popoverNumObj.brandRegMax = null;
        this.checkedConditionObj.brandRegMin = null;
        this.checkedConditionObj.brandRegMax = null;
        this.popoverNumObj.brandTransferMin = null;
        this.popoverNumObj.brandTransferMax = null;
        this.checkedConditionObj.brandTransferMin = null;
        this.checkedConditionObj.brandTransferMax = null;
        this.popoverNumObj.brandIncreaseMin = null;
        this.popoverNumObj.brandIncreaseMax = null;
        this.checkedConditionObj.brandIncreaseMin = null;
        this.checkedConditionObj.brandIncreaseMax = null;
        this.dateType = '1';
        this.dateRange = null;
        this.checkedConditionObj.appStartDate = null;
        this.checkedConditionObj.appEndDate = null;
        this.checkedConditionObj.announcementStartDate = null;
        this.checkedConditionObj.announcementEndDate = null;
        this.checkedConditionObj.regStartDate = null;
        this.checkedConditionObj.regEndDate = null;
        this.checkedConditionObj.upStartDate = null;
        this.checkedConditionObj.upEndDate = null;
        this.checkedConditionObj.downStartDate = null;
        this.checkedConditionObj.downEndDate = null;
        this.checkedConditionObj.tradeStartDate = null;
        this.checkedConditionObj.tradeEndDate = null;
        this.diyRegNoIpt = null;
        this.checkedConditionObj.regNos = null;
        this.bdIptType = '1';
        this.diyBrandDefinitionIpt = null;
        this.diyNoBrandDefinitionIpt = null;
        this.checkedConditionObj.brandDefinition = null;
        this.checkedConditionObj.noHasBrandDefinition = null;
        this.diyScopeIpt = null;
        this.checkedConditionObj.scope = null;
        this.diyRemarkIpt = null;
        this.checkedConditionObj.remark = null;
        this.checkedConditionObj.isRemark = null
        this.checkedConditionObj.struct = [];
        this.brandStructOpts.forEach(item => {
          this.$set(item, 'active', false);
        })

        this.checkedConditionObj.upOrDown = null;
        // this.colData1.forEach(col => {
        //   this.$set(col, 'curSelect', null);
        // })
        this.$emit('setCurSelectNull')

        this.checkedConditionObj.brandChineseNumType = [];
        this.checkedConditionObj.brandEnglishNumType = [];
        this.checkedConditionObj.brandChineseNumMin = '';
        this.checkedConditionObj.brandChineseNumMax = '';
        this.bcNumMin = '';
        this.bcNumMax = '';
        this.checkedConditionObj.brandEnglishNumMin = '';
        this.checkedConditionObj.brandEnglishNumMax = '';
        this.beNumMin = '';
        this.beNumMax = '';

        this.curSelPriceVal = null;
        this.checkedConditionObj.sellMinPrice = null;
        this.checkedConditionObj.sellMaxPrice = null;
        this.minPrice = null;
        this.maxPrice = null;

        this.lnIptFilter = '';
        this.selLnArr = [];
        this.checkedConditionObj.relateLabelIds = null;

        this.checkedConditionObj.relateStoreId = [];
        this.checkedConditionObj.statusName = [];
        this.checkedConditionObj.sellStatus = [];

        this.checkedConditionObj.intCls = [];
        this.checkedConditionObj.terms = [];


        this.$nextTick(() => {
          if (clearHis != 1) {
            this.getList();
            this.getWarehouseFieldCountFn();
          }
        })
      },
      closeCheckCondition(type, curItem, isQueryCount) {
        this.$set(curItem, 'active', false);
        this.selectedHistoryCondition = '';
        this.selectedHistoryConditionName = "";
        this.selectedHistoryConditionSearch = "";
        if (curItem.dictValue) {
          this.checkedConditionArr.splice(this.checkedConditionArr.findIndex(ele => ele.type == curItem.type && ele
            .dictValue == curItem.dictValue), 1);
        } else {
          this.checkedConditionArr.splice(this.checkedConditionArr.findIndex(ele => ele.type == curItem.type), 1);
        }
        if (type == 'containVague') {
          this.vague = "";
          this.vagueA = "";
          this.vagueB = "";
          this.iptType = '1';
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
          this.checkedConditionObj.applicantNames = null;
        }
        if (type == 'isEffectPicture') {
          this.checkedConditionObj.isEffectPicture = null;
        }
        if (type == 'sameTmNameType') {
          this.checkedConditionObj.sameTmNameType = null;
        }
        if (type == 'regYear') {
          this.checkedConditionObj.regYear = null;
        }
        if (type == 'isBrandDefinition') {
          this.checkedConditionObj.isBrandDefinition = null;
        }
        //精品提案
        if (type == 'premiumProposal') {
          this.checkedConditionObj.premiumProposal = null;
        }
        // 说明
        if (type == 'describe') {
          this.checkedConditionObj.describe = null;
        }
        if (type == 'applicantType') {
          this.checkedConditionObj.applicantType = null;
        }
        if (type == 'brandApplicant') {
          this.popoverNumObj.brandApplicantMin = null;
          this.popoverNumObj.brandApplicantMax = null;
          this.checkedConditionObj.brandApplicantMin = null;
          this.checkedConditionObj.brandApplicantMax = null;
        }
        if (type == 'brandReg') {
          this.popoverNumObj.brandRegMin = null;
          this.popoverNumObj.brandRegMax = null;
          this.checkedConditionObj.brandRegMin = null;
          this.checkedConditionObj.brandRegMax = null;
        }
        if (type == 'brandTransfer') {
          this.popoverNumObj.brandTransferMin = null;
          this.popoverNumObj.brandTransferMax = null;
          this.checkedConditionObj.brandTransferMin = null;
          this.checkedConditionObj.brandTransferMax = null;
        }
        if (type == 'brandIncrease') {
          this.popoverNumObj.brandIncreaseMin = null;
          this.popoverNumObj.brandIncreaseMax = null;
          this.checkedConditionObj.brandIncreaseMin = null;
          this.checkedConditionObj.brandIncreaseMax = null;
        }
        if (type == 'dateRange') {
          this.dateType = '1';
          this.dateRange = null;
          this.checkedConditionObj.appStartDate = null;
          this.checkedConditionObj.appEndDate = null;
          this.checkedConditionObj.announcementStartDate = null;
          this.checkedConditionObj.announcementEndDate = null;
          this.checkedConditionObj.regStartDate = null;
          this.checkedConditionObj.regEndDate = null;
          this.checkedConditionObj.upStartDate = null;
          this.checkedConditionObj.upEndDate = null;
          this.checkedConditionObj.downStartDate = null;
          this.checkedConditionObj.downEndDate = null;
          this.checkedConditionObj.tradeStartDate = null;
          this.checkedConditionObj.tradeEndDate = null;
        }
        if (type == 'regNo') {
          this.diyRegNoIpt = null;
          this.checkedConditionObj.regNos = null;
        }
        if (type == 'brandDefinition') {
          this.diyBrandDefinitionIpt = null;
          this.diyNoBrandDefinitionIpt = null;
          this.checkedConditionObj.brandDefinition = null;
          this.checkedConditionObj.noHasBrandDefinition = null;
        }
        if (type == 'scope') {
          this.diyScopeIpt = null;
          this.checkedConditionObj.scope = null;
        }
        if (type == 'remark') {
          this.diyRemarkIpt = null;
          this.checkedConditionObj.remark = null;
        }

        if (type == 'structName') {
          this.checkedConditionObj.struct = [];
          this.brandStructOpts.forEach(item => {
            this.$set(item, 'active', false);
          })

          // this.checkedConditionObj.struct = null;
          // this.colData1.forEach(col=>{
          //   if(col.prop == type){
          //     this.$set(col,'curSelect',null);
          //   }
          // })
        }
        if (type == 'saleStatusName') {
          this.checkedConditionObj.upOrDown = null;
          // this.colData1.forEach(col => {
          //   if (col.prop == type) {
          //     this.$set(col, 'curSelect', null);
          //   }
          // })
          this.$emit('setCurSelectNull')
        }
        if (type == 'attrName') {
          this.checkedConditionObj.relateAttrId = [];
          this.attrNameOpts.forEach(item => {
            this.$set(item, 'active', false);
          })

          // this.checkedConditionObj.relateAttrId = null;
          // this.colData1.forEach(col=>{
          //   if(col.prop == type){
          //     this.$set(col,'curSelect',null);
          //   }
          // })
        }

        if (type == 'statusName') {
          this.checkedConditionObj.statusName = [];
          // this.checkedConditionObj.statusName = null;
          // this.colData1.forEach(col=>{
          //   if(col.prop == type){
          //     this.$set(col,'curSelect',null);
          //   }
          // })
        }
        if (type == 'brandChineseNum') {
          if (this.checkedConditionObj.brandChineseNumType && this.checkedConditionObj.brandChineseNumType.length > 0) {
            this.checkedConditionObj.brandChineseNumType.splice(this.checkedConditionObj.brandChineseNumType.indexOf(
              curItem.dictValue), 1);
          } else {
            this.checkedConditionObj.brandChineseNumMin = '';
            this.checkedConditionObj.brandChineseNumMax = '';
            this.bcNumMin = '';
            this.bcNumMax = '';

          }
        }
        if (type == 'brandEngNum') {
          if (this.checkedConditionObj.brandEnglishNumType && this.checkedConditionObj.brandEnglishNumType.length > 0) {
            this.checkedConditionObj.brandEnglishNumType.splice(this.checkedConditionObj.brandEnglishNumType.indexOf(
              curItem.dictValue), 1);
          } else {
            this.checkedConditionObj.brandEnglishNumMin = '';
            this.checkedConditionObj.brandEnglishNumMax = '';
            this.beNumMin = '';
            this.beNumMax = '';
          }
        }
        if (type == 'sellPrice') {
          this.curSelPriceVal = null;
          this.checkedConditionObj.sellMinPrice = null;
          this.checkedConditionObj.sellMaxPrice = null;
          this.minPrice = null;
          this.maxPrice = null;
        }

        if (type == 'labelNames') {
          this.selLnArr = this.selLnArr.filter(item => item != curItem.dictValue);
          this.checkedConditionObj.relateLabelIds = this.selLnArr.join(',');
        }
        if (type == '45types') {
          let intCls = [],
            terms = [];
          let index = 0
          this.checkedSmallType = this.checkedSmallType.filter(item => item != curItem.dictValue)
          if (curItem.dictLabel.indexOf('类') == -1) {
            index = this.chosenGroupIds.indexOf(curItem.dictLabel.substring(0, 2))
          } else {
            index = this.chosenGroupIds.indexOf(curItem.dictValue)
          }
          if (index >= 0) {
            this.chosenGroupIds.splice(index, 1)
          }
          this.checkedSmallType.forEach(item => {
            if (item.length > 3) {
              let obj = {
                dictLabel: item,
                dictValue: item,
                active: true
              }
              terms.push(item);
            } else {
              let onj2 = {
                dictLabel: this.cgList.filter(cg => cg.dictValue == Number(item))[0].dictLabel,
                dictValue: Number(item),
                active: true
              };
              intCls.push(Number(item));
            }
          })
          this.checkedConditionObj.intCls = intCls;
          this.checkedConditionObj.terms = terms;
          this.getBaseLabelListFn();
        }
        if (type == 'downReason') {
          this.checkedConditionObj.downReasons = []
          this.reasonDelistOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }
        if (type == 'isRemark') {
          this.checkedConditionObj.isRemark = null
          this.remarkOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }


        this.$nextTick(() => {
          this.homePagination.pageNo = 1;
          if (isQueryCount != 1) {
            this.getWarehouseFieldCountFn();
          }
          this.getList()
        })
      },
      confirmDiyMulPop(column) {
        console.log("🚀 ~ confirmDiyMulPop ~ column:", column)
        if (column.prop == 'statusName') {
          let arr1 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'statusName');
          }
          this.statusNameOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              // this.setSearchCondition('statusName', item, false, 1);
            }
          })

          this.checkedConditionObj.statusName = arr1;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `法律状态: ${arr1.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('statusName', obj, false, 1);
          } else {
            this.handleCloseCon('statusName', 1);
          }

        } else if (column.prop == 'sellStatus') {
          let arr1 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'sellStatus');
          }
          this.sellStatusOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              // this.setSearchCondition('sellStatus', item, false, 1);
            }
          })

          this.checkedConditionObj.sellStatus = arr1;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `销售状态: ${arr1.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('sellStatus', obj, false, 1);
          } else {
            this.handleCloseCon('sellStatus', 1);
          }

        } else if (column.prop == 'storeName') {
          let arr1 = [];
          let arr2 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'storeName');
          }
          this.storeNameOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
              // this.setSearchCondition('storeName', item, false, 1);
            }
          })
          this.checkedConditionObj.relateStoreId = arr1;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `所属仓库: ${arr2.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('storeName', obj, false, 1);
          } else {
            this.handleCloseCon('storeName', 1);
          }
        } else if (column.prop == 'structName') {
          let arr1 = [];
          let arr2 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'structName');
          }
          this.brandStructOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.struct = arr1;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `商标形式: ${arr2.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('structName', obj, false, 1);
          } else {
            this.handleCloseCon('structName', 1);
          }

          // this.checkedConditionObj.struct = evt;
          // if(evt == null){
          //   this.handleCloseCon('structName');
          // } else {
          //   let str = this.brandStructOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          //   let obj = {dictLabel: `商标形式: ${str}`, dictValue: column.curSelect}
          //   console.log(obj);
          //   this.setSearchCondition('structName', obj);
          // }
        } else if (column.prop == 'attrName') {
          let arr1 = [];
          let arr2 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'attrName');
          }
          this.attrNameOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.relateAttrId = arr1;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `商标属性: ${arr2.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('attrName', obj, false, 1);
          } else {
            this.handleCloseCon('attrName', 1);
          }

          // this.checkedConditionObj.relateAttrId = evt;
          // if(evt == null){
          //   this.handleCloseCon('attrName');
          // } else {
          //   let str = this.attrNameOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          //   let obj = {dictLabel: `商标属性: ${str}`, dictValue: column.curSelect}
          //   this.setSearchCondition('attrName', obj);
          // }
        } else if (column.prop == "downReason") {
          let arr1 = [];
          let arr2 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'downReason');
          }
          this.reasonDelistOpts.forEach(item => {
            if (item.active && item.active == true) {
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.downReasons = arr2;
          if (arr1 && arr1.length > 0) {
            let obj = {
              dictLabel: `下架原因: ${arr2.join('、')}`,
              dictValue: arr1.join('、')
            }
            this.setSearchCondition('downReason', obj, false, 1);
          } else {
            this.handleCloseCon('downReason', 1);
          }
        }
      },
      handleCloseCon(lType, isCou) {
        if (this.checkedConditionArr && this.checkedConditionArr.length > 0) {
          let curItem = null;
          for (var i = 0; i < this.checkedConditionArr.length; i++) {
            if (this.checkedConditionArr[i].type == lType) {
              curItem = this.checkedConditionArr[i]
              break;
            }
          }
          if (curItem) {
            this.closeCheckCondition(lType, curItem, isCou);
          } else if (lType == 'statusName' || lType == 'sellStatus' || lType == 'storeName' || lType == 'downReason' ||
            lType == 'structName' || lType == 'attrName') {
            this.$nextTick(() => {
              this.homePagination.pageNo = 1;
              if (isCou != 1) {
                this.getWarehouseFieldCountFn();
              }
              this.getList()
            })
          }
        }
      },
      changeCondition(type) {
        // 如果type为isEffectPicture
        if (type == 'isEffectPicture') {
          // 获取isEffectPictureOpts中dictValue等于checkedConditionObj.isEffectPicture的dictLabel
          let str = this.isEffectPictureOpts.filter(ele => ele.dictValue == this.checkedConditionObj.isEffectPicture)[0]
            .dictLabel;
          // 如果checkedConditionObj.isEffectPicture不为null
          if (this.checkedConditionObj.isEffectPicture !== null) {
            // 创建一个对象，包含dictLabel和dictValue
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.isEffectPicture
            };
            // 调用setSearchCondition方法，传入type和obj
            this.setSearchCondition(type, obj);
          } else {
            // 否则调用handleCloseCon方法，传入isEffectPicture
            this.handleCloseCon('isEffectPicture');
          }
          // 如果type为sameTmNameType
        } else if (type == 'sameTmNameType') {
          // 获取sameTmNameTypeOpts中dictValue等于checkedConditionObj.sameTmNameType的dictLabel
          let str = this.sameTmNameTypeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.sameTmNameType)[0]
            .dictLabel;
          // 如果checkedConditionObj.sameTmNameType不为null
          if (this.checkedConditionObj.sameTmNameType !== null) {
            // 创建一个对象，包含dictLabel和dictValue
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.sameTmNameType
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('sameTmNameType');
            // 否则调用handleCloseCon方法，传入sameTmNameType
          }
        } else if (type == 'regYear') {
          // 如果type为regYear
          let str = this.regYearOpts.filter(ele => ele.dictValue == this.checkedConditionObj.regYear)[0].dictLabel;
          // 获取regYearOpts中dictValue等于checkedConditionObj.regYear的dictLabel
          if (this.checkedConditionObj.regYear !== null) {
            // 如果checkedConditionObj.regYear不为null
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.regYear
            };
            // 创建一个对象，包含dictLabel和dictValue
            this.setSearchCondition(type, obj);
            // 调用setSearchCondition方法，传入type和obj
          } else {
            this.handleCloseCon('regYear');
            // 否则调用handleCloseCon方法，传入regYear
          }
        } else if (type == 'isBrandDefinition') {
          // 如果type为isBrandDefinition
          let str = this.isBrandDefinitionOpts.filter(ele => ele.dictValue == this.checkedConditionObj
            .isBrandDefinition)[0].dictLabel;
          // 获取isBrandDefinitionOpts中dictValue等于checkedConditionObj.isBrandDefinition的dictLabel
          if (this.checkedConditionObj.isBrandDefinition !== null) {
            // 如果checkedConditionObj.isBrandDefinition不为null
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.isBrandDefinition
            };
            // 创建一个对象，包含dictLabel和dictValue
            this.setSearchCondition(type, obj);
            // 调用setSearchCondition方法，传入type和obj
          } else {
            this.handleCloseCon('isBrandDefinition');
            // 否则调用handleCloseCon方法，传入isBrandDefinition
          }
        } else if (type == 'premiumProposal') {
          let str = this.premiumProposalOpts.filter(ele => ele.dictValue == this.checkedConditionObj
            .premiumProposal)[0].dictLabel;
          if (this.checkedConditionObj.premiumProposal !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.premiumProposal
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('premiumProposal');
          }
        } else if (type == 'applicantType') {
          // 如果type为applicantType
          let str = this.applicantTypeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.applicantType)[0]
            .dictLabel;
          // 获取applicantTypeOpts中dictValue等于checkedConditionObj.applicantType的dictLabel
          if (this.checkedConditionObj.applicantType !== null) {
            // 如果checkedConditionObj.applicantType不为null
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.applicantType
            };
            // 创建一个对象，包含dictLabel和dictValue
            this.setSearchCondition(type, obj);
            // 调用setSearchCondition方法，传入type和obj
          } else {
            this.handleCloseCon('applicantType');
            // 否则调用handleCloseCon方法，传入applicantType
          }
        } else if (type == 'isRemark') {
          // 获取remarkOpts中dictValue等于checkedConditionObj.isRemark的dictLabel
          if (this.checkedConditionObj.isRemark !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.isRemark
            };
            this.setSearchCondition(type, obj);
            // 创建一个对象，包含dictLabel和dictValue
          } else {
            // 调用setSearchCondition方法，传入type和obj
            this.handleCloseCon('isRemark');
            // 否则调用handleCloseCon方法，传入isRemark
          }
        } else if (type == 'describe') {
          let str = this.describe.filter(ele => ele.dictValue == this.checkedConditionObj
            .isBrandDefinition)[0].dictLabel;
          if (this.checkedConditionObj.describe !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.isBrandDefinition
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('describe');
          }
        } else if (type == 'premiumProposal') {
          let str = this.describe.filter(ele => ele.dictValue == this.checkedConditionObj
            .premiumProposal)[0].dictLabel;
          if (this.checkedConditionObj.describe !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.premiumProposal
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('describe');
          }
        } else if (type == 'department') {
          this.confirmDepart();
        }
      },
      confirmDepart() {
        const checkedNodes = this.$refs.departTree.getCheckedNodes();
        let arr = checkedNodes.map(node => node.idStr);
        this.checkedConditionObj.belongDepartmentIds = arr;
        this.departPopoverVisible = false;
        this.$refs['departPopover'].doClose();
      },
      handleSelIpt() {
        // 如果vague、vagueA、vagueB中有任意一个不为空
        if (this.vague || this.vagueA || this.vagueB) {
          // 将vague中的中文逗号替换为英文逗号
          this.vague = this.vague.replace(/，/g, ',');
          // 根据iptType的值，设置checkedConditionObj的属性
          if (this.iptType == 1) {
            this.checkedConditionObj.hasBrandName = this.vague;
            this.checkedConditionObj.noHasBrandName = null;
            this.checkedConditionObj.applicantNames = null;
          } else if (this.iptType == 2) {
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = this.vague;
            this.checkedConditionObj.applicantNames = null;
          } else if (this.iptType == 3) {
            this.checkedConditionObj.hasBrandName = this.vagueA;
            this.checkedConditionObj.noHasBrandName = this.vagueB;
            this.checkedConditionObj.applicantNames = null;
          } else if (this.iptType == 4) {
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = null;
            this.checkedConditionObj.applicantNames = this.vague;
          }
          // 根据iptType的值，生成str
          let str = ''
          if (this.iptType == 3) {
            str = '商标名称包含: ' + this.vagueA + ' 且 不包含: ' + this.vagueB;
          } else {
            // 将vague按逗号分割成数组
            let vagueArr = this.vague.split(',');
            // 如果数组长度大于2，则取前两个元素，后面用...表示，并在后面加上共数组长度件
            let vagueStr = vagueArr.length > 2 ? vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr.length + '件' :
              vagueArr.join(',');
            // 从iptTypeOptions中找到dictValue等于iptType的元素，并取其dictLabel
            str = this.iptTypeOptions.filter(ele => ele.dictValue == this.iptType)[0].dictLabel + ': ' + vagueStr;
          }
          // 将str和iptType、vague组成一个对象
          let obj = {
            dictLabel: str,
            dictValue: this.iptType + ';' + this.vague
          };
          // 调用setSearchCondition方法，将obj作为参数传入
          this.setSearchCondition('containVague', obj);
        } else {
          // 如果vague、vagueA、vagueB都为空，则将checkedConditionObj的属性都设置为null
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
          this.checkedConditionObj.applicantNames = null;

          // 调用handleCloseCon方法，将'containVague'作为参数传入
          this.handleCloseCon('containVague');
        }
      },
      getWarehouseFieldCountFn() {
        var that = this;
        let params = {
          ...this.checkedConditionObj, // 合并筛选条件
          departmentId: that.roleDepartmentId || that.$store.state.userInfo.roleDepartmentId, // 部门ID
          pageNo: 1, // 固定第一页
          pageSize: 999, // 大页容量获取全部数据
          userIdStr: that.warehouseLoginInfoOffice.userId // 用户ID
        }
        console.log("🚀 ~ getWarehouseFieldCountFn ~ params:", params)
      },
      getList() {
        var that = this;
        that.homeLoading = true; // 设置加载状态

        this.tableData1 = [] // 清空表格数据
        let params = {
          ...that.checkedConditionObj, // 合并筛选条件
          fieldSort: that.fieldSort, // 排序字段
          sort: that.sort, // 排序方式
          departmentId: that.roleDepartmentId || this.$store.state.userInfo.roleDepartmentId, // 部门ID
          pageNo: 1, // 当前页码
          pageSize: 10, // 每页条数
          userIdStr: that.warehouseLoginInfoOffice.userId // 用户ID
        }
        console.log("🚀 ~ getList ~ params:", params)
      },
      // 显示日期提示框
      showDatePopoverVisible() {
        this.datePopoverVisible = true;
      },
      // 隐藏日期提示框
      hideDatePopoverVisible() {
        this.datePopoverVisible = false;
      },
      // 历史筛选条件
      showSaveConditionDia() {
        if (this.checkedConditionArr.length == 0) {
          this.$message.warning('请先添加要保存的筛选条件');
          return
        }
        this.showSaveConditionDiaVisible = true;
      },
      closeSaveDia() {
        this.showSaveConditionDiaVisible = false;
        this.conditionName = '';
      },
      handleSubmitSaveDia() {
        if (!this.conditionName) {
          this.$message.warning('请输入自定义筛选名称');
          return
        }
        this.homeLoading = true;
        saveCondition({
          type: 1,
          conditionName: this.conditionName,
          content: JSON.stringify(this.checkedConditionArr)
        }).then(res => {
          this.homeLoading = false;
          if (res.code == 0) {
            this.$message.success('保存成功');
            this.showSaveConditionDiaVisible = false;
            this.conditionName = '';
            this.getConditionListFn();
          }
        })
      },
      toggleOpen() {
        this.isOpen = !this.isOpen;
        if (this.$refs.checkedGroup) {
          let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
          if (this.isOpen) {
            this.$refs.ellMore.style.display = 'none';

            if (checkedGroupH > 36) {
              this.setTableHeight();
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(220);
                // this.setSearchContentHeight(180);
              } else {
                this.setSearchContentHeight(220);
              }
            } else {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(150);
                // this.setSearchContentHeight(115);
              } else {
                this.setSearchContentHeight(150);
              }
            }
          } else {
            if (checkedGroupH > 36) {
              if (!this.isOpen) {
                this.$refs.ellMore.style.display = 'block';
              } else {
                this.$refs.ellMore.style.display = 'none';
              }
            }
            this.setTableHeight('init');
            this.setSearchContentHeight(60);
            // if(this.screenWidth >= 1575){
            //   this.setSearchContentHeight(115);
            // } else {
            //   this.setSearchContentHeight(150);
            // }
          }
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
        // this.getBaseLabelList()
        this.visible = false
        let checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'niceType');
        this.checkedConditionArr = [...checkedConditionArr]
      },
      niceCheck() {
        if (this.checkedSmallType.length > 0) {
          let obj = {
            dictLabel: '商标类别: ' + this.checkedSmallType.join(','),
            type: 'niceCheck'
          }
          this.setSearchCondition('niceType', obj);
        } else {
          let checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'niceType');
          this.checkedConditionArr = [...checkedConditionArr]
        }
        // this.getBaseLabelList()
        this.visible = false
      },
      showDepartPopoverVisible() {
        this.departPopoverVisible = true;
      },
      hideDepartPopoverVisible() {
        this.departPopoverVisible = false;
      },
      getDepartmentList() {
        this.departmentList = [];
        this.checkedConditionObj.belongDepartmentIds = [];
        getDepartmentTreeByUserId({}).then(res => {
          this.departmentList = res.data || [];
          const keys = this.getAllNodeKeys(this.departmentList);
          if (this.$refs.departTree) {
            this.$refs.departTree.setCheckedKeys(keys);
          }
          this.checkedConditionObj.belongDepartmentIds = keys;
          // this.departmentList.forEach(item=>{
          //   this.checkedConditionObj.belongDepartmentIds.push(item.idStr);
          // })
        })
      },
      getAllNodeKeys(nodes) {
        let keys = [];
        nodes && nodes.length > 0 && nodes.forEach(node => {
          keys.push(node.idStr);
          if (node.children) {
            keys = keys.concat(this.getAllNodeKeys(node.children));
          }
        });
        return keys;
      },
      resetDepart() {
        if (this.$refs.departTree) {
          this.$refs.departTree.setCheckedKeys([]);
        }
      },
      handleDepartChange(data, checked, indeterminate) {
        // console.log(data, checked, indeterminate);
      },
      updateDesign() {
        this.proposalDesignDialogShow = true
      },
      passDesign(row) {
        this.batchReviewDialogShow = true
        this.batchReviewDialogArr = [row]
      },
      batchAllocation() {
        this.idStrList = []
        this.brandList.forEach(element => {
          if (element.checked) {
            this.idStrList.push(element.name)
          }
        })
        if (this.idStrList.length == 0) {
          this.$message.warning('请选择要分配的数据')
          return
        }
        this.batchReviewDialogShow = true
        this.batchReviewDialogArr = this.idStrList
      },
    }
  };
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #designImgs {

    #serchContent {
      background: #fff;
      font-family: MicrosoftYaHei !important;
      width: calc(100% - 20px);
      box-sizing: border-box;
      padding: 0 20px;

      .defaultBtn {
        color: #333;
        border-color: #CCCCCC;
        background-color: #ffffff;
        width: auto !important;
        padding: 10px !important;
        min-width: 80px;
        height: 32px;

        &:hover {
          color: #FF7200;
          border-color: #FF7200;
          background-color: #ffffff;
        }
      }

      .plainBtn {
        color: #FF7200;
        border-color: #FF7200;
        background-color: #FFFFFF;
        width: auto !important;
        padding: 10px !important;
        min-width: 80px;
        height: 32px;

        &:hover {
          color: #FF7200;
          border-color: #FF7200;
          background-color: #FFF1E6;
        }
      }

      .normalBtn {
        color: #FF7200;
        border-color: #FF7200;
        background-color: #FFF1E6;
        width: auto !important;
        padding: 10px !important;
        min-width: 80px;
        height: 32px;

        &:hover {
          color: #FFFFFF;
          border-color: #FF7200;
          background-color: #FF7200;
        }
      }

      .dropdownBtn {
        margin: 0 10px;

        .dorpBtn {
          .el-icon--right {
            margin-left: 2px;
          }

          ::v-deep .el-icon-arrow-down {
            &::before {
              content: '';
            }

            transform: rotate(0deg);
            background-image: url('@/assets/images/trademarkWarehouse/icon-huang-zhengsanjiao.png');
            /* 替换为自定义图标的路径 */
            background-size: 10px;
            background-repeat: no-repeat;
            background-position: center;
          }

          &:hover {
            color: #FF7200;
            border-color: #FF7200;
            background-color: #FFF1E6;

            .el-icon-arrow-down {
              transform: rotate(180deg);
            }
          }
        }
      }

      .mainBtn {
        color: #FFFFFF;
        border-color: #FF7200;
        background-color: #FF7200;
        width: auto !important;
        padding: 10px !important;
        min-width: 80px;
        height: 32px;

        &:hover {
          color: #FFFFFF;
          border-color: #FF7200;
          background-color: #FF7200;
          opacity: 0.8;
        }
      }

      .flex {
        display: flex;
      }

      .searchCondition {
        padding: 1px 40px;
        background: #fff;
        box-sizing: border-box;
        overflow: hidden;
      }

      .condition-wrapper {
        background: #fafafa;
        width: 100%;
        padding: 8px 10px;
        box-sizing: border-box;
        margin: 10px 0 14px;

        .openedInfo {
          max-height: 108px;
          overflow: auto;
        }

        .closedInfo {
          max-height: 36px;
          overflow: hidden;
        }

        .conditionTitle {
          width: 70px;
          margin-right: 5px;
          line-height: 32px;
          font-size: 13px;
        }

        .condition-info {
          flex: 1;
          width: calc(100% - 330px);
          font-size: 13px;
          display: flex;
          position: relative;

          // max-height: 108px;
          // overflow: auto;
          &::-webkit-scrollbar {
            width: 5px;
            height: 5px;
          }

          &::-webkit-scrollbar-thumb {
            background-color: #ff7200;
            border-radius: 5px;
          }

          &::-webkit-scrollbar-track {
            background-color: #fefefe;
          }

          .conditionList {
            width: calc(100% - 85px);
            display: flex;
            flex-wrap: wrap;

            .checked-group {
              display: flex;
              flex-direction: row;
              flex-wrap: wrap;

              // max-width: 860px;
              // padding-left: 60px;
              // transform: translateY(-20px);
              .checked-group-box {
                font-size: $font-size-small;
                color: #ff7200;
                border: 1px solid #FFD0A9;
                padding: 6px 18px 6px 8px;
                margin-right: 8px;
                margin-bottom: 4px;
                margin-top: 4px;
                max-width: 245px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                position: relative;

                img {
                  width: 8px;
                  height: 8px;
                }
              }

              .checked-group-del {
                font-size: 12px;
                font-family: MicrosoftYaHei;
                font-weight: 400;
                color: #FF7200;
                cursor: pointer;
                line-height: 36px;
                margin-left: 10px;
              }
            }
          }

          .ellMore {
            display: none;
            position: absolute;
            right: 0;
            top: 0;
            line-height: 36px;
            color: #ff7200;
            z-index: 9;
            background: #fafafa;
            padding-left: 10px;

            .checked-group-del {
              font-size: 12px;
              font-family: MicrosoftYaHei;
              font-weight: 400;
              color: #FF7200;
              cursor: pointer;
              line-height: 36px;
              margin-left: 10px;
            }
          }
        }

        .condition-history {
          width: 158px;
          display: flex;
          margin-left: 10px;

          .saveConditionBtn {
            display: flex;
            align-items: center;
            font-size: 13px;
            font-family: MicrosoftYaHei;
            color: #222222;
            height: 32px;
            margin-right: 10px;
            cursor: pointer;

            span {
              text-decoration: underline;
            }

            img {
              width: 14px;
              height: 14px;
              margin-right: 5px;
            }
          }

          .hisSel {
            width: 150px;

            &::v-deep .el-select__caret {
              &::before {
                content: '';
              }

              background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png');
              /* 替换为自定义图标的路径 */
              background-size: 10px;
              background-repeat: no-repeat;
              background-position: center;
            }
          }

          .filter-box {
            line-height: 36px;
            display: flex;
            align-items: center;
            font-family: MicrosoftYaHei;
            font-size: 13px;
            color: #666666;
            cursor: pointer;

            .filter-name {
              max-width: 63px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }

        .slide {
          position: absolute;
          right: -35px;
          display: inline-block;
          width: 25px;
          height: 25px;
          line-height: 25px;
          text-align: center;
          background: #FAFAFA;
          border-radius: 0px 4px 4px 0px;
        }

        .conditionContent {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          margin-top: 10px;

          .mainCondition {
            display: flex;
            align-items: center;
            // max-width: calc(100% - 400px);
            flex-wrap: wrap;

            .iptType {
              width: 120px;

              &::v-deep .el-select__caret {
                &::before {
                  content: '';
                }

                background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png');
                /* 替换为自定义图标的路径 */
                background-size: 10px;
                background-repeat: no-repeat;
                background-position: center;
              }
            }

            .vagueIpt {
              width: 471px;
              margin-right: 6px;
              margin-bottom: 6px;
            }

            .mixIpt {
              height: 30px;
              line-height: 30px;
              border: 1px solid #DDDDDD;

              &::v-deep .el-input-group__prepend {
                background-color: #fff;
                border: none !important;
                // border-right: none !important;
                // &::v-deep .el-input__inner{
                //   border-right: none !important;
                // }
              }

              &::v-deep .el-input-group__prepend div.el-select .el-input__inner,
              &::v-deep .el-input-group__prepend div.el-select:hover .el-input__inner {
                border: none !important;
                font-size: 12px !important;
                height: 30px !important;
                line-height: 30px !important;
              }

              &::v-deep .el-input-group__append {
                background-color: #fff;
                border: none !important;
                // border-left: none !important;
                // &::v-deep .el-input__inner{
                //   border-left: none !important;
                // }
              }

              &::v-deep .el-input__inner {
                border: none !important;
                // border-left: none !important;
                // border-right: none !important;
                font-size: 12px;
                padding-right: 0;
                height: 30px !important;
                line-height: 30px !important;
              }

              &::v-deep .el-input-group__append,
              &::v-deep .el-input-group__prepend {
                border-radius: 2px !important;
                border: 1px solid #DDDDDD;
              }

              &:hover {
                border: 1px solid #ff7200 !important;
                // &::v-deep .el-input-group__append{
                //   border: 1px solid #ff7200 !important;
                //   border-left: none !important;
                // }
                // &::v-deep .el-input-group__prepend{
                //   border: 1px solid #ff7200 !important;
                //   border-right: none !important;
                // }
                // &::v-deep .el-input__inner{
                //   border: 1px solid #ff7200 !important;
                //   border-right: none !important;
                //   border-left: none !important;
                // }
              }

              .searchBtn {
                width: 14px;
                height: 14px;
                cursor: pointer;
              }
            }

            .prependSelect {
              display: flex;
              margin-right: 6px;
              border: 1px solid #DDDDDD;
              border-radius: 2px;
              height: 28px;
              line-height: 28px;
              background: #fff;
              margin-bottom: 6px;

              &:hover {
                border: 1px solid #ff7200;
              }

              .label {
                font-size: 12px;
                font-family: MicrosoftYaHei;
                font-weight: 400;
                color: #999999;
                padding: 0 0 0 8px;
                line-height: 28px;
              }

              .selectWra {
                width: 90px;
                border: none !important;

                &::v-deep .el-input__inner {
                  border: none !important;
                  height: 28px;
                  line-height: 28px;
                  font-size: 12px !important;
                  padding-left: 10px;
                }

                &::v-deep .el-select__caret {
                  &::before {
                    content: '';
                  }

                  background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png');
                  /* 替换为自定义图标的路径 */
                  background-size: 10px;
                  background-repeat: no-repeat;
                  background-position: center;
                }
              }
            }

            .popoverText {
              margin-right: 6px;
              margin-bottom: 6px;
              font-size: 12px;
              height: 28px;
              line-height: 28px;
              border: 1px solid #e6e6e6;
              border-radius: 2px;
              display: inline-block;
              padding: 0 15px;
              background: #fff;
              cursor: pointer;

              &:hover {
                border: 1px solid #FF7200;
              }
            }

            .actPopText {
              color: #FF7200;
              // border: 1px solid #FF7200;
            }
          }

          .associatSearch {
            border: 1px solid #DDDDDD;
            border-right: none;
            display: flex;
            background-color: #fff;
            font-weight: 400;
            font-size: 12px;
            color: #333333;
            line-height: 30px;
            height: 30px;
            margin-bottom: 10px;
            box-sizing: border-box;
            padding: 0 0 0 8px;
            position: relative;

            .seacBox {
              width: 265px;

              ::v-deep .el-input__inner {
                display: inline-block;
                width: 265px;
                height: 26px;
                font-size: 12px;
                border: none !important;
                padding-left: 0;
              }
            }

            .seacBox:nth-of-type(2) {
              width: 386px;

              ::v-deep .el-input__inner {
                width: 376px;
              }
            }

            .seacBoxOnly {
              width: 790px;

              ::v-deep .el-input__inner {
                width: 790px;
              }
            }

            .associatSearchIcon {
              display: inline-block;
              width: 40px;
              height: 30px;
              position: absolute;
              right: -30px;
              top: -1px;
              padding-top: 4px;
              box-sizing: border-box;
              background: #FF9900;
              border-radius: 0px 2px 2px 0px;
              text-align: center;
              cursor: pointer;

              img {
                display: inline-block;
                width: 18px;
                height: 18px;
              }
            }

            .graphicRetrieval {
              display: inline-block;
              width: 100px;
              height: 30px;
              line-height: 30px;
              background: #FF9900;
              border-radius: 2px;
              position: absolute;
              right: -140px;
              top: -1px;
              font-weight: 400;
              font-size: 13px;
              color: #FFFFFF;
              padding-left: 14px;
              box-sizing: border-box;
              cursor: pointer;

              .searchBtn {
                display: inline-block;
                width: 16px;
                height: 16px;
                vertical-align: sub;
              }
            }

            .graphicRetrieval:hover,
            .associatSearchIcon:hover {
              background: #FF7200;
            }
          }
        }

        .iptType {
          width: 142px;

          &::v-deep .el-input__inner {
            font-size: 12px !important;
            height: 24px !important;
            line-height: 24px !important;
            border: none !important;
            padding-left: 0;
            position: relative;
            top: -2px;
          }
        }
      }
    }

    .dialogWrapper {
      color: #222;

      ::v-deep .el-dialog__title {
        font-weight: bold;
        font-size: $font-size-medium-x;
      }

      ::v-deep .el-dialog__header {
        box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
        border-radius: 2px 2px 0px 0px;
        font-size: 16px;
        font-weight: bold;
        color: #222222;
        line-height: 20px;
        padding: 12px 20px 12px;
      }

      ::v-deep .el-dialog__body {
        padding-top: 15px;
      }

      .lineItem {
        // display: flex;
        // align-items: center;
        font-size: 12px;

        .label {
          // width: 70px;
          line-height: 32px;
        }

        .con {
          .ipt {
            width: 300px;
          }
        }
      }

      .footer {
        text-align: right;
        margin-top: 50px;

        .btn {
          width: 80px;
        }
      }
    }

    .filter-search-box {
      width: 288px;
      padding: 24px 0 24px 20px;

      .filter-search-content {
        width: 100%;
        margin-top: 16px;
        width: 100%;
        max-height: 268px;
        overflow-y: auto;

        .filter-item {
          width: 262px;
          padding-left: 10px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          line-height: 32px;
          cursor: pointer;

          &:hover {
            background: #F6F6F6;
            border-radius: 4px;
          }

          .filter-li {
            display: flex;
            justify-content: space-between;
            align-items: center;

            img {
              display: none;
              width: 20px;
              height: 20px;
              margin-right: 10px;
            }

            .conditionName {
              display: inline-block;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }

          .filter-li:hover {
            img {
              display: inline-block;
            }
          }
        }
      }

      &::v-deep .el-input {
        width: 272px !important;
      }

      &::v-deep .el-input__inner {
        height: 32px !important;
        line-height: 32px !important;
      }

      &::v-deep .el-input__icon {
        line-height: 32px !important;
      }
    }

    .no-data-img img {
      position: fixed;
      left: calc(50% - 100px);
      width: 200px !important;
      height: 150px;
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
  }

  .bottom-section {
    box-sizing: border-box;
    padding: 13px;
    background-color: #f5f5f5;

    .right-btn {
      text-align: right;

      button {
        background-color: #ff7200;
        font-size: 13px;
        color: #fff;
        width: 100px;
        height: 32px;
        padding: 8px;

        .addA {
          display: inline-block;
          width: 12px;
          height: 12px;
          background: url(@/assets/images/common/addA.png);
          background-size: 100% 100%;
          vertical-align: top;
        }
      }
    }
  }

  .pendingApproval {
    box-sizing: border-box;
    padding: 20px;

    .designImgBox {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
      grid-gap: 20px;

      .designItem {
        position: relative;

        img {
          display: inline-block;
          width: 100px;
          height: 100px;
        }

        .item-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          position: absolute;
          top: 0;

          .designer-label {
            color: #666;
            font-size: 12px;
          }
        }

        .item-content {
          img {
            width: 100%;
            height: 100px;
            object-fit: contain;
          }

          .content-info {
            margin-top: 8px;

            .info-row {
              font-size: 14px;
              line-height: 20px;

              &.bottom {
                display: flex;
                justify-content: space-between;
                color: #666;
                font-size: 12px;
                margin-top: 4px;
              }

              .btn {
                cursor: pointer;

                &:hover {
                  color: #ff7200;
                }
              }
            }
          }
        }
      }
    }
  }
</style>
<style lang="scss">
  .popoverWrapper {
    padding: 10px 15px;

    .popoverItem {
      margin-bottom: 10px;

      .ppLabel {
        font-size: 12px;
        color: #999;
        line-height: 25px;
      }

      .ppItem {
        display: flex;
        align-items: center;

        .smIpt {
          width: 80px;
        }

        span {
          margin: 0 10px;
        }
      }
    }

    .dateTypeSel {
      width: 205px;
    }

    .datePicker {
      width: 205px;
    }

    .footer {
      margin-top: 15px;
      display: flex;
      justify-content: center;

      .resetBtn {
        display: inline-block;
        width: 60px;
        text-align: center;
        height: 28px;
        line-height: 28px;
        border: 1px solid #e6e6e6;
        color: #333;
        background: #fff;
        cursor: pointer;
        margin-right: 20px;
      }

      .confirmBtn {
        display: inline-block;
        width: 60px;
        text-align: center;
        height: 28px;
        line-height: 28px;
        border: 1px solid #ff7200;
        color: #fff;
        background: #ff7200;
        cursor: pointer;
      }
    }
  }

  .el-select-dropdown {
    margin-top: 3px !important;
  }

  .departPopoverWrapper {
    padding: 10px;
    width: 168px;
    box-sizing: border-box;

    .departWra {
      height: 300px;
      overflow: auto;
    }

    .nodeLabel {
      font-size: 12px;
    }

    .departFoot {
      margin-top: 21px;
      display: flex;
      justify-content: flex-end;

      .resetBtn {
        background: #ffffff;
        border: 1px solid #cccccc;
        color: #666666;
        width: 80px;
        height: 28px;
        line-height: 26px;
        text-align: center;
        cursor: pointer;

        &:hover {
          border: 1px solid #ffdcc0;
          background: #fff7f1;
          color: #ff7200;
        }
      }

      .confirmBtn {
        margin-left: 24px;
        width: 80px;
        height: 28px;
        line-height: 26px;
        text-align: center;
        background: #ff7200;
        border-radius: 2px;
        color: #ffffff;
        font-size: 14px;
        cursor: pointer;

        &:hover {
          background: rgba(255, 114, 0, 0.8);
        }
      }
    }
  }

  .brandType {
    font-family: MicrosoftYaHei;
    font-weight: 400;
    font-size: 12px;
    color: #333333;
    width: 80px;
    display: inline-block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding-right: 15px;
    padding-left: 10px;
    position: relative;
    cursor: pointer;

    // margin-top: 6px;
    .icon-down {
      position: absolute;
      right: 8px;
      top: 10px;
      transform: translateY(-50%);
    }
  }

  ::v-deep .el-icon-arrow-upIcon {
    &::before {
      content: '';
    }

    background-image: url('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png');
    /* 替换为自定义图标的路径 */
    background-size: 10px;
    background-repeat: no-repeat;
    background-position: center;
  }

  ::v-deep .el-icon-arrow-upIcon {
    width: 10px;
    height: 10px;
    transform: rotate(180deg);
  }

  .form-info {
    width: 950px;
  }

  .nice-classify {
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
</style>