<template>
  <div id="designImgs" v-loading="homeLoading">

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
          <!-- <div class="slide">
            <el-tooltip class="item" effect="dark" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()"
                :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')"
                alt="" />
            </el-tooltip>
          </div> -->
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

            <!-- 所属部门 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">所属部门</span>
              <el-select v-model="checkedConditionObj.departmentId" size="small" class="selectWra"
                @change="changeCondition('departmentName')">
                <el-option v-for="item in departmentNameOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </div>

            <!-- 设计师 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">设计师</span>
              <el-select v-model="checkedConditionObj.designer" @change="changeCondition('designer')" placeholder="请选择"
                size="small" class="selectWra">
                <el-option v-for="item in designerStrlabelNameOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <!-- 所属端口 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">所属端口</span>
              <el-select v-model="checkedConditionObj.belongPort" filterable @change="changeCondition('belongPort')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in belongPortOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>
            <!-- 商标类别 -->
            <div class="prependSelect" v-if="pageType == '3'">
              <el-popover placement="top" width="160" v-model="visible">
                <el-button slot="reference" size="small" type="text" class="brandType noNice">商标类别</el-button>
                <div>
                  <div class="form-info-img">
                    <ul class="nice-classify-img">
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

            <div class="prependSelect" v-if="pageType == '3'">
              <span class="label">精品设计</span>
              <el-select v-model="checkedConditionObj.designBoutique" @change="changeCondition('designBoutique')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in jingpingtianOpts" :key="item.dictValue" :label="item.dictLabel"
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
      <div style="background: #F5F7FC;box-sizing: border-box;padding: 10px;">
        <div style="display: flex;justify-content: space-between;">
          <div class="left-btn">
            <el-checkbox v-model="checkAll">全选</el-checkbox>
          </div>
          <div class="right-btn">
            <span class="batchAllocation" @click="batchAllocation()"
              v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_examine')">
              <img src="@/assets/images/trademarkWarehouse/icon-to-examine.png" alt="" />
              批量审核
            </span>
          </div>
        </div>

        <div class="pendingApproval" v-if="brandList.length > 0" ref="pendingApproval">
          <div class="designImgBox">
            <div class="designItem" v-for="(item, index) in brandList" :key="index">
              <div class="item-header">
                <el-checkbox v-model="item.checked"></el-checkbox>
                <el-tooltip class="item" effect="light" :content="item.designerName" placement="top-start">
                  <span class="designer-label">{{item.designerName}}</span>
                </el-tooltip>
              </div>
              <div class="item-content">
                <el-image :preview-src-list="elImgList" class="img" :src="item.brandDrawImage" fit="fill" ref="imageViewer" @click="handleImgClick(item,index)">
                </el-image>
                <div class="content-info">
                  <div class="info-row"></div>
                  <div class="info-row">
                    <el-popover :key="index" placement="top" width="400" trigger="hover">
                      <span class="popover-brandInfo">
                        <span>{{item.intClsList.join('/')||'--'}}</span>
                        <span>{{item.brandName+item.brandNameEn||'--'}}</span>
                      </span>
                      <span class="brandInfo" slot="reference">
                        <span style="margin-right: 10px;">{{ formatIntClsList(item.intClsList) }}</span>
                        <span>{{item.brandName+item.brandNameEn||'--'}}</span>
                      </span>
                    </el-popover>
                  </div>
                  <div class="info-row bottom">
                    <span class="btn upLoad"
                      v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_upload')"
                      @click="updateDesign(item)">上传</span>
                    <span class="btn pass"
                      v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_examine')"
                      @click="passDesign(item)">通过</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty">
          暂无数据
        </div>
      </div>
      <div class="homePaginationWra">
        <div class="pageFooter">
          <div style="display: flex; align-items: center;">
            <div v-show="multipleSelection1.length > 0" class="selTot">已选<span> {{multipleSelection1.length}}
              </span>条记录
            </div>
            <div v-show="multipleSelection1.length > 0" class="clearBtn" @click="clearSelection">清空已选</div>
          </div>
          <g-pagination :query-params="homePagination" :user-page-sizes="[20, 50, 60, 90, 100, 300, 500, 1000]"
            @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </div>
    </div>
    <div class="flotInfo" v-if="flotInfo.brandName">
      <div class="caption-content">
        <span style="padding-right: 10px;">{{flotInfo.intClsList.join('/')||'--'}}</span>
        <span>{{flotInfo.brandName+flotInfo.brandNameEn||'--'}}</span>
      </div>
    </div>
    <!-- 删除保存筛选 -->
    <el-dialog :visible.sync="removeTagFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除筛选</div>
          <div class="text">此操作将删除已保存的筛选，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlag = false">取 消</div>
        <div class="btn" @click="deleteById()">确 认</div>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="proposalDesignDialogShow" top="36px" class="proposalDesignDialog" width="1000px"
      title="提案设计" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <proposalDesignDialog ref="proposalDesignDialog" :proposal-design-dialog-obj="proposalDesignDialogObj"
        :brand-struct-opts-map="brandStructOptsMap" :page-type="'3'" @cancelDialog="cancelDialog" @submited="submited">
      </proposalDesignDialog>
    </el-dialog>
    <el-dialog :visible.sync="batchReviewDialogShow" class="batchReviewDialog confirmDialog" width="380px" title=""
      :show-close="false " :append-to-body="false" :close-on-click-modal="true" top="35vh">
      <batchReviewDialog @cancelDialog="cancelDialog" :batch-review-dialog-arr="batchReviewDialogArr" @submited="submited">
      </batchReviewDialog>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getConditionList,
    saveCondition,
    batchRemove,
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import {
    getDesignPage,
    updateDesignBoutique,
    exportDesign,
    getBelongPortList,
  } from '@/apis/proposal/proposal';
  import {
    sysDict,
    getDeptByDataPermission
  } from '@/apis/common/common';
  import {
    getDataPermissionUserList,
    getDepartmentTreeByUserId,
  } from '@/apis/trademarkSales/consultMag';
  import proposalDesignDialog from './components/proposalDesignDialog.vue';
  import batchReviewDialog from './components/batchReviewDialog.vue';
  import GPagination from '@/components/g-pagination';
  import {
    intClsList,
  } from '@/utils/js/constant'
  import {
    mapState
  } from 'vuex';
  import iconSearchActive from '@/assets/images/tradeMarkSales/icon-search-active.png'
  let CHECKED_CON_MAP = new Map();
  export default {
    name: '',
    components: {
      proposalDesignDialog,
      batchReviewDialog,
      GPagination,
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
          hasBrandName: null,
          noHasBrandName: null,
          applicantNames: null,
          designBoutique: null,
          createTimeStart: null,
          createTimeEnd: null,
          assignTimeStart: null,
          assignTimeEnd: null,
          designTimeStart: null,
          designTimeEnd: null,
          departmentId: null,
          belongPort: null,
          designer: null,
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
        vague: '',
        vagueA: '',
        vagueB: '',
        datePopoverVisible: false,
        dateType: '1',
        dateTypeOpts: [{
          dictValue: '1',
          dictLabel: '创建时间'
        }, {
          dictValue: '2',
          dictLabel: '分配时间'
        }, {
          dictValue: '3',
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
        jingpingtianOpts: [{
            dictLabel: '全部',
            dictValue: null
          }, {
            dictLabel: '精品',
            dictValue: 1
          },
          {
            dictLabel: '非精品',
            dictValue: 0
          },
        ],
        designerStrlabelNameOpts: [],
        belongPortOpts: [],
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
        brandList: [],
        proposalDesignDialogShow: false,
        proposalDesignDialogObj: {},
        batchReviewDialogShow: false,
        batchReviewDialogArr: [],
        idStrList: [],
        multipleSelection1: [],
        iconSearchActive: iconSearchActive,
        checkAll: false,
        deleteFilterObj: null,
        removeTagFlag: false,
        brandStructOptsMap: {},
        departmentNameOpts: [],
        elImgList: [],
        imgIndex: 0,
        flotInfo: {},
      };
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList, // 角色权限列表
        roleDepartmentId: state => state.roleDepartmentId, // 角色部门ID
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice, // 仓库登录信息
        roleInfo: state => state.roleInfo,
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
          this.getBelongPortList()
        }
      },
      brandList: {
        handler(newVal) {
          this.multipleSelection1 = []
          if (newVal.length > 0) {
            newVal.forEach(val => {
              if (val.checked) {
                this.multipleSelection1.push(val.id)
              }
            })
          }
        },
        deep: true
      },
      checkAll: {
        handler(newVal) {
          this.brandList.forEach(element => {
            element.checked = newVal
          })
        }
      }
    },
    created() {},
    mounted() {
      this.getConditionListFn()
      this.getDesignPage()
      this.getBelongPortList()
      this.getdepartmentListPro()
      this.getdepartmentListProAll()
      this.getDeptByDataPermission()
      this.querySearchCondition()
    },
    methods: {
      async getDeptByDataPermission() {
        await getDeptByDataPermission({
          menuCode: 'brand_design',
        }).then(res => {
          if (res.code == '00000') {
            this.departmentNameOpts = []
            res.data.forEach(element => {
              this.departmentNameOpts.push({
                dictValue: element.idStr,
                dictLabel: element.name
              })
            });
            this.departmentNameOpts.unshift({
              dictValue: null,
              dictLabel: '全部'
            })
          }
        })
      },
      getdepartmentListPro() {
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'brand_design',
          departmentId: this.roleInfo.departmentId
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          let arr2 = JSON.parse(JSON.stringify(arr))
          arr2 = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr2.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.name;
          })
          this.designerStrlabelNameOptsAllocation = [...arr2];
        })
      },
      getdepartmentListProAll() {
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'brand_design',
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          let arr2 = JSON.parse(JSON.stringify(arr))
          arr2 = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr2.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.name;
          })
          arr2.unshift({
            dictValue: null,
            dictLabel: '全部人员'
          })
          this.designerStrlabelNameOpts = arr2;
          this.designerStrlabelNameOptsOld = {
            ...this.designerStrlabelNameOpts
          };
        })
      },
      async getBelongPortList() {
        await getBelongPortList({
          designStatus: '10'
        }).then(res => {
          if (res.code == '00000') {
            res.data.forEach(element => {
              element['dictValue'] = element.belongPort
              element['dictLabel'] = element.belongPort
            });
            this.belongPortOpts = res.data
            this.belongPortOpts.unshift({
              dictValue: null,
              dictLabel: '全部'
            })
          }
        })
      },
      querySearchCondition() {
        this.brandStructOpts = [];
        let promiseArr = [
          sysDict({
            dictType: "BRAND_STRUCT"
          }), // 商标结构
        ];
        Promise.all(promiseArr).then((res) => {
          this.brandStructOpts = res[0].data;
          this.brandStructOpts.forEach(item => {
            this.$set(this.brandStructOptsMap, item.dictValue, item.dictLabel);
          })
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },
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
          } else if (item.type == 'designer') {
            this.checkedConditionObj.designer = item.dictValue;
          } else if (item.type == 'belongPort') {
            this.checkedConditionObj.belongPort = item.dictValue;
          } else if (item.type == 'designBoutique') {
            this.checkedConditionObj.designBoutique = item.dictValue;
          } else if (item.type == 'niceType') {
            this.checkedSmallType = [...item.dictValue];
            this.checkedConditionObj.intClsList = item.dictValue;
            this.checkedConditionObj.intClsList.forEach(element => {
              this.intClsListCy.forEach(elem => {
                if (element == elem.id) {
                  elem.active = true;
                }
              });
            });
          } else if (item.type == 'departmentName') {
            this.checkedConditionObj.departmentId = item.dictValue;
          } else if (item.type == 'dateRange') {
            this.dateType = item.dictValue.split(';')[0] + '';
            this.dateRange = item.dictValue.split(';')[1].split(',');
            if (this.dateType == '1') {
              this.checkedConditionObj.createTimeStart = this.dateRange[0];
              this.checkedConditionObj.createTimeEnd = this.dateRange[1];
            } else if (this.dateType == '2') {
              this.checkedConditionObj.assignTimeStart = this.dateRange[0];
              this.checkedConditionObj.assignTimeEnd = this.dateRange[1];
            } else if (this.dateType == '3') {
              this.checkedConditionObj.designTimeStart = this.dateRange[0];
              this.checkedConditionObj.designTimeEnd = this.dateRange[1];
            }
          }
        })
        Object.assign(that.checkedConditionArr, data);

        that.$nextTick(() => {
          that.selLnArr = arr3;
          that.homePagination.pageNo = 1;
          that.getDesignPage();
          that.getWarehouseFieldCountFn();
        })
      },
      setTableHeight(type) {
        this.$emit('setTableHeight', type);
        let tableDom = this.$refs.pendingApproval;
        if (tableDom) {
          if (type == 'default') {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 252px)';
            } else {
              tableDom.style.height = 'calc(100vh - 262px)';
            }
          } else if (type == 'init') {
            tableDom.style.height = 'calc(100vh - 302px)';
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
        this.checkedConditionObj.createTimeStart = null;
        this.checkedConditionObj.createTimeEnd = null;
        this.checkedConditionObj.assignTimeStart = null;
        this.checkedConditionObj.assignTimeEnd = null;
        this.checkedConditionObj.designTimeStart = null;
        this.checkedConditionObj.designTimeEnd = null;
        if (this.dateRange) {
          if (this.dateType == '1') {
            this.checkedConditionObj.createTimeStart = this.dateRange[0];
            this.checkedConditionObj.createTimeEnd = this.dateRange[1];
            let obj = {
              dictLabel: `创建时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '2') {
            this.checkedConditionObj.assignTimeStart = this.dateRange[0];
            this.checkedConditionObj.assignTimeEnd = this.dateRange[1];
            let obj = {
              dictLabel: `分配时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
              dictValue: `${this.dateType};${this.dateRange}`
            }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '3') {
            this.checkedConditionObj.designTimeStart = this.dateRange[0];
            this.checkedConditionObj.designTimeEnd = this.dateRange[1];
            let obj = {
              dictLabel: `设计时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,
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
        this.homePagination = {
          pageSize: 100,
          pageNo: 1,
          total: 0
        }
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
            this.getDesignPage()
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

        this.checkedSmallType = [];
        this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0]
          .resetChecked();

        this.checkedConditionObj.designBoutique = null;
        this.dateType = '1';
        this.dateRange = null;
        this.checkedConditionObj.createTimeStart = null;
        this.checkedConditionObj.createTimeEnd = null;
        this.checkedConditionObj.assignTimeStart = null;
        this.checkedConditionObj.assignTimeEnd = null;
        this.checkedConditionObj.designTimeStart = null;
        this.checkedConditionObj.designTimeEnd = null;
        this.diyRegNoIpt = null;
        this.bdIptType = '1';
        this.diyBrandDefinitionIpt = null;
        this.diyNoBrandDefinitionIpt = null;
        this.diyScopeIpt = null;
        this.diyRemarkIpt = null;
        this.checkedSmallType = []
        this.checkedConditionObj.belongPort = null;
        this.checkedConditionObj.departmentId = null;
        this.checkedConditionObj.designer = null;
        this.checkedConditionObj.intClsList = [];
        this.brandStructOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
        this.intClsListCy.forEach(element => {
          element.active = false
        });
        this.belongPortOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
        this.departmentNameOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
        this.designerStrlabelNameOpts.forEach(item => {
          this.$set(item, 'active', false);
        })

        this.$emit('setCurSelectNull')

        this.bcNumMin = '';
        this.bcNumMax = '';
        this.beNumMin = '';
        this.beNumMax = '';

        this.curSelPriceVal = null;
        this.minPrice = null;
        this.maxPrice = null;

        this.lnIptFilter = '';
        this.selLnArr = [];
        this.homePagination = {
          pageSize: 100,
          pageNo: 1,
          total: 0
        }
        this.$nextTick(() => {
          if (clearHis != 1) {
            this.getDesignPage();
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
        //精品设计
        if (type == 'designBoutique') {
          this.checkedConditionObj.designBoutique = null;
        }
        if (type == 'dateRange') {
          this.dateType = '1';
          this.dateRange = null;
          this.checkedConditionObj.createTimeStart = null;
          this.checkedConditionObj.createTimeEnd = null;
          this.checkedConditionObj.assignTimeStart = null;
          this.checkedConditionObj.assignTimeEnd = null;
          this.checkedConditionObj.designTimeStart = null;
          this.checkedConditionObj.designTimeEnd = null;
        }
        if (type == 'niceType') {
          this.checkedConditionObj.intClsList = []
          this.checkedConditionObj.intClsNameList = []
          this.checkedSmallType = []
          this.intClsListCy.forEach(element => {
            element.active = false
          });
        }
        if (type == 'belongPort') {
          this.checkedConditionObj.belongPort = null;
          this.belongPortOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }
        if (type == 'departmentName') {
          this.checkedConditionObj.departmentId = null;
          this.departmentNameOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }
        if (type == 'designer') {
          this.checkedConditionObj.designer = null;
          this.designerStrlabelNameOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }
        this.$nextTick(() => {
          this.homePagination.pageNo = 1;
          if (isQueryCount != 1) {
            this.getWarehouseFieldCountFn();
          }
          this.getDesignPage()
        })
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
          }
        }
      },
      changeCondition(type) {
        if (type == 'designer') {
          let str = this.designerStrlabelNameOpts.filter(ele => ele.dictValue == this.checkedConditionObj
            .designer)[0].dictLabel;
          if (this.checkedConditionObj.designer !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.designer
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('designer');
          }
        } else if (type == 'belongPort') {
          let str = this.belongPortOpts.filter(ele => ele.dictValue == this.checkedConditionObj
            .belongPort)[0].dictLabel;
          if (this.checkedConditionObj.belongPort !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.belongPort
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('belongPort');
          }
        } else if (type == 'designBoutique') {
          let str = this.jingpingtianOpts.filter(ele => ele.dictValue == this.checkedConditionObj
            .designBoutique)[0].dictLabel;
          if (this.checkedConditionObj.designBoutique !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.designBoutique
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('designBoutique');
          }
        } else if (type == 'departmentName') {
          let str = this.departmentNameOpts.filter(ele => ele.dictValue == this.checkedConditionObj.departmentId)[0]
            .dictLabel;
          if (this.checkedConditionObj.departmentId !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.departmentId
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('departmentName');
          }
        }
      },
      handleSelIpt() {
        // 如果vague、vagueA、vagueB中有任意一个不为空
        if (this.vague || this.vagueA || this.vagueB) {
          // 将vague中的中文逗号替换为英文逗号
          this.vague = this.vague.replace(/，/g, ',');
          this.vagueA = this.vagueA.replace(/，/g, ',');
          this.vagueB = this.vagueB.replace(/，/g, ',');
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
        this.elImgList = []
        let params = {
          ...this.checkedConditionObj, // 合并筛选条件
          pageNo: 1, // 固定第一页
          pageSize: 999, // 大页容量获取全部数据
          userIdStr: that.warehouseLoginInfoOffice.userId // 用户ID
        }
      },
      async getDesignPage() {
        var that = this;
        that.homeLoading = true; // 设置加载状态

        this.brandList = [] // 清空表格数据
        let params = {
          ...that.checkedConditionObj, // 合并筛选条件
          fieldSort: that.fieldSort, // 排序字段
          sort: that.sort, // 排序方式
          pageNo: this.homePagination.pageNo, // 当前页码
          pageSize: this.homePagination.pageSize, // 每页条数
          userIdStr: that.warehouseLoginInfoOffice.userId, // 用户ID
          designStatus: '10',
          designer: that.checkedConditionObj.designer == null ? null : that.checkedConditionObj.designer,
          belongPort: that.checkedConditionObj.belongPort == null ? null : [that.checkedConditionObj.belongPort],
        }

        await getDesignPage(params).then(res => {
          that.homeLoading = false;
          if (res.code == '00000') {
            res.data.records.forEach(item => {
              item['checked'] = false;
              this.elImgList.push(item.brandDrawImage)
            });
            that.brandList = res.data.records || [];
            that.brandList.forEach(elem => {
              elem.intClsList = elem.intClsList.map(item => {
                return item < 10 ? '0' + item : item;
              })
            });
            that.homePagination.total = res.data.total;
          }
        })
      },
      handleImgClick(item, index) {
        this.imgIndex = index
        this.flotInfo = item
        this.changeImg(index)
      },
      changeImg(index) {
        // 切换上下张
        let imgDiffNum = 0
        this.$nextTick(() => {
          let prev = document.getElementsByClassName('el-image-viewer__prev')[0]
          let next = document.getElementsByClassName('el-image-viewer__next')[0]
          let close = document.getElementsByClassName('el-image-viewer__close')[0]
          if (prev) {
            prev.addEventListener('click', () => {
              imgDiffNum -= 1
              if (index + imgDiffNum < 0) {
                this.flotInfo = this.brandList[this.brandList.length - 1]
                imgDiffNum = this.brandList.length - 1 - index
              } else {
                this.flotInfo = this.brandList[index + imgDiffNum]
              }
              this.$forceUpdate();
            });
          }
          if (next) {
            next.addEventListener('click', () => {
              imgDiffNum += 1
              if (index + imgDiffNum >= this.brandList.length) {
                this.flotInfo = this.brandList[0]
                imgDiffNum = -index
              } else {
                this.flotInfo = this.brandList[index + imgDiffNum]
              }
              this.$forceUpdate();
            });
          }
          if (close) {
            close.addEventListener('click', () => {
              this.flotInfo = {}
            });
          }
          document.onkeydown = (e) => {
            if (e.key === 'Escape') {
              this.flotInfo = {}
            }
          }
          document.querySelector('.el-image-viewer__mask').addEventListener('click', () => {
            this.flotInfo = {}
          })
        })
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
          type: Number(this.pageType) + 1,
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
        this.visible = false
        let checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'niceType');
        this.checkedConditionArr = [...checkedConditionArr]
        this.checkedConditionObj.intClsList = []
        this.getDesignPage()
      },
      niceCheck() {
        if (this.checkedSmallType.length > 0) {
          let obj = {
            dictLabel: '商标类别: ' + this.checkedSmallType.join(','),
            type: 'niceCheck',
            dictValue: this.checkedSmallType
          }
          this.checkedConditionObj.intClsList = this.checkedSmallType
          this.setSearchCondition('niceType', obj);
        } else {
          let checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'niceType');
          this.checkedConditionArr = [...checkedConditionArr]
          this.checkedConditionObj.intClsList = []
          this.getDesignPage()
        }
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
      updateDesign(row) {
        this.proposalDesignDialogObj = row
        this.proposalDesignDialogShow = true
      },
      passDesign(row) {
        this.batchReviewDialogShow = true
        this.batchReviewDialogArr = [row.idStr]
      },
      batchAllocation() {
        this.idStrList = []
        this.brandList.forEach(element => {
          if (element.checked) {
            this.idStrList.push(element.idStr)
          }
        })
        if (this.idStrList.length == 0) {
          this.$message.warning('请选择要分配的数据')
          return
        }
        this.batchReviewDialogShow = true
        this.batchReviewDialogArr = this.idStrList
      },
      clearSelection() {
        this.multipleSelection1 = [];
        this.idStrList = [];
        this.intClsList = [];
        this.$nextTick(() => {
          this.brandList.forEach(element => {
            element.checked = false;
          })
        })
      },
      handlePaginationChange(params) {
        this.homePagination = params;
        this.getDesignPage();
      },
      deleteFilter(item) {
        this.deleteFilterObj = item
        this.removeTagFlag = true
      },
      async deleteById() {
        let params = {
          id: this.deleteFilterObj.id
        }
        await batchRemove(params).then(res => {
          if (res.success) {
            this.removeTagFlag = false
            this.$message.success('删除成功');
            this.getConditionListFn();
          }
        })
      },
      clearMultipleSelection() {
        this.multipleSelection1 = [];
        this.idStrList = [];
        this.intClsList = [];
      },
      formatIntClsList(list) {
        if (!list || list.length === 0) return '--';

        if (list.length <= 3) {
          return list.join('/');
        } else {
          // 只显示前三个，后面加省略号
          return list.slice(0, 3).join('/') + ',...';
        }
      },
      cancelDialog() {
        this.proposalDesignDialogShow = false
        this.batchReviewDialogShow = false
        // this.getDesignPage()
      },
      submited() {
        this.proposalDesignDialogShow = false //  新增、详情
        this.batchReviewDialogShow = false //  审核
        this.clearMultipleSelection() // 清除多选
        this.deletedAllSearchCondition() // 删除搜索条件
        this.getDesignPage()
      }
    },
    beforeDestroy() {
      document.onkeydown = null;
      const prevBtn = document.querySelector('.el-image-viewer__prev');
      const nextBtn = document.querySelector('.el-image-viewer__next');
      const closeBtn = document.querySelector('.el-image-viewer__close');
      if (prevBtn) prevBtn.onclick = null;
      if (nextBtn) nextBtn.onclick = null;
      if (closeBtn) closeBtn.onclick = null;
    }
  };
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #designImgs {

    #serchContent {
      background: #fff;
      font-family: MicrosoftYaHei !important;
      // width: calc(100% - 20px);
      box-sizing: border-box;
      padding: 0 40px;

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

  .bottom-section {
    box-sizing: border-box;
    background-color: #f5f5f5;

    .left-btn {
      margin-bottom: 13px;

      ::v-deep .el-checkbox__label {
        font-size: 13px;
        color: #666666;
        line-height: 20px;
      }
    }

    .right-btn {
      .batchAllocation {
        cursor: pointer;
        margin-bottom: 13px;
        display: inline-block;

        &:hover {
          text-decoration: underline;
        }

        img {
          display: inline-block;
          width: 14px;
          height: 14px;
          position: relative;
          top: 2px;
        }

        font-size: 13px;
        color: #333333;
        line-height: 20px;
      }
    }
  }

  .pendingApproval {
    box-sizing: border-box;
    height: calc(100vh - 346px);
    overflow: auto;

    .designImgBox {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;

      .designItem {
        position: relative;
        width: 160px;
        background: #FFFFFF;
        border-radius: 4px;
        box-sizing: border-box;
        padding: 27px 10px 10px 10px;

        img {
          display: inline-block;
          width: 140px;
          height: 120px;
          background: #FFFFFF;
          border-radius: 2px;
        }

        .item-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          position: absolute;
          top: 0;
          left: 0;
          box-sizing: border-box;
          padding: 10px;

          .designer-label {
            color: #666;
            font-size: 12px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            box-sizing: border-box;
            padding-left: 5px;
            cursor: default;
          }
        }

        ::v-deep .item-content {
          margin-top: 5px;

          .el-image {
            width: 140px;
            height: 120px;
            background: #FFFFFF;
            border-radius: 2px;
            text-align: center;
            display: flex;
            align-items: center;
          }

          img {
            width: 100%;
            height: auto
          }

          .content-info {
            margin-top: 8px;

            .info-row {
              font-size: 14px;
              line-height: 20px;
              font-size: 12px;
              color: #333333;

              &.bottom {
                display: flex;
                justify-content: space-between;
                color: #666;
                font-size: 12px;
                margin-top: 4px;
              }

              .btn {
                cursor: pointer;
                width: 66px;
                height: 26px;
                line-height: 26px;
                border-radius: 2px;
                background: #F6F7F9;
                font-size: 12px;
                text-align: center;
              }

              .upLoad {
                color: #666666;

                &:hover {
                  color: #FF7200;
                }
              }

              .pass {
                color: #FF7200;

                &:hover {
                  color: #FFFFFF;
                  background: #FF7200;
                }
              }

              .brandInfo {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                width: 100%;
                display: inline-block;
                cursor: pointer;

                &:hover {
                  text-decoration: underline;
                }
              }
            }
          }
        }
      }
    }
  }

  .empty {
    width: 100%;
    height: calc(100vh - 346px);
    text-align: center;
    padding-top: 12%;
    color: #909399;
    font-size: 12px;
  }

  .homePaginationWra {
    text-align: right;
    position: fixed;
    right: 0;
    bottom: 0;
    width: calc(100% - 80px);
    height: 48px;
    line-height: 48px;
    background: #FFFFFF;
    border-radius: 0px 0px 4px 0px;
    opacity: 0.95;
    padding-right: 40px;
    padding-left: 40px;
    z-index: 3;

    .pageFooter {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .selTot {
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #333333;
        position: relative;
        top: -5px;

        span {
          color: #ff7200;
        }
      }

      .clearBtn {
        margin-left: 15px;
        width: 80px;
        height: 24px;
        background: #FFFFFF;
        border-radius: 2px;
        border: 1px solid #D9D9D9;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        line-height: 24px;
        text-align: center;
        cursor: pointer;
        margin-top: -10px;
      }
    }

    &::v-deep .el-pagination {
      padding-right: 0 !important;
    }

    &::v-deep .el-pagination__total {
      margin-right: 0 !important;
    }
  }

  .flotInfo {
    position: absolute;
    bottom: 80px;
    left: 50%;
    font-size: 24px;
    transform: translateX(-50%);
    font-weight: bold;
    color: white;
    text-shadow:
      -1px -1px 0 #000,
      1px -1px 0 #000,
      -1px 1px 0 #000,
      1px 1px 0 #000;
    padding: 8px 16px;
    z-index: 9999;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.3);
      filter: blur(2px);
      z-index: -1;
      border-radius: 4px;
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

  .form-info-img {
    width: 950px;
  }

  .nice-classify-img {
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 12px;
    margin-top: 20px;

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

  .popover-brandInfo {
    width: 194px;
    min-height: 63px;
    background: #FFFFFF;
    display: inline-block;
    border-radius: 8px;
    box-sizing: border-box;
    padding: 11px 13px;
    box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.12);

    span {
      display: block;
      font-size: 12px;
      color: #333333;
      line-height: 20px;
    }
  }

  .el-checkbox__inner {
    display: inline-block;
    width: 16px;
    height: 16px;

    &::after {
      top: 2px;
      left: 5px;
    }
  }

  .proposalDesignDialog {
    .el-dialog__body {
      padding: 0;
    }

    .el-dialog__header {
      padding: 10px;

      .el-dialog__close {
        display: none;
      }
    }
  }

  .el-dialog__header {
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
  }
</style>