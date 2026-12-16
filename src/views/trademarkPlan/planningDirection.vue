<template>
  <div v-loading="homeLoading" class="planningDirection">
    <div class="searchCondition" ref="searchContent">
      <div class="condition-wrapper" ref="conWrapper">
        <div class="flex" style="position: relative;">
          <div class="conditionTitle">筛选条件：</div>
          <div class="condition-info" :class="isOpen ? 'openedInfo' : 'closedInfo'">
            <div class="conditionList">
              <div class="checked-group" ref="checkedGroup">
                <span v-for="item in checkedConditionArr" :key="item.id" :title="item.dictLabel"
                  class="checked-group-box">
                  {{ item.dictLabel }}
                  <span style="margin: 0 4px; cursor: pointer;position: absolute;right: 0;"
                    @click="closeCheckCondition(item.type, item)"><img
                      src="@/assets/images/trademarkWarehouse/icon-cha.png" alt="" /></span>
                </span>
                <span v-if="checkedConditionArr.length" class="checked-group-del"
                  @click="deletedAllSearchCondition">全部清除</span>
              </div>
            </div>
            <div class="ellMore" ref="ellMore">
              <span>...</span>
              <span v-if="checkedConditionArr.length" class="checked-group-del"
                @click="deletedAllSearchCondition">全部清除</span>
            </div>
          </div>
          <div class="slide">
            <el-tooltip class="item" effect="dark" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()" :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')" alt="" />
            </el-tooltip>
          </div>
        </div>
        <div class="flex conditionContent">
          <div class="mainCondition">
            <el-popover ref="datePopover" placement="bottom" width="200" content="" :visible.sync="datePopoverVisible"
              @show="showDatePopoverVisible" @hide="hideDatePopoverVisible">
              <div class="popoverWrapper">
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
              <span slot="reference" class="popoverText" @click="datePopoverVisible = true">日期筛选 <img
                  :src="datePopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')"
                  style="width: 10px;" alt="" /></span>
            </el-popover>

            <div class="prependSelect">
              <span class="label">备注</span>
              <el-select v-model="checkedConditionObj.remarkFlag" @change="changeCondition('remarkFlag')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in remarkOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>
          </div>

        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="toolBars">
        <div class="toolBarsLeft"></div>
        <div class="toolBarsRight">
          <el-popover placement="bottom-end" width="200" trigger="click" style="display: none;">
            <div class="checkboxGroupPopoverContent">
              <div class="info">请选择列表中要展示的信息</div>
              <div class="checkGroup">
                <el-checkbox-group v-model="colOptions1" class="headerCheckboxGroup">
                  <el-checkbox v-for="item in colSelect1" :key="item" :label="item"
                    :disabled="disabledColArr.includes(item)">
                  </el-checkbox>
                </el-checkbox-group>
              </div>
            </div>
            <span slot="reference" title="筛选列" class="filterIconWra"> <span class="filterIcon"></span> </span>
          </el-popover>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_scheme_export')" size="small"
            class="plainBtn" @click="showBatchExportDia()">批量导出</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_scheme_add')" size="small"
            class="plainBtn" @click="showUpload()">批量新增</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_scheme_add')" size="small"
            class="mainBtn" @click="showEdit()">新增方向</el-button>
        </div>
      </div>
      <div class="table-content" ref="tableContent">
        <el-table :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row
          row-key="idStr" @selection-change="handleSelectionChange1" @sort-change="handleSortChange">
          <el-table-column type="selection" width="50" align="center" :reserve-selection="true"></el-table-column>

          <template v-for="(column) in colData1">

            <el-table-column v-if="column && column.show" :fixed="column.isFixed" :label="column.label"
              :key="column.label" :prop="column.prop" :sortable="column.sortable" :align="column.align"
              :min-width="column.width">
              <template #header>
                <div v-if="column.prop == 'intClsName'">
                  <nice-type-dialog ref="niceAllTypeDialog" :checked-type="checkedSmallType"
                    @changeTypes="changeTypes"></nice-type-dialog>
                </div>
                <div
                  v-else-if="column.prop == 'name' || column.prop == 'demand' || column.prop == 'style' || column.prop == 'keywords' || column.prop == 'referenceCases' || column.prop == 'matchProposal' || column.prop == 'source' || column.prop == 'remark'">
                  <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                    :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyFilterIptPopoverWrapper">
                      <div class="diyFilterIptCon">
                        <el-input v-if="column.prop == 'name'" v-model="diyNameIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'demand'" v-model="diyRequireIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'style'" v-model="diyStyleIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'keywords'" v-model="diyKeywordsIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'referenceCases'" v-model="diyReferenceCasesIpt"
                          class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'matchProposal'" v-model="diyMatchProposalIpt"
                          class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'source'" v-model="diySourceIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'remark'" v-model="diyRemarkIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                      </div>
                      <div class="footer">
                        <span class="resetBtn" @click="resetDiyFilterPop(column)">重置</span>
                        <span class="confirmBtn" @click="confirmDiyFilterPop(column)">确认</span>
                      </div>
                    </div>
                    <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                      {{ column.label }}
                      <img class="searIcon"
                        :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')"
                        alt="" />
                    </span>
                  </el-popover>
                </div>
                <div v-else-if="column.prop == 'belongPort'">
                  <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                    :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyLnPopoverWrapper" style="position: relative;">
                      <div class="lnWra">
                        <el-select v-model="selBelongPortArr" size="small" class="lnIptWr" multiple collapse-tags filterable
                         popper-class="myOption" :popper-append-to-body="true" placeholder="请输入所属端口关键字..."
                          :filter-method="belongPorFilterMethod">
                          <el-option v-for="item in belongPortList" :key="item.dictValue"
                            :label="item.dictLabel" :value="item.dictValue" :title="item.dictLabel"
                            class="historyConditionOpt" style="width: 278px;">
                          </el-option>
                        </el-select>
                      </div>
                      <div class="footer" style="padding-bottom: 0;">
                        <span class="txt">已选</span>
                      </div>
                      <div class="selectLnWra">
                        <div class="selectLnCon">
                          <span v-for="(sel,index) in selBelongPortTmpList" :key="sel.dictValue" class="selLnItem">
                            <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                            <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delPortItem(sel,index)"
                              alt="" />
                          </span>
                        </div>
                      </div>
                      <div class="footer labelNamesFooter">
                        <span>
                          <span class="resetBtn" @click="resetDiyBelongPort(column)">重置</span>
                          <span class="confirmBtn" @click="confirmDiyBelongPortPop(column)">确认</span>
                        </span>
                      </div>

                    </div>
                    <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                      {{ column.label }}
                      <img class="searIcon"
                        :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')"
                        alt="" />
                    </span>
                  </el-popover>
                </div>

                <div v-else style="display: inline-block;">{{ column.label }}</div>
              </template>

              <template slot-scope="scope">
                <!-- <div class="mulEllipsis" v-if="column.prop == 'remark'">
                  <el-tooltip class="item" popper-class="diyTooltip" effect="dark"
                    :content="scope.row[column.prop] || '--'" placement="top">
                    <span class="mulEllipsis">{{ scope.row[column.prop] || '--' }}</span>
                  </el-tooltip>
                </div>
                <div v-else class="ellipsis" :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}</div> -->
                <div v-if="column.prop == 'matchProposal'">
                  <span v-if="!scope.row['matchProposal'] || scope.row['matchProposal'].length == 0">0</span>
                  <el-tooltip v-else class="item" effect="dark" content="Right Center 提示文字" placement="right">
                    <span>{{ scope.row['matchProposal'].length }}</span>
                    <div slot="content">
                      <p v-for="(mp,idx) in scope.row['matchProposal']" :key="mp" class="matchProposalItem">{{idx+1}}） {{ mp }}</p>
                    </div>
                  </el-tooltip>
                </div>
                <div v-else class="ellipsis" :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}</div>
              </template>
            </el-table-column>
          </template>

          <el-table-column label="操作" width="100" align="center" fixed="right">
            <template slot-scope="scope">
              <span v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_scheme_update')" class="normalPlainBtn" @click="showEdit(scope.row.idStr)">编辑</span>
              <span v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_add')" class="defaultPlainBtn" @click="showProposalDia(scope.row)">新增提案</span>
            </template>
          </el-table-column>

          <div slot="empty" class="empty">
            <div class="no-data-img">
              <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
            </div>
          </div>
        </el-table>
      </div>
    </div>

    <div class="homePaginationWra">
      <div class="pageFooter">
        <div style="display: flex; align-items: center;">
          <div v-show="multipleSelection1.length > 0" class="selTot">已选<span> {{ multipleSelection1.length }} </span>条记录
          </div>
          <div v-show="multipleSelection1.length > 0" class="clearBtn" @click="clearSelection">清空已选</div>
        </div>
        <g-pagination :query-params="homePagination" :user-page-sizes="[20, 50, 60, 90, 100, 300, 500, 1000]"
          @handlePaginationChange="handlePaginationChange"></g-pagination>
      </div>
    </div>

    <batch-upload-dia :show-visible="showBatchUploadDiaVisible" @openImportHistoryListDia="openImportHistoryListDia"
      @closeUploadDialog="closeUploadDialog" @updateSuccess="refreshWarehouseList"></batch-upload-dia>

    <import-history-list-dia :dia-visible="importHistoryListVisible" @closeImpHisDialog="closeImpHisDialog"></import-history-list-dia>

    <direction-edit-dia :show-visible="showDirectionEditDiaVisible" :edit-id="editId" @updateSuccess="refreshWarehouseList" @closeDialog="closeDialog"></direction-edit-dia>
    <proposal-edit-dia :show-visible="showProposalDiaVisible" :other-info="otherInfo" @updateSuccess="refreshWarehouseList" @closeDialog="closeDialog"></proposal-edit-dia>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';
