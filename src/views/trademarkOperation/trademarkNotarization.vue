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
          <div class="associatSearch">
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :title="item.dictLabel" :label="item.dictLabel" :value="item.dictValue" style="width: 152px;"></el-option>
            </el-select>
            <span v-if="iptType==3">
              名称包含：<el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vagueA" class="seacBox" @keyup.enter.native="handleSelIpt()">
              </el-input>
              且 名称不含：<el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vagueB" class="seacBox" @keyup.enter.native="handleSelIpt()">
              </el-input>
            </span>
            <span v-else>
              <el-input size="small" placeholder="请输入关键内容，逗号分隔，回车即可搜索" v-model="vague" class="seacBox seacBoxOnly" @keyup.enter.native="handleSelIpt()"></el-input>
            </span>
            <div class="associatSearchIcon" @click="handleSelIpt()">
              <img src="@/assets/images/trademarkWarehouse/icon-search-white.png" class="searchBtn" alt="" />
            </div>
          </div>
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
              <span class="label">说明</span>
              <el-select v-model="checkedConditionObj.isRemark" @change="changeCondition('isRemark')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in describeOpts" :key="item.dictValue" :label="item.dictLabel"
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

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_operation_certification_export')" size="small"
            class="plainBtn" @click="showBatchExportDia()">批量导出</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_operation_certification_import')" size="small"
            class="plainBtn" @click="showUpload()">批量导入</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_operation_certification_allocation')" size="small"
            class="mainBtn" @click="showUpdate(2)">批量分配人员</el-button>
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
                  v-else-if="column.prop == 'sellerUserName' || column.prop == 'regNo' || column.prop == 'applicant' || column.prop == 'ownerUserName' || column.prop == 'assigneeUserName' || column.prop == 'deliveryUserName' || column.prop == 'remark' || column.prop == 'notarizationOffice' || column.prop == 'contactName' || column.prop == 'channel'">
                  <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                    :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyFilterIptPopoverWrapper">
                      <div class="diyFilterIptCon">
                        <el-input v-if="column.prop == 'sellerUserName'" v-model="diySellerUserNameIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'regNo'" v-model="diyRegNoIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'applicant'" v-model="diyApplicantIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'ownerUserName'" v-model="diyOwnerUserNameIpt"
                          class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'assigneeUserName'" v-model="diyAssigneeUserNameIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'deliveryUserName'" v-model="diyDeliveryUserNameIpt"
                          class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                        <!-- <el-input v-if="column.prop == 'notarizationPlatform'" v-model="diyNotarizationPlatformIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input> -->
                        <el-input v-if="column.prop == 'remark'" v-model="diyDescribeIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'notarizationOffice'" v-model="diyNotarizationOfficeIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'contactName'" v-model="diyContactNameIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>
                        <el-input v-if="column.prop == 'channel'" v-model="diyChannelIpt" class="diyFilterIpt"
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

                <div v-else-if="column.prop == 'notarizationPlatform'">
                  <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                    :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyLnPopoverWrapper" style="position: relative;">
                      <div class="lnWra">
                        <el-select v-model="diyNotarizationPlatformIpt" size="small" class="lnIptWr" multiple collapse-tags
                          filterable popper-class="myOption" :popper-append-to-body="true" placeholder="平台关键字"
                          :filter-method="NPFStrlnFilterMethod">
                          <el-option v-for="item in NPFOpts" :key="item.dictValue"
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
                          <span v-for="(sel,index) in NPFStrselTmpList" :key="sel.dictValue" class="selLnItem">
                            <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                            <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="NPFdelLnItem(sel,index)"
                              alt="" />
                          </span>
                        </div>
                      </div>
                      <div class="footer labelNamesFooter">
                        <span>
                          <span class="resetBtn" @click="NPFResetDiyLn(column)">重置</span>
                          <span class="confirmBtn" @click="NPFConfirmDiyLnPop(column)">确认</span>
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

                <div v-else-if="column.prop == 'labelNames'">
                  <el-popover
                    :ref="'diyPopover' + column.prop"
                    placement="bottom"
                    width="200"
                    :visible.sync="column.showDiyFilter"
                    @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyLnPopoverWrapper" style="position: relative;">
                      <div class="lnWra">
                        <el-select v-model="selLnArr" size="small" class="lnIptWr" multiple collapse-tags filterable popper-class="myOption"
                          :popper-append-to-body="true" placeholder="标签关键字" :filter-method="lnFilterMethod">
                          <el-option
                            v-for="item in labelNameOpts"
                            :key="item.dictValue"
                            :label="item.dictLabel"
                            :value="item.dictValue"
                            :title="item.dictLabel"
                            class="historyConditionOpt"
                            style="width: 278px;"
                          >
                          </el-option>
                        </el-select>
                      </div>
                      <div class="footer" style="padding-bottom: 0;">
                        <span class="txt">已选</span>
                      </div>
                      <div class="selectLnWra">
                        <div class="selectLnCon">
                          <span v-for="(sel,index) in selTmpList" :key="sel.dictValue" class="selLnItem">
                            <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                            <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)" alt="" />
                          </span>
                        </div>
                      </div>
                      <div class="footer labelNamesFooter">
                        <span>
                          <span class="resetBtn" @click="resetDiyLn(column)">重置</span>
                          <span class="confirmBtn" @click="confirmDiyLnPop(column)">确认</span>
                        </span>
                      </div>

                    </div>
                    <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                      {{ column.label }}
                      <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                    </span>
                  </el-popover>
                </div>

                <div v-else-if="column.prop == 'notarizationStatus'">
                  <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                    <el-option
                      v-for="item in notarizationStatusOpts"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    >
                    </el-option>
                  </el-select>
                </div>

                <div v-else style="display: inline-block;">{{ column.label }}</div>
              </template>

              <template slot-scope="scope">
                <div class="ellipsis" :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}</div>
              </template>
            </el-table-column>
          </template>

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

    <batch-upload-dia :show-visible="showBatchUploadDiaVisible" @closeUploadDialog="closeUploadDialog" @updateSuccess="refreshWarehouseList"></batch-upload-dia>
    <batchUpdateSubmitPerson :show-visible="showBatchUpdatePersonDiaVisible" :id-str-list="idStrList" @closeDialog="closeUploadDialog" @updateSuccess="refreshWarehouseList"></batchUpdateSubmitPerson>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';
import NiceTypeDialog from "./components/niceTypeDialog.vue";
import batchUploadDia from "./components/notarization/batchUploadDia.vue";
import batchUpdateSubmitPerson from './components/notarization/batchUpdateSubmitPerson.vue';

import { mapState } from 'vuex';

import { sysDict } from '@/apis/common/common';
import { getBaseLabelList } from '@/apis/trademarkWarehouse/trademarkWarehouse';
import { getBrandNotarizationPageList, brandNotarizationExport, getNotarizationPlatformList } from "@/apis/trademarkOperation/trademarkOperation";
let CHECKED_CON_MAP = new Map();
export default {
  name: '',
  components: {
    GPagination,
    NiceTypeDialog,
    batchUploadDia,
    batchUpdateSubmitPerson
  },
  data() {
    return {
      iptType: '1',
      iptTypeOptions: [{ dictValue: '1', dictLabel: '商标名包含' },{ dictValue: '2', dictLabel: '商标名不含' },{ dictValue: '3', dictLabel: '商标名包含且不含' }],
      vague: '',
      vagueA: '',
      vagueB: '',

      chosenGroupIds: [],
      importHistoryListVisible: false,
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
        hasBrandName: '',
        noHasBrandName: '',

        intCls: [],

        isRemark: null,

        submitStartTime: null,
        submitEndTime: null,

        sellerUserName: null,
        regNo: null,
        applicant: null,
        ownerUserName: null,
        deliveryStatus: null,
        notarizationStatus: null,

        assigneeUserName: null,
        deliveryUserName: null,
        notarizationPlatform: null,
        remark: null,
        notarizationOffice: null,
        contactName: null,
        channel: null,
      },

      fieldSort: null,
      sort: null,

      describeOpts: [
        { dictLabel: '全部', dictValue: null },
        { dictLabel: '有说明', dictValue: 1 },
        { dictLabel: '无说明', dictValue: 0 }
      ],


      datePopoverVisible: false,
      pickerOptions: this.pickerOptions,
      dateType: '1',
      dateTypeOpts: [{ dictValue: '1', dictLabel: '提交日期' }],
      dateRange: null,

      cgList: [],
      checkedSmallType: [],

      diySellerUserNameIpt: '',
      diyRegNoIpt: '',
      diyApplicantIpt: '',
      diyOwnerUserNameIpt: '',
      diyAssigneeUserNameIpt: '',
      diyDeliveryUserNameIpt: '',
      diyNotarizationPlatformIpt: '',
      diyDescribeIpt: '',
      diyNotarizationOfficeIpt: '',
      diyContactNameIpt: '',
      diyChannelIpt: '',

      colFilterVisible: false,
      colData1: [
        { label: '注册证号', prop: 'regNo', width: "120", isFixed: true, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '申请人', prop: 'applicant', width: "120", isFixed: true, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '商标类别', prop: 'intClsName', width: "100", isFixed: true, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '商标名称', prop: 'tmName', width: "110", isFixed: true, sortable: false, align: 'left', show: false },
        { label: '销售人员', prop: 'sellerUserName', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '提交时间', prop: 'submitTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
        { label: '持有人', prop: 'ownerUserName', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '受让人', prop: 'assigneeUserName', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '公证平台', prop: 'notarizationPlatform', width: "100", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '公证处', prop: 'notarizationOffice', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '对接人', prop: 'contactName', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '渠道', prop: 'channel', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },

        // { label: '所属标签', prop: 'labelNames', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },

        { label: '下证状态', prop: 'notarizationStatus', curSelect: null, width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '递交人员', prop: 'deliveryUserName', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '说明', prop: 'remark', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
      ],
      tableData1: [],
      multipleSelection1: [],
      colSelect1: [],
      colOptions1: [],
      disabledColArr: [ '商标类别'], // 禁用选择的列

      idStrList: [],
      intClsList: [],

      imgPrefix: 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/',
      toBaseUrl: "https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/",

      lnIptFilter: '',
      labelNameOpts: [],
      dcLabelNameOpts: [],
      selLnArr: [],
      selTmpList: [],
      getBaseLabelListFnThrot: false,

      notarizationStatusOpts: [
        { dictLabel: '下证状态 ', dictValue: null },
        { dictLabel: '未下证', dictValue: '未下证' },
        { dictLabel: '已下证', dictValue: '已下证' }
      ],

      showBatchUploadDiaVisible: false,
      showBatchUpdateStatusDiaVisible: false,
      showBatchUpdatePersonDiaVisible: false,

      screenWidth: '',
      screenHeight: '',

      NPFOpts:[],
      oldNPFOpts:[],
      NPFStrselTmpList:[],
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
                  this.setSearchContentHeight(220);
                } else {
                  this.setSearchContentHeight(220);
                }
              } else {
                this.setTableHeight('default');
                if (this.screenWidth >= 1575) {
                  this.setSearchContentHeight(150);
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
    selLnArr: {
      handler(newVal, oldVal) {
        this.selTmpList = [];
        if (newVal.length > 0) {
          newVal.forEach(val => {
            this.labelNameOpts.forEach(ln => {
              if (val == ln.dictValue) {
                this.selTmpList.push(ln);
              }
            })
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
            if (this.isOpen) {
              this.setTableHeight('default');
              if (this.screenWidth >= 1575) {
                this.setSearchContentHeight(150);
                // this.setSearchContentHeight(115);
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
              // this.setSearchContentHeight(115);
            } else {
              this.setSearchContentHeight(150);
            }
          } else {
            this.setTableHeight('init');
            this.setSearchContentHeight(60);
          }
        }
      }
    },
    diyNotarizationPlatformIpt: {
      handler(newVal, oldVal) {
        let departmentStr = [];
        this.NPFStrselTmpList = [];
        if (newVal && newVal.length > 0) {
          newVal.forEach(item => {
            this.NPFOpts.forEach(element => {
              if (item === element.dictValue) {
                departmentStr.push(element)
              }
            });
          })
          this.NPFStrselTmpList = departmentStr;
          this.$forceUpdate();
        }
      },
      deep: true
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

    this.NPFStrlnFilterMethod()
    this.getList();
    this.querySearchCondition();
    this.getBaseLabelListFn();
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
      let defaultFieldList = this.colData1.map(item => item.label);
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
            tableDom.style.height = 'calc(100vh - 300px)'; // 原298,减少一行 36px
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
      getBrandNotarizationPageList(params).then(res => {
        that.homeLoading = false;
        if (res.code == '00000') {
          that.tableData1 = res.data.records || [];
          that.homePagination.total = res.data.total;
        }
      })
    },
    handlePaginationChange(params) {
      this.homePagination = params;
      this.getList();
    },
    getBaseLabelListFn() {
      var that = this;
      that.labelNameOpts = [];
      let params = {
        pageNo: 1, pageSize: 999,
      }
      if (this.chosenGroupIds.length > 0) {
        let groupIds = [...new Set(this.chosenGroupIds)].map(element => {
          return Number(element) < 10 ? '0' + Number(element) : Number(element)
        })
        params['brandCategoryNum'] = groupIds.join(',')
        if (!this.getBaseLabelListFnThrot) {
          getBaseLabelList(params).then(res => {
            this.getBaseLabelListFnThrot = false
            if (res.code == '00000') {
              let arr = res.data.records;
              arr.forEach(item => {
                that.labelNameOpts.push({
                  dictLabel: item.name,
                  dictValue: item.idStr
                })
              })
              this.dcLabelNameOpts = JSON.parse(JSON.stringify(this.labelNameOpts))
            }

            //取消选择大类后，被取消的大类所属的标签也随之自动取消掉
            this.selLnArr = []
            let checkedConditionArr = [];
            this.checkedConditionArr.forEach(element => {
              if (element.type === "labelNames") {
                const match = this.labelNameOpts.find(item => item.dictLabel === element.dictLabel);
                if (match) {
                  checkedConditionArr.push(element);
                  this.selLnArr.push(match.dictValue)
                }
              } else {
                checkedConditionArr.push(element);
              }
            });
            this.checkedConditionArr = checkedConditionArr;
            this.checkedConditionObj.labelList = this.selLnArr;
          })
        }
        this.getBaseLabelListFnThrot = true
      } else {//最后一个大类清空后，删除所有标签
        let checkedConditionArr = [];
        this.checkedConditionArr.forEach(element => {
          if (element.type != "labelNames") {
            checkedConditionArr.push(element);
          }
        })
        this.checkedConditionArr = checkedConditionArr;
        this.checkedConditionObj.labelList = '';
      }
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
    handleSelIpt(){
        if(this.vague||this.vagueA||this.vagueB){
          this.vague = this.vague.replace(/，/g, ',');
          this.vagueA = this.vagueA.replace(/，/g, ',');
          this.vagueB = this.vagueB.replace(/，/g, ',');
          if(this.iptType==1){
            this.checkedConditionObj.hasBrandName = this.vague;
            this.checkedConditionObj.noHasBrandName = null;
          } else if(this.iptType==2){
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = this.vague;
          } else if(this.iptType==3){
            this.checkedConditionObj.hasBrandName = this.vagueA;
            this.checkedConditionObj.noHasBrandName = this.vagueB;
          } else if(this.iptType==4){
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = null;
          }
          let str = ''
          if(this.iptType == 3){
            str = '商标名称包含: ' + this.vagueA + ' 且 不包含: ' + this.vagueB;
          }else{
            let vagueArr = this.vague.split(',');
            let vagueStr = vagueArr.length > 2 ? vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr.length + '件' : vagueArr.join(',');
            str = this.iptTypeOptions.filter(ele => ele.dictValue == this.iptType)[0].dictLabel + ': ' + vagueStr;
          }
          let obj = {dictLabel: str, dictValue: this.iptType + ';' + this.vague};
          this.setSearchCondition('containVague', obj);
        } else {
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;

          this.handleCloseCon('containVague');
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

      if (type == 'containVague') {
          this.vague = "";
          this.vagueA = "";
          this.vagueB = "";
          this.iptType = '1';
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
        }


      if (type == 'dateRange') {
        this.dateType = '1';
        this.dateRange = null;
        this.checkedConditionObj.submitStartTime = null;
        this.checkedConditionObj.submitEndTime = null;
      }
      if (type == 'sellerUserName') {
        this.diySellerUserNameIpt = null;
        this.checkedConditionObj.sellerUserName = null;
      }
      if (type == 'regNo') {
        this.diyRegNoIpt = null;
        this.checkedConditionObj.regNo = null;
      }
      if (type == 'applicant') {
        this.diyApplicantIpt = null;
        this.checkedConditionObj.applicant = null;
      }
      if (type == 'ownerUserName') {
        this.diyOwnerUserNameIpt = null;
        this.checkedConditionObj.ownerUserName = null;
      }
      if (type == 'assigneeUserName') {
        this.diyAssigneeUserNameIpt = null;
        this.checkedConditionObj.assigneeUserName = null;
      }
      if (type == 'deliveryUserName') {
        this.diyDeliveryUserNameIpt = null;
        this.checkedConditionObj.deliveryUserName = null;
      }
      if (type == 'remark') {
        this.diyDescribeIpt = null;
        this.checkedConditionObj.remark = null;
      }
      if (type == 'notarizationOffice') {
        this.diyNotarizationOfficeIpt = null;
        this.checkedConditionObj.notarizationOffice = null;
      }
      if (type == 'contactName') {
        this.diyContactNameIpt = null;
        this.checkedConditionObj.contactName = null;
      }
      if (type == 'channel') {
        this.diyChannelIpt = null;
        this.checkedConditionObj.channel = null;
      }

      if (type == 'labelNames') {
        this.selLnArr = this.selLnArr.filter(item => item != curItem.dictValue);
        this.checkedConditionObj.labelList = this.selLnArr;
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
        this.checkedConditionObj.intCls = intClsList;
        this.getBaseLabelListFn();
      }

      if (type == 'notarizationStatus') {
        this.checkedConditionObj.notarizationStatus = null;
        this.colData1.forEach(col => {
          if (col.prop == type) {
            this.$set(col, 'curSelect', null);
          }
        })
      }

      if (type == 'notarizationPlatform') {
        // this.diyNotarizationPlatformIpt = null;
        // this.checkedConditionObj.notarizationPlatform = null;

        this.diyNotarizationPlatformIpt = [];
        this.checkedConditionObj.notarizationPlatform = null;
      }

      if (type == 'isRemark') {
        this.checkedConditionObj.isRemark = null
        this.describeOpts.forEach(item => {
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

      this.checkedConditionObj.intCls = [];
      this.checkedSmallType = [];
      this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0].resetChecked();

      this.vague = "";
      this.vagueA = "";
      this.vagueB = "";
      this.iptType = '1';
      this.checkedConditionObj.hasBrandName = null;
      this.checkedConditionObj.noHasBrandName = null;

      this.dateType = '1';
      this.dateRange = null;
      this.checkedConditionObj.submitStartTime = null;
      this.checkedConditionObj.submitEndTime = null;


      this.diySellerUserNameIpt = null;
      this.checkedConditionObj.sellerUserName = null;
      this.diyRegNoIpt = null;
      this.checkedConditionObj.regNo = null;
      this.diyApplicantIpt = null;
      this.checkedConditionObj.applicant = null;
      this.diyOwnerUserNameIpt = null;
      this.checkedConditionObj.ownerUserName = null;
      this.diyAssigneeUserNameIpt = null;
      this.checkedConditionObj.assigneeUserName = null;
      this.diyDeliveryUserNameIpt = null;
      this.checkedConditionObj.deliveryUserName = null;
      this.diyNotarizationPlatformIpt = null;
      this.checkedConditionObj.notarizationPlatform = null;
      this.diyDescribeIpt = null;
      this.checkedConditionObj.remark = null;
      this.diyNotarizationOfficeIpt = null;
      this.checkedConditionObj.notarizationOffice = null;
      this.diyContactNameIpt = null;
      this.checkedConditionObj.contactName = null;
      this.diyChannelIpt = null;
      this.checkedConditionObj.channel = null;
      this.checkedConditionObj.notarizationStatus = null;



      this.checkedConditionObj.isRemark = null
      this.describeOpts.forEach(item => {
        this.$set(item, 'active', false);
      })

      this.colData1.forEach(col => {
        this.$set(col, 'curSelect', null);
      })

      this.checkedConditionObj.intCls = [];

      this.lnIptFilter = '';
      this.selLnArr = [];
      this.checkedConditionObj.labelList = null;
      this.labelNameOpts.forEach(item => {
        this.$set(item, 'active', false);
      })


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
      this.checkedConditionObj.intCls = intClsList;
      this.$nextTick(() => {
        this.getBaseLabelListFn();
        this.homePagination.pageNo = 1;
        this.getList();
      })
    },
    changeCondition(type) {
      if (type == 'isRemark') {
        let str = this.describeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.isRemark)[0].dictLabel;
        if (this.checkedConditionObj.isRemark !== null) {
          let obj = { dictLabel: str, dictValue: this.checkedConditionObj.isRemark };
          this.setSearchCondition(type, obj);
        } else {
          this.handleCloseCon('isRemark');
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
      this.checkedConditionObj.submitStartTime = null;
      this.checkedConditionObj.submitEndTime = null;
      if (this.dateRange) {
        if (this.dateType == '1') {
          this.checkedConditionObj.submitStartTime = this.dateRange[0];
          this.checkedConditionObj.submitEndTime = this.dateRange[1];
          let obj = { dictLabel: `提交日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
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

      if (column.prop == 'labelNames') {
        that.getBaseLabelListFn();
      }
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
      if (column.prop == 'sellerUserName') {
        this.diySellerUserNameIpt = '';
      } else if (column.prop == 'regNo') {
        this.diyRegNoIpt = '';
      } else if (column.prop == 'applicant') {
        this.diyApplicantIpt = '';
      } else if (column.prop == 'ownerUserName') {
        this.diyOwnerUserNameIpt = '';
      } else if (column.prop == 'assigneeUserName') {
        this.diyAssigneeUserNameIpt = '';
      } else if (column.prop == 'deliveryUserName') {
        this.diyDeliveryUserNameIpt = '';
      } else if (column.prop == 'notarizationPlatform') {
        this.diyNotarizationPlatformIpt = '';
      } else if (column.prop == 'remark') {
        this.diyDescribeIpt = '';
      } else if (column.prop == 'notarizationOffice') {
        this.diyNotarizationOfficeIpt = '';
      } else if (column.prop == 'contactName') {
        this.diyContactNameIpt = '';
      } else if (column.prop == 'channel') {
        this.diyChannelIpt = '';
      }


    },
    confirmDiyFilterPop(column) {
      this.setHeaderIpt(column);
      this.hideDiyFilterPop(column);
    },

    changeHeaderSel(evt, column) {
      if (column.prop == 'notarizationStatus') {
        this.checkedConditionObj.notarizationStatus = evt;
        if (evt == null) {
          this.handleCloseCon('notarizationStatus');
        } else {
          let str = this.notarizationStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          let obj = { dictLabel: `下证状态: ${str}`, dictValue: column.curSelect }
          this.setSearchCondition('notarizationStatus', obj);
        }
      }
    },

    lnFilterMethod(query) {
      if (query) { //query存在
        this.labelNameOpts = this.dcLabelNameOpts.filter((item) => {
          if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
            return true
          }
        })
      } else {
        this.labelNameOpts = this.dcLabelNameOpts;
      }
    },
    delLnItem(item, index) {
      this.selTmpList.splice(index, 1);
      this.selLnArr.splice(this.selLnArr.indexOf(item.dictValue), 1);
    },
    resetDiyLn() {
      this.selLnArr = [];
    },
    confirmDiyLnPop(column) {
      if (this.checkedConditionArr.length > 0) {
        this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'labelNames');
      }
      this.selTmpList.forEach(item => {
        this.$set(item, 'active', true);
        this.setSearchCondition('labelNames', item, true, 0, 1);
      })

      this.checkedConditionObj.labelList = this.selLnArr;
      this.$nextTick(() => {
        this.hideDiyFilterPop(column);
        this.homePagination.pageNo = 1;
        this.getList();
      })
      this.labelNameOptsSave = this.labelNameOpts.filter(element => element.active)
    },


    setHeaderIpt(column) {
      if (column.prop == 'sellerUserName') {
        this.checkedConditionObj.sellerUserName = this.diySellerUserNameIpt || null;
        if (this.diySellerUserNameIpt) {
          let obj = { dictLabel: `销售人员: ${this.diySellerUserNameIpt}`, dictValue: this.diySellerUserNameIpt }
          this.setSearchCondition('sellerUserName', obj);
        } else {
          this.handleCloseCon('sellerUserName');
        }
      } else if (column.prop == 'regNo') {
        this.checkedConditionObj.regNo = this.diyRegNoIpt || null;
        if (this.diyRegNoIpt) {
          let obj = { dictLabel: `注册证号: ${this.diyRegNoIpt}`, dictValue: this.diyRegNoIpt }
          this.setSearchCondition('regNo', obj);
        } else {
          this.handleCloseCon('regNo');
        }
      } else if (column.prop == 'applicant') {
        this.checkedConditionObj.applicant = this.diyApplicantIpt || null;
        if (this.diyApplicantIpt) {
          let obj = { dictLabel: `申请人: ${this.diyApplicantIpt}`, dictValue: this.diyApplicantIpt }
          this.setSearchCondition('applicant', obj);
        } else {
          this.handleCloseCon('applicant');
        }
      } else if (column.prop == 'ownerUserName') {
        this.checkedConditionObj.ownerUserName = this.diyOwnerUserNameIpt || null;
        if (this.diyOwnerUserNameIpt) {
          let obj = { dictLabel: `持有人: ${this.diyOwnerUserNameIpt}`, dictValue: this.diyOwnerUserNameIpt }
          this.setSearchCondition('ownerUserName', obj);
        } else {
          this.handleCloseCon('ownerUserName');
        }
      } else if (column.prop == 'assigneeUserName') {
        this.checkedConditionObj.assigneeUserName = this.diyAssigneeUserNameIpt || null;
        if (this.diyAssigneeUserNameIpt) {
          let obj = { dictLabel: `受让人: ${this.diyAssigneeUserNameIpt}`, dictValue: this.diyAssigneeUserNameIpt }
          this.setSearchCondition('assigneeUserName', obj);
        } else {
          this.handleCloseCon('assigneeUserName');
        }
      } else if (column.prop == 'deliveryUserName') {
        this.checkedConditionObj.deliveryUserName = this.diyDeliveryUserNameIpt || null;
        if (this.diyDeliveryUserNameIpt) {
          let obj = { dictLabel: `递交人员: ${this.diyDeliveryUserNameIpt}`, dictValue: this.diyDeliveryUserNameIpt }
          this.setSearchCondition('deliveryUserName', obj);
        } else {
          this.handleCloseCon('deliveryUserName');
        }
      } else if (column.prop == 'notarizationPlatform') {
        this.checkedConditionObj.notarizationPlatform = this.diyNotarizationPlatformIpt || null;
        if (this.diyNotarizationPlatformIpt) {
          let obj = { dictLabel: `公证平台: ${this.diyNotarizationPlatformIpt}`, dictValue: this.diyNotarizationPlatformIpt }
          this.setSearchCondition('notarizationPlatform', obj);
        } else {
          this.handleCloseCon('notarizationPlatform');
        }
      } else if (column.prop == 'remark') {
        this.checkedConditionObj.remark = this.diyDescribeIpt || null;
        if (this.diyDescribeIpt) {
          let obj = { dictLabel: `说明: ${this.diyDescribeIpt}`, dictValue: this.diyDescribeIpt }
          this.setSearchCondition('remark', obj);
        } else {
          this.handleCloseCon('remark');
        }
      } else if (column.prop == 'notarizationOffice') {
        this.checkedConditionObj.notarizationOffice = this.diyNotarizationOfficeIpt || null;
        if (this.diyNotarizationOfficeIpt) {
          let obj = { dictLabel: `公证处: ${this.diyNotarizationOfficeIpt}`, dictValue: this.diyNotarizationOfficeIpt }
          this.setSearchCondition('notarizationOffice', obj);
        } else {
          this.handleCloseCon('notarizationOffice');
        }
      } else if (column.prop == 'contactName') {
        this.checkedConditionObj.contactName = this.diyContactNameIpt || null;
        if (this.diyContactNameIpt) {
          let obj = { dictLabel: `对接人: ${this.diyContactNameIpt}`, dictValue: this.diyContactNameIpt }
          this.setSearchCondition('contactName', obj);
        } else {
          this.handleCloseCon('contactName');
        }
      } else if (column.prop == 'channel') {
        this.checkedConditionObj.channel = this.diyChannelIpt || null;
        if (this.diyChannelIpt) {
          let obj = { dictLabel: `渠道: ${this.diyChannelIpt}`, dictValue: this.diyChannelIpt }
          this.setSearchCondition('channel', obj);
        } else {
          this.handleCloseCon('channel');
        }
      }
    },

    refreshWarehouseList() {
      this.clearSelection();
      this.homePagination.pageNo = 1;
      this.getList();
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
      brandNotarizationExport({ ids: this.idStrList }).then(res => {
        this.homeLoading = false;
        if (res.code == '00000') {
          if (res.data) {
            // 后端可能直接返回完整地址，只有相对路径才拼前缀
            let url = res.data.indexOf('http') > -1
              ? res.data
              : `https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/${res.data}`
            // 创建一个隐藏的<a>标签
            var link = document.createElement('a');
            link.style.display = 'none';
            document.body.appendChild(link);
            link.href = url;
            link.click();
            document.body.removeChild(link);
            that.$nextTick(() => {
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
      this.showBatchUpdateStatusDiaVisible = false;
      this.showBatchUpdatePersonDiaVisible = false;
      if (payload == 'refresh') {
        this.homePagination.pageNo = 1;
        this.getList();
      }
    },
    showUpdate(type){
      if (this.idStrList.length == 0 || this.multipleSelection1.length == 0) {
        this.$message.warning('请选择要操作的数据');
        return;
      }
      if(type == 1){
        this.showBatchUpdateStatusDiaVisible = true;
      } else if(type == 2){
        this.showBatchUpdatePersonDiaVisible = true;
      }
    },
    NPFStrlnFilterMethod(query) {
      this.homeLoading = true;
      getNotarizationPlatformList({
        pageNo:1,
        pageSize:999,
        notarizationPlatform: query
      }).then(res => {
        this.homeLoading = false;
        if (res.code == '00000') {
          this.NPFOpts = []
          this.oldNPFOpts = []
          if (res.data.records.length > 0) {
            res.data.records.forEach(element => {
              if(element.notarizationPlatform!=''){
                this.NPFOpts.push({
                  dictValue: element.notarizationPlatform,
                  dictLabel: element.notarizationPlatform
                })
              }
            });
            this.oldNPFOpts = [...this.NPFOpts]
            this.$forceUpdate()
          }
        }
      })
    },
    NPFdelLnItem(item, index) {
      this.NPFStrselTmpList.splice(index, 1);
      this.diyNotarizationPlatformIpt.splice(this.diyNotarizationPlatformIpt.indexOf(item.dictValue), 1);
    },
    NPFResetDiyLn() {
      this.diyNotarizationPlatformIpt = [];
    },
    NPFConfirmDiyLnPop(column) {
      if (this.diyNotarizationPlatformIpt.length == 0) {
        this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'notarizationPlatform');
        this.checkedConditionObj.notarizationPlatform = null
        this.$nextTick(() => {
          this.hideDiyFilterPop(column);
          this.homePagination.pageNo = 1;
          this.getList();
        })
      } else {
        let NPFArr = [];
        this.NPFStrselTmpList.forEach(item => {
          NPFArr.push(item.dictLabel)
        })
        let obj = {
          dictLabel: `公证平台: ${NPFArr.join(',')}`,
          dictValue: this.diyNotarizationPlatformIpt
        }
        this.setSearchCondition('notarizationPlatform', obj);
        this.checkedConditionObj.notarizationPlatform = this.diyNotarizationPlatformIpt.join(',')
      }
      this.hideDiyFilterPop(column);
    },
  },
}
</script>

<style lang='scss' scoped>
@import "@/assets/scss/elementSelf.scss";

.planningDirection {
  background: #fff;
  font-family: MicrosoftYaHei !important;
  min-height: calc(100vh - 120px);

  .defaultBtn {
    color: #333;
    border-color: #cccccc;
    background-color: #ffffff;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;

    &:hover {
      color: #ff7200;
      border-color: #ff7200;
      background-color: #ffffff;
    }
  }

  .plainBtn {
    color: #ff7200;
    border-color: #ff7200;
    background-color: #ffffff;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;

    &:hover {
      color: #ff7200;
      border-color: #ff7200;
      background-color: #fff1e6;
    }
  }

  .normalBtn {
    color: #ff7200;
    border-color: #ff7200;
    background-color: #fff1e6;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;

    &:hover {
      color: #ffffff;
      border-color: #ff7200;
      background-color: #ff7200;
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
          content: "";
        }

        transform: rotate(0deg);
        background-image: url("@/assets/images/trademarkWarehouse/icon-huang-zhengsanjiao.png");
        /* 替换为自定义图标的路径 */
        background-size: 10px;
        background-repeat: no-repeat;
        background-position: center;
      }

      &:hover {
        color: #ff7200;
        border-color: #ff7200;
        background-color: #fff1e6;

        .el-icon-arrow-down {
          transform: rotate(180deg);
        }
      }
    }
  }

  .mainBtn {
    color: #ffffff;
    border-color: #ff7200;
    background-color: #ff7200;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;

    &:hover {
      color: #ffffff;
      border-color: #ff7200;
      background-color: #ff7200;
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
            border: 1px solid #ffd0a9;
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
            color: #ff7200;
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
          color: #ff7200;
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
      background: #fafafa;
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
              content: "";
            }

            background-image: url("@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png");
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
          border: 1px solid #dddddd;

          &::v-deep .el-input-group__prepend {
            background-color: #fff;
            border: none !important;
            // border-right: none !important;
            // &::v-deep .el-input__inner{
            //   border-right: none !important;
            // }
          }

          &::v-deep .el-input-group__prepend div.el-select .el-input__inner,
          &::v-deep
            .el-input-group__prepend
            div.el-select:hover
            .el-input__inner {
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
            border: 1px solid #dddddd;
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
          border: 1px solid #dddddd;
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
                content: "";
              }

              background-image: url("@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png");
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
            border: 1px solid #ff7200;
          }
        }

        .actPopText {
          color: #ff7200;
          // border: 1px solid #FF7200;
        }
      }
      .associatSearch {
        border: 1px solid #dddddd;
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
          background: #ff9900;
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
          background: #ff9900;
          border-radius: 2px;
          position: absolute;
          right: -140px;
          top: -1px;
          font-weight: 400;
          font-size: 13px;
          color: #ffffff;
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
          background: #ff7200;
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
        border: 1px solid #cccccc;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;

        .filterIcon {
          display: inline-block;
          width: 20px;
          height: 20px;
          background: url("@/assets/images/trademarkWarehouse/icon-filter.png")
            no-repeat center;
          background-size: 20px;
        }

        &:hover {
          border: 1px solid #ff7200;

          .filterIcon {
            display: inline-block;
            width: 20px;
            height: 20px;
            background: url("@/assets/images/trademarkWarehouse/icon-filter-active.png")
              no-repeat center;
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
            width: 100%;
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
          background-color: #e5e5e5;
          border-radius: 10px;
        }

        .el-table__body tr.current-row > td.el-table__cell {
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
            content: "";
          }

          background-image: url("@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png");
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
        color: #ff7200;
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
    background: #ffffff;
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
        background: #ffffff;
        border-radius: 2px;
        border: 1px solid #d9d9d9;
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
      background-color: #e5e5e5;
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
        background: #ffffff;
        border-radius: 1px;
        border: 1px solid #e4e4e4;
        line-height: 24px;
        text-align: center;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        cursor: pointer;

        &:hover {
          border: 1px solid #ffd3b0;
        }
      }

      .bdTypeAct {
        background: rgba(255, 114, 0, 0.1);
        border-radius: 1px;
        border: 1px solid #ffd3b0;
        color: #ff7200;
      }
    }

    .diyFilterIpt {
      width: 260px;
      margin-bottom: 5px;
    }
  }

  .footer {
    border-top: 1px solid #e5e5e5;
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
        background: #ffffff;
        border-radius: 2px;
        border: 1px solid #e4e4e4;
        margin-right: 8px;
        margin-bottom: 8px;
        text-align: center;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        cursor: pointer;

        &:hover {
          border: 1px solid #ff7200;
        }

        &:nth-child(3n) {
          margin-right: 0;
        }
      }

      .bid-band_active {
        background: rgba(255, 114, 0, 0.1);
        border-radius: 2px;
        border: 1px solid #ffd3b0;
        color: #ff7200;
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
        border: 1px solid #e4e4e4;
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
    border-top: 1px solid #e5e5e5;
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
        background: #f6f6f6;
      }
    }

    .actPrice {
      color: #ff7200;
    }
  }

  .footer {
    border-top: 1px solid #e5e5e5;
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
      background-color: #e5e5e5;
      border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
      background-color: #fefefe;
    }

    .nd {
      font-size: 12px;
      color: #dddddd;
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
      color: #ff7200;
      background-image: url("@/assets/images/trademarkWarehouse/icon-duihao.png");
      /* 替换为自定义图标的路径 */
      background-size: 20px;
      background-repeat: no-repeat;
      background-position: 136px;
    }
  }

  .footer {
    border-top: 1px solid #e5e5e5;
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
    border-top: 1px solid #e5e5e5;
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
      background-color: #e5e5e5;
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
      background: #fff7f1;
      border-radius: 2px;
      border: 1px solid #ffd0a9;
      margin-right: 8px;
      margin-bottom: 8px;
      text-align: center;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      font-weight: 400;
      color: #ff7200;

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
        color: #ff7200;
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
    background-color: #e5e5e5;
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
  background: #ffffff;
  line-height: 16px;
  box-shadow: 0px 0px 6px 2px rgba(12, 27, 50, 0.1);
}
</style>