import NiceTypeDialog from "./components/niceTypeDialog.vue";

import BatchUploadDia from './components/planningDirection/batchUploadDia';
import importHistoryListDia from './components/planningDirection/importHistoryListDia';
import DirectionEditDia from './components/planningDirection/directionEditDia';

import ProposalEditDia from "./components/proposalManagement/proposalEditDia.vue";
import { mapState } from 'vuex';

import { sysDict } from '@/apis/common/common';
import { getPlanningDirectionPage, exportPlanningDirection, getDirectionBelongPortList } from "@/apis/trademarkPlan/trademarkPlan";

let CHECKED_CON_MAP = new Map();
export default {
  name: '',
  components: {
    GPagination,
    NiceTypeDialog,
    BatchUploadDia,
    DirectionEditDia,
    ProposalEditDia,
    importHistoryListDia,
  },
  data() {
    return {
      chosenGroupIds: [],
      importHistoryListVisible: false,
      baseQueryParams: {
        appKey: 'quandashi4106565062',
        signMethod: 'md5',
        inputType: 1,
        v: '1.0',
        executor: "140fcf1dfb9b6368d33e1d16d14fcad3",
        inputType: 1,
        format: 'json',
      },
      showHoverPayload: false,
      homeLoading: false,
      homePagination: {
        pageSize: 100,
        pageNo: 1,
        total: 0
      },
      isOpen: true,

      // 已选条件
      checkedConditionArr: [],
      checkedConditionObj: {
        intClsList: [],

        remarkFlag: null,

        updateTimeStart: null,
        updateTimeEnd: null,

        name: null,
        demand: null,
        style: null,
        keywords: null,
        referenceCases: null,
        belongPort: null,
        matchProposal: null,
        source: null,
        remark: null,
      },

      fieldSort: null,
      sort: null,

      belongPortList: [],
      belongPortListOld:[],
      selBelongPortArr: [],
      selBelongPortTmpList: [],

      remarkOpts: [
        { dictLabel: '全部', dictValue: null },
        { dictLabel: '有备注', dictValue: 1 },
        { dictLabel: '无备注', dictValue: 0 }
      ],


      datePopoverVisible: false,
      pickerOptions: this.pickerOptions,
      dateType: '1',
      dateTypeOpts: [{ dictValue: '1', dictLabel: '更新日期' }],
      dateRange: null,

      cgList: [],
      checkedSmallType: [],

      diyNameIpt: '',
      diyRequireIpt: '',
      diyStyleIpt: '',
      diyKeywordsIpt: '',
      diyReferenceCasesIpt: '',
      diyBelongPortIpt: '',
      diyMatchProposalIpt: '',
      diySourceIpt: '',
      diyRemarkIpt: '',

      colFilterVisible: false,
      colData1: [
        { label: '产品/服务', prop: 'name', width: "120", isFixed: true, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '商标类别', prop: 'intClsName', width: "100", isFixed: true, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '方向要求', prop: 'demand', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '方向风格', prop: 'style', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '关键字词', prop: 'keywords', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '参考案例', prop: 'referenceCases', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '所属端口', prop: 'belongPort', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '需求数量', prop: 'demandQuantity', width: "110", isFixed: false, sortable: false, align: 'left', show: false },
        { label: '来源', prop: 'source', width: "100", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '已匹配提案', prop: 'matchProposal', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '更新时间', prop: 'updateTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
        { label: '备注', prop: 'remark', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
      ],
      tableData1: [],
      multipleSelection1: [],
      colSelect1: [],
      colOptions1: [],
      disabledColArr: ['产品/服务', '商标类别'], // 禁用选择的列

      idStrList: [],
      intClsList: [],

      imgPrefix: 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/',
      toBaseUrl: "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/",

      showBatchUploadDiaVisible: false,

      screenWidth: '',
      screenHeight: '',

      editId: null,
      showDirectionEditDiaVisible: false,

      otherInfo: null,
      showProposalDiaVisible: false,
    };
  },
  computed: {
    ...mapState('userInfo', {
      rolePermissionList: state => state.rolePermissionList,
      roleDepartmentId: state => state.roleDepartmentId,
      warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
    }),
  },
  watch: {
    colOptions1(valArr) {
      var that = this;
      localStorage.setItem('whPlanDirectionFieldList_' + document.domain, JSON.stringify(valArr));
      var arr = that.colSelect1.filter(i => valArr.indexOf(i) < 0); // 未选中
      that.colData1.filter(i => {
        if (arr.indexOf(i.label) != -1) {
          i.show = false;
          that.$nextTick(() => {
            that.$refs.tableDataRef1.doLayout();
          });
        } else {
          i.show = true;
          that.$nextTick(() => {
            that.$refs.tableDataRef1.doLayout();
          });
        }
      });
    },
    checkedConditionArr: {
      handler(newVal) {
        if (this.checkedConditionArr.length > 0) {
          if (this.isOpen) {
            this.$nextTick(() => {
              let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
              if (checkedGroupH > 36) {
                this.setTableHeight();
                if (this.screenWidth >= 1575) {
                  this.setSearchContentHeight(166);
                } else {
                  this.setSearchContentHeight(166);
                }
              } else {
                this.setTableHeight('default');
                if (this.screenWidth >= 1575) {
                  this.setSearchContentHeight(114);
                } else {
                  this.setSearchContentHeight(114);
                }
              }
            })
          } else {
            if (this.isOpen) {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(114);
              } else {
                this.setSearchContentHeight(114);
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
              this.setSearchContentHeight(114);
            } else {
              this.setSearchContentHeight(114);
            }
          } else {
            this.setTableHeight('init');
            this.setSearchContentHeight(60);
          }
        }
        this.$nextTick(() => {
          let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
          console.log(checkedGroupH);
          if (checkedGroupH > 36) {
            if (!this.isOpen) {
              this.$refs.ellMore.style.display = 'block';
            } else {
              this.$refs.ellMore.style.display = 'none';
            }
          } else {
            this.$refs.ellMore.style.display = 'none';
          }
        })

      },
      deep: true,
      immediate: true,
    },
    selBelongPortArr: {
      handler(newVal, oldVal) {
        this.selBelongPortTmpList = [];
        if (newVal.length > 0) {
          newVal.forEach(item => {
            this.belongPortList.forEach(element => {
              if (item === element.dictValue) {
                this.selBelongPortTmpList.push(element)
              }
            });
          })
          this.$forceUpdate();
        }
      },
      deep: true
    },
    screenWidth: {
      handler(newVal, oldVal) {
        if (this.checkedConditionArr.length > 0) {
          let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
          if (this.isOpen) {
            if (checkedGroupH > 36) {
              this.setTableHeight();
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(166);
                // this.setSearchContentHeight(180);
              } else {
                this.setSearchContentHeight(166);
              }
            } else {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(114);
                // this.setSearchContentHeight(115);
              } else {
                this.setSearchContentHeight(114);
              }
            }
          } else {
            if (this.isOpen) {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(114);
                // this.setSearchContentHeight(115);
              } else {
                this.setSearchContentHeight(114);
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
              this.setSearchContentHeight(114);
              // this.setSearchContentHeight(115);
            } else {
              this.setSearchContentHeight(114);
            }
          } else {
            this.setTableHeight('init');
            this.setSearchContentHeight(60);
          }
        }
      }
    },
  },
  created() {
    this.handleTableHead1();
  },
  mounted() {
    this.screenWidth = document.body.clientWidth;
    this.screenHeight = document.body.clientHeight;
    console.log(this.screenWidth);
    window.onresize = () => {
      return (() => {
        this.screenWidth = document.body.clientWidth;
        this.screenHeight = document.body.clientHeight;
      })();
    };
    this.pickerOptions = base.pickerOptions;

    setTimeout(() => {
      this.getList();
      this.getBelongPortList();
    }, 200);
    this.querySearchCondition();
    this.$nextTick(() => {
      this.setTableHeight('default');
    })
  },

  methods: {
    toggleOpen() {
      this.isOpen = !this.isOpen;
      let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
      if (this.isOpen) {
        this.$refs.ellMore.style.display = 'none';

        if (checkedGroupH > 36) {
          this.setTableHeight();
          if (this.screenWidth >= 1575) {
            this.setSearchContentHeight(166);
          } else {
            this.setSearchContentHeight(166);
          }
        } else {
          this.setTableHeight('default');
          if (this.screenWidth >= 1575) {
            this.setSearchContentHeight(114);
            // this.setSearchContentHeight(115);
          } else {
            this.setSearchContentHeight(114);
          }
        }
      } else {
        console.log(checkedGroupH);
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
    },
    // 处理表头
    handleTableHead1() {
      var _this = this;
      let storageWhFieldList = JSON.parse(localStorage.getItem('whPlanDirectionFieldList_' + document.domain));
      // let defaultFieldList = ["产品/服务","商标类别","商标形式","图样效果图","法律状态","销售价格","适用范围"];
      let defaultFieldList = this.colData1.map(item => item.label);
      // let newArr = storageWhFieldList && storageWhFieldList.length > 0 ? storageWhFieldList : defaultFieldList;
      let newArr = defaultFieldList;
      for (let i = 0; i < _this.colData1.length; i++) {
        _this.colSelect1.push(_this.colData1[i].label);
        for (let j = 0; j < newArr.length; j++) {
          if (newArr[j] == _this.colData1[i].label) {
            _this.colData1[i].show = true;
          }
        }
      }
      this.colOptions1 = newArr;
      this.$nextTick(() => {
        this.$refs.tableDataRef1.doLayout();
      });
    },
    setTableHeight(type) {
      let tableDom = this.$refs.tableContent;
      if (tableDom) {
        if (type == 'default') {
          if (this.screenWidth >= 1575) {
            tableDom.style.height = 'calc(100vh - 266px)'; // 原298,减少一行 36px
          } else {
            tableDom.style.height = 'calc(100vh - 266px)'; // 原268
          }
        } else if (type == 'init') {
          tableDom.style.height = 'calc(100vh - 210px)';
        } else {
          if (this.screenWidth >= 1575) {
            tableDom.style.height = 'calc(100vh - 318px)'; // 原368
          } else {
            tableDom.style.height = 'calc(100vh - 320px)'; // 原370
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

    handleSelectionChange1(val) {
      this.multipleSelection1 = val;
      this.idStrList = [];
      this.intClsList = [];
      this.multipleSelection1.forEach(item => {
        this.idStrList.push(item.idStr);
        this.intClsList.push(item.intCls);
      })
    },
    clearSelection() {
      this.multipleSelection1 = [];
      this.idStrList = [];
      this.intClsList = [];
      this.$refs.tableDataRef1.clearSelection();
    },
    // 排序
    handleSortChange(column) {
      if (column.order === 'descending') {
        this.fieldSort = column.prop;//  当前排序的字段
        this.sort = 1; // 降序
      } else {
        this.fieldSort = column.prop
        this.sort = 0; // 升序
      }
      this.homePagination.pageNo = 1;
      this.getList()
    },
    getList() {
      var that = this;
      that.homeLoading = true;

      this.tableData1 = []
      let params = {
        ...that.checkedConditionObj,
        fieldSort: that.fieldSort,
        sort: that.sort,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize,
        userIdStr: that.warehouseLoginInfoOffice.userId
      }
      getPlanningDirectionPage(params).then(res => {
        that.homeLoading = false;
        if (res.code == '00000') {
          that.tableData1 = res.data.records || [];
          that.tableData1.forEach(async item => {
            let intClsNameArr = [];
            item.intClsList && item.intClsList.forEach(int => {
              intClsNameArr.push(String(int).padStart(2, '0'))
            })
            item.intClsName = intClsNameArr.length > 0 ? intClsNameArr.join('/') + ' 类' : '';
          })
          that.homePagination.total = res.data.total;
        }
      })
    },
    handlePaginationChange(params) {
      this.homePagination = params;
      this.getList();
    },
    querySearchCondition() {
      let promiseArr = [
        sysDict({ dictType: "BRAND_CLASS" }), // 45大类
      ];
      Promise.all(promiseArr).then((res) => {
        if (res.length == 1) {
          this.cgList = res[0].data;
        }
      }, (err) => {
        console.log('筛选条件查询失败');
      });
    },
    async getBelongPortList() {
      this.belongPortList = []
      let res = await getDirectionBelongPortList({planningStatus: this.activeTab})
      if(res.code == '00000'){
        let data = res.data || [];
        data.forEach(item => {
          this.belongPortList.push({
            dictLabel: item.belongPort,
            dictValue: item.belongPort
          })
        })
        this.belongPortList.unshift({ dictValue: '', dictLabel: '--' })
        this.belongPortListOld = JSON.parse(JSON.stringify(this.belongPortList));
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
        }
      }
    },
    // 关闭当前筛选条件
    closeCheckCondition(type, curItem, isQueryCount) {
      this.$set(curItem, 'active', false);
      if (curItem.dictValue) {
        this.checkedConditionArr.splice(this.checkedConditionArr.findIndex(ele => ele.type == curItem.type && ele.dictValue == curItem.dictValue), 1);
      } else {
        this.checkedConditionArr.splice(this.checkedConditionArr.findIndex(ele => ele.type == curItem.type), 1);
      }


      if (type == 'dateRange') {
        this.dateType = '1';
        this.dateRange = null;
        this.checkedConditionObj.updateTimeStart = null;
        this.checkedConditionObj.updateTimeEnd = null;
      }
      if (type == 'name') {
        this.diyNameIpt = null;
        this.checkedConditionObj.name = null;
      }
      if (type == 'demand') {
        this.diyRequireIpt = null;
        this.checkedConditionObj.demand = null;
      }
      if (type == 'style') {
        this.diyStyleIpt = null;
        this.checkedConditionObj.style = null;
      }
      if (type == 'keywords') {
        this.diyKeywordsIpt = null;
        this.checkedConditionObj.keywords = null;
      }
      if (type == 'referenceCases') {
        this.diyReferenceCasesIpt = null;
        this.checkedConditionObj.referenceCases = null;
      }
      if (type == 'belongPort') {
        this.selBelongPortArr = null;
        this.checkedConditionObj.belongPort = this.selBelongPortArr;
        this.belongPortList.forEach(item => {
          this.$set(item, 'active', false);
        })
      }
      if (type == 'matchProposal') {
        this.diyMatchProposalIpt = null;
        this.checkedConditionObj.matchProposal = null;
      }
      if (type == 'source') {
        this.diySourceIpt = null;
        this.checkedConditionObj.source = null;
      }
      if (type == 'remark') {
        this.diyRemarkIpt = null;
        this.checkedConditionObj.remark = null;
      }

      if (type == '45types') {
        let intClsList = [];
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
            let obj = { dictLabel: item, dictValue: item, active: true }
          } else {
            let onj2 = { dictLabel: this.cgList.filter(cg => cg.dictValue == Number(item))[0].dictLabel, dictValue: Number(item), active: true };
            intClsList.push(Number(item));
          }
        })
        this.checkedConditionObj.intClsList = intClsList;
      }

      if (type == 'remarkFlag') {
        this.checkedConditionObj.remarkFlag = null
        this.remarkOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
      }


      this.$nextTick(() => {
        this.homePagination.pageNo = 1;
        this.getList()
      })
    },
    // 给已选条件添加条件
    setSearchCondition(type, item, isNice, isQueryCount, notQu) {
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
          this.checkedConditionArr.push({ dictLabel: item, type: type });
        }
      } else if (!isNice && CHECKED_CON_MAP.has(type)) {
        let findEditItem = CHECKED_CON_MAP.get(type);

        if (typeof item !== 'string') {
          let curFindIdx = this.checkedConditionArr.findIndex(ele => ele.type == findEditItem.type && ele.dictValue == findEditItem.dictValue);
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

            if ((type == 'bidPrice' || type == 'applicantNum' || type == 'applicantTransferNum' || type == 'brandTransferCount' || type == 'zrbzTotal') && fromCertain) {
              if (typeof findEditItem !== 'string') {
                this.$set(findEditItem, 'active', false);
              }
              this.$emit('deleteSearchCondition', type, item, 'noSearch');
            }
          }
          CHECKED_CON_MAP.set(type, item);
          this.checkedConditionArr.push({ dictLabel: item, type: type });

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
          this.homePagination.pageNo = 1;
          this.getList()
        }
      })
    },
    // 清除所有查询条件
    deletedAllSearchCondition(clearHis) {
      this.chosenGroupIds = []
      this.checkedConditionArr = [];

      this.checkedConditionObj.intClsList = [];
      this.checkedSmallType = [];
      this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0].resetChecked();

      this.dateType = '1';
      this.dateRange = null;
      this.checkedConditionObj.updateTimeStart = null;
      this.checkedConditionObj.updateTimeEnd = null;

      this.diyNameIpt = null;
      this.checkedConditionObj.name = null;
      this.diyRequireIpt = null;
      this.checkedConditionObj.demand = null;
      this.diyStyleIpt = null;
      this.checkedConditionObj.style = null;
      this.diyKeywordsIpt = null;
      this.checkedConditionObj.keywords = null;
      this.diyReferenceCasesIpt = null;
      this.checkedConditionObj.referenceCases = null;
      this.diyBelongPortIpt = null;
      this.checkedConditionObj.belongPort = null;
      this.diyMatchProposalIpt = null;
      this.checkedConditionObj.matchProposal = null;
      this.diySourceIpt = null;
      this.checkedConditionObj.source = null;
      this.diyRemarkIpt = null;
      this.checkedConditionObj.remark = null;

      this.selBelongPortArr =[];


      this.checkedConditionObj.remarkFlag = null
      this.remarkOpts.forEach(item => {
        this.$set(item, 'active', false);
      })

      this.colData1.forEach(col => {
        this.$set(col, 'curSelect', null);
      })

      this.checkedConditionObj.intClsList = [];


      this.$nextTick(() => {
        this.homePagination.pageNo = 1;
        if (clearHis != 1) {
          this.getList();
        }
      })
    },

    changeTypes(payload) {
      this.chosenGroupIds = []
      this.checkedSmallType = payload
      if (this.checkedConditionArr.length > 0) {
        this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != '45types');
      }
      let intClsList = [];
      this.checkedSmallType.forEach(item => {
        if (item.length > 3) {
          let obj = { dictLabel: item.substring(0, 2) + ' ' + item, dictValue: item, active: true }
        } else {
          let onj2 = { dictLabel: this.cgList.filter(cg => cg.dictValue == Number(item))[0].dictLabel, dictValue: Number(item), active: true };
          this.chosenGroupIds.push(onj2.dictValue)
          this.setSearchCondition('45types', onj2, true, 0, 1);
          intClsList.push(Number(item));
        }
      })
      this.checkedConditionObj.intClsList = intClsList;
      this.$nextTick(() => {
        this.homePagination.pageNo = 1;
        this.getList();
      })
    },
    changeCondition(type) {
      if (type == 'remarkFlag') {
        let str = this.remarkOpts.filter(ele => ele.dictValue == this.checkedConditionObj.remarkFlag)[0].dictLabel;
        if (this.checkedConditionObj.remarkFlag !== null) {
          let obj = { dictLabel: str, dictValue: this.checkedConditionObj.remarkFlag };
          this.setSearchCondition(type, obj);
        } else {
          this.handleCloseCon('remarkFlag');
        }
      }
    },

    showDatePopoverVisible() {
      this.datePopoverVisible = true;
    },
    hideDatePopoverVisible() {
      this.datePopoverVisible = false;
    },

    resetDate() {
      this.dateType = '1';
      this.dateRange = null;
    },
    confirmDate() {
      this.checkedConditionObj.updateTimeStart = null;
      this.checkedConditionObj.updateTimeEnd = null;
      if (this.dateRange) {
        if (this.dateType == '1') {
          this.checkedConditionObj.updateTimeStart = this.dateRange[0];
          this.checkedConditionObj.updateTimeEnd = this.dateRange[1];
          let obj = { dictLabel: `更新日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
          this.setSearchCondition('dateRange', obj);
        }
      } else {
        this.handleCloseCon('dateRange');
      }
      this.datePopoverVisible = false;
      this.$refs['datePopover'].doClose();
    },

    showDiyFilterPop(column) {

      var that = this;
      that.colData1.forEach(item => {
        if (column.prop == item.prop) {
          that.$set(item, 'showDiyFilter', true)
        } else {
          that.$set(item, 'showDiyFilter', false)
          that.$refs['diyPopover' + item.prop] && that.$refs['diyPopover' + item.prop].length > 0 && that.$refs['diyPopover' + item.prop].forEach(ppp => {
            ppp.doClose();
          });
        }
      })

      that.$nextTick(() => {
        that.$set(column, 'showDiyFilter', true)
      })
    },
    hideDiyFilterPop(column) {
      this.$set(column, 'showDiyFilter', false)
      this.$refs['diyPopover' + column.prop] && this.$refs['diyPopover' + column.prop].forEach(item => {
        item.doClose();
      })
    },
    resetDiyFilterPop(column) {
      if (column.prop == 'name') {
        this.diyNameIpt = '';
      } else if (column.prop == 'demand') {
        this.diyRequireIpt = '';
      } else if (column.prop == 'style') {
        this.diyStyleIpt = '';
      } else if (column.prop == 'keywords') {
        this.diyKeywordsIpt = '';
      } else if (column.prop == 'referenceCases') {
        this.diyReferenceCasesIpt = '';
      } else if (column.prop == 'belongPort') {
        this.diyBelongPortIpt = '';
      } else if (column.prop == 'matchProposal') {
        this.diyMatchProposalIpt = '';
      } else if (column.prop == 'source') {
        this.diySourceIpt = '';
      } else if (column.prop == 'remark') {
        this.diyRemarkIpt = '';
      }
    },
    confirmDiyFilterPop(column) {
      this.setHeaderIpt(column);
      this.hideDiyFilterPop(column);
    },
    setHeaderIpt(column) {
      if (column.prop == 'name') {
        this.checkedConditionObj.name = this.diyNameIpt || null;
        if (this.diyNameIpt) {
          let obj = { dictLabel: `产品服务: ${this.diyNameIpt}`, dictValue: this.diyNameIpt }
          this.setSearchCondition('name', obj);
        } else {
          this.handleCloseCon('name');
        }
      } else if (column.prop == 'demand') {
        this.checkedConditionObj.demand = this.diyRequireIpt || null;
        if (this.diyRequireIpt) {
          let obj = { dictLabel: `方向要求: ${this.diyRequireIpt}`, dictValue: this.diyRequireIpt }
          this.setSearchCondition('demand', obj);
        } else {
          this.handleCloseCon('demand');
        }
      } else if (column.prop == 'style') {
        this.checkedConditionObj.style = this.diyStyleIpt || null;
        if (this.diyStyleIpt) {
          let obj = { dictLabel: `方向风格: ${this.diyStyleIpt}`, dictValue: this.diyStyleIpt }
          this.setSearchCondition('style', obj);
        } else {
          this.handleCloseCon('style');
        }
      } else if (column.prop == 'keywords') {
        this.checkedConditionObj.keywords = this.diyKeywordsIpt || null;
        if (this.diyKeywordsIpt) {
          let obj = { dictLabel: `关键字词: ${this.diyKeywordsIpt}`, dictValue: this.diyKeywordsIpt }
          this.setSearchCondition('keywords', obj);
        } else {
          this.handleCloseCon('keywords');
        }
      } else if (column.prop == 'referenceCases') {
        this.checkedConditionObj.referenceCases = this.diyReferenceCasesIpt || null;
        if (this.diyReferenceCasesIpt) {
          let obj = { dictLabel: `参考案例: ${this.diyReferenceCasesIpt}`, dictValue: this.diyReferenceCasesIpt }
          this.setSearchCondition('referenceCases', obj);
        } else {
          this.handleCloseCon('referenceCases');
        }
      } else if (column.prop == 'matchProposal') {
        this.checkedConditionObj.matchProposal = this.diyMatchProposalIpt || null;
        if (this.diyMatchProposalIpt) {
          let obj = { dictLabel: `已匹配提案: ${this.diyMatchProposalIpt}`, dictValue: this.diyMatchProposalIpt }
          this.setSearchCondition('matchProposal', obj);
        } else {
          this.handleCloseCon('matchProposal');
        }
      } else if (column.prop == 'source') {
        this.checkedConditionObj.source = this.diySourceIpt || null;
        if (this.diySourceIpt) {
          let obj = { dictLabel: `来源: ${this.diySourceIpt}`, dictValue: this.diySourceIpt }
          this.setSearchCondition('source', obj);
        } else {
          this.handleCloseCon('source');
        }
      } else if (column.prop == 'remark') {
        this.checkedConditionObj.remark = this.diyRemarkIpt || null;
        if (this.diyRemarkIpt) {
          let obj = { dictLabel: `备注: ${this.diyRemarkIpt}`, dictValue: this.diyRemarkIpt }
          this.setSearchCondition('remark', obj);
        } else {
          this.handleCloseCon('remark');
        }
      }
    },
    delPortItem(item, index) {
      this.selBelongPortTmpList.splice(index, 1);
      this.selBelongPortArr.splice(this.selBelongPortArr.indexOf(item.dictValue), 1);
    },
    belongPorFilterMethod(query) {
      if (query) { //query存在
        this.belongPortList = this.belongPortListOld.filter((item) => {
          if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
            return true
          }
        })
      } else {
        this.belongPortList = this.belongPortListOld;
      }
    },
    resetDiyBelongPort() {
      this.selBelongPortArr = [];
    },
    confirmDiyBelongPortPop(column) {
      if (!this.selBelongPortArr) {
        this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'belongPort');
        this.checkedConditionObj.belongPort = null
        this.handleCloseCon('belongPort')
      } else {
        let belongPort = [];
        this.selBelongPortTmpList.forEach(item => {
          belongPort.push(item.dictLabel)
        })
        let obj = {
          dictLabel: `所属端口: ${belongPort.join(',')}`,
          dictValue: this.selBelongPortArr
        }
        this.setSearchCondition('belongPort', obj);
        this.checkedConditionObj.belongPort = this.selBelongPortArr
      }
      this.hideDiyFilterPop(column);
    },

    refreshWarehouseList() {
      this.homePagination.pageNo = 1;
      this.getList();
      this.getBelongPortList();
    },
    closeDialog(){
      this.showDirectionEditDiaVisible = false;
      this.editId = null;
      this.otherInfo = null;
      this.showProposalDiaVisible = false;
    },

    showBatchExportDia() {
      var that = this;
      if (this.idStrList.length == 0 || this.multipleSelection1.length == 0) {
        this.$message.warning('请选择要操作的数据');
        return
      }
      if (this.multipleSelection1.length > 100) {
        this.$message.warning('单次最多选择100条数据');
        return;
      }
      this.homeLoading = true;
      exportPlanningDirection({idStrList: this.idStrList}).then(res=>{
        this.homeLoading = false;
        if(res.code == '00000'){
          if(res.data && res.data.fileUrl){
            // 后端可能直接返回完整地址，只有相对路径才拼前缀
            let url = res.data.fileUrl.indexOf('http') > -1
              ? res.data.fileUrl
              : `https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/${res.data.fileUrl}`
            // 创建一个隐藏的<a>标签
            var link = document.createElement('a');
            link.style.display = 'none';
            document.body.appendChild(link);

            // 设置链接的下载地址
            link.href = url;

            // 指定下载文件的名称
            // link.download = 'filename';

            // 模拟用户点击链接来触发下载
            link.click();

            // 移除<a>标签
            document.body.removeChild(link);
            that.$nextTick(()=>{
              this.$message.success('导出成功，请查看浏览器下载内容');
            })
          }
        }
      })
    },

    showUpload() {
      this.showBatchUploadDiaVisible = true;
    },
    closeUploadDialog(payload) {
      this.showBatchUploadDiaVisible = false;
      if (payload == 'refresh') {
        this.homePagination.pageNo = 1;
        this.getList();
      }
    },
    openImportHistoryListDia(){
      this.showBatchUploadDiaVisible = false
      this.importHistoryListVisible = true
    },
    closeImpHisDialog(){
      this.importHistoryListVisible = false
    },
    showEdit(id=null){
      this.editId = id;
      this.showDirectionEditDiaVisible = true;
    },
    showProposalDia(item){
      if(item.keywords){
        this.otherInfo = {
          planningDirectionName: item.keywords,
          planningDirection: item.idStr || 'XZ',
          belongPort: item.belongPort || '',
        };
      } else {
        this.otherInfo = {
          planningDirectionName: '自主提案',
          planningDirection: 'XZ',
          belongPort: '',
        };
      }

      this.showProposalDiaVisible = true;
    },
  },
}
</script>

<style lang='scss' scoped>
@import '@/assets/scss/elementSelf.scss';

.planningDirection {
  background: #fff;
  font-family: MicrosoftYaHei !important;
  min-height: calc(100vh - 120px);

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
    }

    .iptType {
      width: 142px;

      &::v-deep .el-input__inner {
        font-size: 12px !important;
        height: 24px !important;
        line-height: 24px !important;
        border: none !important;
        padding-left: 0;
      }
    }
  }

  .main-content {
    margin-top: 10px;
    padding: 0 40px 10px;
    background: #fff;
    box-sizing: border-box;

    .ml40 {
      margin-left: 40px;
    }

    .toolBars {
      display: flex;
      justify-content: space-between;

      .toolBarsRight {
        display: flex;
        align-items: center;
      }

      .filterIconWra {
        margin-right: 10px;
        display: inline-block;
        width: 30px;
        height: 30px;
        line-height: 30px;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;

        .filterIcon {
          display: inline-block;
          width: 20px;
          height: 20px;
          background: url("@/assets/images/trademarkWarehouse/icon-filter.png") no-repeat center;
          background-size: 20px;
        }

        &:hover {
          border: 1px solid #ff7200;

          .filterIcon {
            display: inline-block;
            width: 20px;
            height: 20px;
            background: url("@/assets/images/trademarkWarehouse/icon-filter-active.png") no-repeat center;
            background-size: 20px;
          }
        }
      }

    }

    .table-content {
      font-size: $font-size-small;
      margin-top: 6px;

      .empty {
        text-align: center;

        // padding: 70px 0 120px;
        .no-data-img {
          width: 200px;
          height: 125px;
          margin: 0 auto;

          img {
            width: 100%
          }
        }
      }

      // margin-top: 14px;
      &::v-deep .el-table {
        font-size: $font-size-small;

        thead th {
          background-color: #ffffff;
        }

        .el-table__body-wrapper::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }

        .el-table__body-wrapper::-webkit-scrollbar-thumb {
          background-color: #E5E5E5;
          border-radius: 10px;
        }

        .el-table__body tr.current-row>td.el-table__cell {
          background-color: #ecf5ff !important;
        }

        .el-table__fixed-right,
        .el-table__fixed {
          height: auto !important;
          bottom: 12px !important;
        }
      }

      .colHeadPpText {
        display: flex;
        align-items: center;

        .searIcon {
          width: 14px;
          margin-left: 5px;
          cursor: pointer;
        }
      }

      .headerSelWra {
        &::v-deep .el-input__inner {
          border: none !important;
          font-weight: bold;
          color: #222222;
          padding-left: 0 !important;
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

      .colHeadPriceText {
        display: inline-block;

        .searIcon {
          width: 14px;
          cursor: pointer;
          position: relative;
          top: 2px;
        }
      }

      .imgItem {
        display: flex;
        width: 100px;
        height: 100px;
        align-items: center;
        cursor: pointer;

        img {
          width: 100%;
          height: 100%;
          max-height: 100px;
          max-width: 100px;
          object-fit: contain;
        }
      }

      .ellipsis {
        display: inline-block;
        width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .mulEllipsis {
        word-break: break-all;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
      }

      .normalPlainBtn {
        display: block;
        line-height: 22px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #FF7200;
        text-align: left;
        font-style: normal;
        text-decoration-line: underline;
        cursor: pointer;
      }

      .defaultPlainBtn {
        display: block;
        line-height: 22px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        text-align: left;
        font-style: normal;
        text-decoration-line: underline;
        cursor: pointer;
      }
    }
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
}

.checkboxGroupPopoverContent {
  padding: 10px;

  .info {
    font-size: 12px;
    font-family: MicrosoftYaHei;
    color: #999999;
    line-height: 32px;
  }

  .checkGroup {
    height: 350px;
    overflow: auto;

    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #E5E5E5;
      border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
      background-color: #fefefe;
    }

    .headerCheckbox {
      display: block !important;
      line-height: 28px;
    }

    .headerCheckboxGroup {
      &::v-deep .el-checkbox {
        display: block !important;
        line-height: 28px;
      }
    }
  }
}

.no-data-img img {
  position: fixed;
  left: calc(50% - 100px);
  width: 200px !important;
  height: 150px;
}
</style>
<style lang="scss">
.myOption .el-select-dropdown__wrap {
  background-color: #fff !important;
  max-height: 165px !important;
}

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

.diyFilterIptPopoverWrapper {
  width: 300px;
  height: 210px;

  .diyFilterIptCon {
    padding: 20px 20px 10px;
    height: 115px;

    .bdIptTypeSelect {
      margin-bottom: 10px;
      width: 170px;
    }

    .bdIptTypeWra {
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;

      .bdIptTypeItem {
        display: inline-block;
        width: 80px;
        height: 24px;
        background: #FFFFFF;
        border-radius: 1px;
        border: 1px solid #E4E4E4;
        line-height: 24px;
        text-align: center;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        cursor: pointer;

        &:hover {
          border: 1px solid #FFD3B0;
        }
      }

      .bdTypeAct {
        background: rgba(255, 114, 0, 0.1);
        border-radius: 1px;
        border: 1px solid #FFD3B0;
        color: #FF7200;
      }
    }

    .diyFilterIpt {
      width: 260px;
      margin-bottom: 5px;
    }
  }

  .footer {
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px;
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

.diyTmNamePopoverWrapper {
  width: 300px;

  .diyTmNameCon {
    padding: 20px 15px;

    .diyTit {
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #333;
      line-height: 26px;
    }

    .diyTmNameList {
      display: flex;
      flex-wrap: wrap;

      .numItem {
        width: 80px;
        height: 24px;
        line-height: 24px;
        background: #FFFFFF;
        border-radius: 2px;
        border: 1px solid #E4E4E4;
        margin-right: 8px;
        margin-bottom: 8px;
        text-align: center;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        cursor: pointer;

        &:hover {
          border: 1px solid #FF7200;
        }

        &:nth-child(3n) {
          margin-right: 0;
        }
      }

      .bid-band_active {
        background: rgba(255, 114, 0, 0.1);
        border-radius: 2px;
        border: 1px solid #FFD3B0;
        color: #FF7200;
      }
    }

    .diyNum {
      padding-right: 8px;
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #666666;
      line-height: 26px;

      .diyNumInputWra {
        border-radius: 1px;
        border: 1px solid #E4E4E4;
      }

      .diyNumInput {
        width: 74px;
        height: 28px;
        border: none !important;

        .el-input__inner {
          border: none !important;
          text-align: center;
        }
      }
    }
  }

  .footer {
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px;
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

.diySellPricePopoverWrapper {
  width: 24 0px;

  .diySellPriceCon {
    padding: 20px 15px;

    .iptPrice {
      display: flex;
      align-items: center;
      margin-bottom: 5px;

      .iptWr {
        width: 85px;
      }

      .sep {
        font-size: 12px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 400;
        color: #222222;
        margin: 0 5px;
      }
    }

    .priceDictLabel {
      height: 36px;
      line-height: 36px;
      background: #ffffff;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #222222;
      cursor: pointer;

      &:hover {
        background: #F6F6F6;
      }
    }

    .actPrice {
      color: #FF7200;
    }

  }

  .footer {
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px;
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

.diyMulPopoverWrapper {
  width: 24 0px;

  .diyMulCon {
    padding: 10px 0;
    max-height: 240px;
    overflow: auto;

    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #E5E5E5;
      border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
      background-color: #fefefe;
    }

    .nd {
      font-size: 12px;
      color: #DDDDDD;
      text-align: center;
    }

    .mulDictLabel {
      height: 36px;
      line-height: 36px;
      padding: 0 30px 0 20px;
      box-sizing: border-box;
      background: #ffffff;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #222222;
      cursor: pointer;
      // &:hover{
      //   background: #F6F6F6;
      // }
    }

    .mul_active {
      color: #FF7200;
      background-image: url('@/assets/images/trademarkWarehouse/icon-duihao.png');
      /* 替换为自定义图标的路径 */
      background-size: 20px;
      background-repeat: no-repeat;
      background-position: 136px;
    }
  }

  .footer {
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px;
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

.diyLnPopoverWrapper {
  width: 308px;
  min-height: 330px;

  .lnWra {
    padding: 20px 15px;

    .lnIptWr {
      width: 278px;

      &:v-deep .el-select-dropdown__wrap {
        max-height: 160px !important;
      }

      .icon-search {
        width: 14px;
        height: 14px;
        position: relative;
        top: 9px;
      }
    }
  }

  .footer {
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .txt {
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #999999;
    }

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

  .selectLnWra {
    margin-top: 5px;
    padding: 10px 15px;
    max-height: 165px;
    overflow: auto;
    box-sizing: border-box;

    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #E5E5E5;
      border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
      background-color: #fefefe;
    }
  }

  .selectLnCon {
    display: flex;
    flex-wrap: wrap;
    align-items: center;

    .selLnItem {
      width: 82px;
      height: 24px;
      line-height: 24px;
      background: #FFF7F1;
      border-radius: 2px;
      border: 1px solid #FFD0A9;
      margin-right: 8px;
      margin-bottom: 8px;
      text-align: center;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      font-weight: 400;
      color: #FF7200;

      padding: 0 6px;
      box-sizing: border-box;
      display: flex;
      align-items: center;

      &:nth-child(3n) {
        margin-right: 0;
      }

      .itm {
        display: inline-block;
        width: 60px;
        font-weight: 400;
        color: #FF7200;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      img {
        width: 8px;
        height: 8px;
        cursor: pointer;
      }
    }
  }

}

.dropdownTen .el-select-dropdown__wrap {
  max-height: 380px !important;
}

.el-select-dropdown {
  margin-top: 3px !important;
}

.diyFilterIptCon {
  .el-textarea__inner::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  .el-textarea__inner::-webkit-scrollbar-thumb {
    background-color: #E5E5E5;
    border-radius: 6px;
  }
}

.diyRegNoIptSty textarea {
  resize: none;
}

.labelNamesFooter {
  width: 100%;
  position: absolute;
  display: flex;
  bottom: 0;
  justify-content: space-evenly !important;
  box-sizing: border-box;
}

.diyTooltip {
  max-width: 300px !important;
  padding: 10px;
  box-sizing: border-box;
  background: #FFFFFF;
  line-height: 16px;
  box-shadow: 0px 0px 6px 2px rgba(12, 27, 50, 0.1);
}
</style>