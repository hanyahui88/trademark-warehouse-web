<template>
  <div v-loading="homeLoading" class="consultMag">
    <div class="searchCondition" ref="searchContent">
      <div class="condition-wrapper" ref="conWrapper">
        <div class="mainCondition">
          <el-input size="small" placeholder="请输入关键内容，多个请用逗号分隔，回车即可搜索" v-model="vague" class="vagueIpt mixIpt" @keyup.enter.native="changeCondition('vague')">
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :title="item.dictLabel" :label="item.dictLabel" :value="item.dictValue" style="width: 120px;"></el-option>
            </el-select>
            <img src="@/assets/images/trademarkWarehouse/icon-search-active.png" slot="append" class="searchBtn" alt="" @click="changeCondition('vague')" />
          </el-input>

          <div class="consultDateWra">
            <span class="label">咨询时间：</span>
            <el-date-picker
              v-model="consultDate"
              class="datePicker"
              type="daterange"
              :picker-options="pickerOptions"
              size="small"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              @change="changeCondition('consultDate')"
            >
            </el-date-picker>
          </div>

          <div class="prependSelect intClsWra">
            <span class="label">商标类别</span>
            <el-popover
              ref="intClsPopover"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="intClsPopoverVisible"
              @show="showClsPopoverVisible"
              @hide="hideClsPopoverVisible">
              <div class="popoverWrapper">
                <div>
                  <div class="form-info">
                    <ul class="nice-classify">
                      <li v-for="(item, index) in intClsListCy" :key="item.id" :class="{ 'active': item.active }"
                        @click.stop="clickActive(item, index)">
                        <span>{{ item.fullName }}</span>
                      </li>
                    </ul>
                    <div class="btn-wrapper">
                      <div style="margin-bottom: 20px;" class="btn cancel" @click="resetCls()">重 置</div>
                      <div style="margin-bottom: 20px;margin-right: 20px;" class="btn" @click="changeCondition('intCls')">确 认</div>
                    </div>
                  </div>
                </div>
              </div>
              <span slot="reference" class="brandType" @click="intClsPopoverVisible = true " :title="checkedSmallType.length ? checkedSmallType.join(',') : ''">
                {{ checkedSmallType.length ? checkedSmallType.join(',') : '请选择' }}
                <i :class="checkedSmallType.length ? 'el-icon-arrow-down' : ''" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>

          <div class="checkboxWra">
            <el-checkbox v-model="checkedConditionObj.isFollow" class="followCheck" @change="changeCondition('isFollow')">今日待跟进</el-checkbox>
          </div>

          <div class="slide">
            <el-tooltip class="item" effect="dark" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()" :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')" alt="" />
            </el-tooltip>
          </div>
        </div>
        <div class="mainCondition">
          <div class="prependSelect">
            <span class="label">咨询阶段</span>
            <el-select v-model="checkedConditionObj.consultStatus" @change="changeCondition('consultStatus')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in consultStatusOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">来源</span>
            <el-select v-model="checkedConditionObj.contactSource" @change="changeCondition('contactSource')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in contactSourceOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">主体性质</span>
            <el-select v-model="checkedConditionObj.subjectNature" @change="changeCondition('subjectNature')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in subjectNatureOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>

          <div class="prependSelect departWra">
            <span class="label">所属部门</span>
            <el-popover
              ref="departPopover"
              placement="bottom-end"
              width="200"
              content=""
              :visible.sync="departPopoverVisible"
              @show="showDepartPopoverVisible"
              @hide="hideDepartPopoverVisible">
              <div class="departPopoverWrapper">
                <div class="departWra">
                  <el-tree class="tree" :data="departmentList" show-checkbox :props="defaultProps" node-key="idStr" :default-checked-keys="checkedDepart"
                    ref="departTree" highlight-current default-expand-all :expand-on-click-node="false" @check-change="handleDepartChange">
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
                  <div class="confirmBtn" @click="confirmDepart()">确 认</div>
                </div>
              </div>
              <span slot="reference" class="brandType" @click="departPopoverVisible = true, checkedDepart = checkedConditionObj.department" :title="checkedConditionObj.department.length ? checkedConditionObj.department.join(',') : ''">
                {{ checkedConditionObj.department.length ? `已选 ${checkedConditionObj.department.length} 个` : '请选择' }}
                <i :class="checkedConditionObj.department.length ? 'el-icon-arrow-down' : ''" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>


          <div class="prependSelect">
            <span class="label">购买意向</span>
            <el-select v-model="checkedConditionObj.purchaseIntention" @change="changeCondition('purchaseIntention')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in purchaseIntentionOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">业务员</span>
            <el-select v-model="checkedConditionObj.salesman" @change="changeCondition('salesman')" placeholder="请选择" size="small" style="width: 130px;" class="selectWra">
              <el-option v-for="item in salesmanList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div class="contentWrapper">
      <div v-if="activeTab=='all'" class="allContentWrapper">
        <div class="toolBar">
          <div class="toolBarLeft">
            <span v-for="(item, index) in tabList" :key="index" :class="{ activeTab: activeTab == item.type }" class="tabItem" @click="changeTab(item)">{{ item.name }}</span>
          </div>
          <div class="toolBarRight">
            <!-- v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_import_picture')" -->
            <el-button size="small" class="plainBtn" @click="showUpload('image')">导出咨询</el-button>
            <el-button size="small" class="mainBtn" @click="toNineGrid()">生成合同</el-button>
            <el-button size="small" class="mainBtn" @click="toNineGrid()"><img src="@/assets/images/tradeMarkSales/icon-add-fff.png" alt="" style="width: 12px;margin-right: 4px;" /> 录入咨询</el-button>
          </div>
        </div>
        <div class="tableContentWrapper" ref="tableContent">
          <el-table :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row
            @selection-change="handleSelectionChange1">
            <el-table-column type="selection" width="50" align="center"></el-table-column>
            <el-table-column prop="consultTime" show-overflow-tooltip label="咨询时间" min-width="14%">
              <template slot-scope="scope">
                <p>{{ scope.row.consultTime }} 类</p>
                <span v-if="scope.row.followState==1" class="dgjStatus">待跟进</span>
                <span v-if="scope.row.followState==2" class="ygjStatus">已跟进</span>
              </template>
            </el-table-column>
            <el-table-column prop="brandInfo" label="咨询商标" min-width="10%">
              <template slot-scope="scope">
                <p class="ellipsis" :title="scope.row.tmName">{{ scope.row.tmName }}</p>
                <p>{{ scope.row.intCls }} 类</p>
              </template>
            </el-table-column>
            <el-table-column prop="consultInfo" label="咨询方" min-width="20%">
              <template slot-scope="scope">
                <div class="consultInfo">
                  <div class="ellipsis" :title="scope.row.consultCompany">{{ scope.row.consultCompany }}</div>
                  <div class="tagInfo">
                    <span v-if="scope.row.companyFlag" class="companyFlag">{{ scope.row.companyFlag }}</span>
                    <el-tooltip class="item" effect="light" placement="right">
                      <div slot="content">
                        <div class="contactsInfo">
                          <div class="infoLine">
                            <div class="contactsInfo-title">联系人：</div>
                            <div class="contactsInfo-content">{{scope.row.consultCompany}}</div>
                          </div>
                          <div class="infoLine">
                            <div class="contactsInfo-title">微信号：</div>
                            <div class="contactsInfo-content">18843990099</div>
                          </div>
                          <div class="infoLine">
                            <div class="contactsInfo-title">咨询内容：</div>
                            <div class="contactsInfo-content">内容内容内容内容内容内容内容内容内容内容内容内容内容</div>
                          </div>
                        </div>
                      </div>
                      <div class="custom-div consultName">{{ scope.row.consultName }}</div>
                    </el-tooltip>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="propertyName" label="主体性质" min-width="8%"></el-table-column>
            <el-table-column prop="consultStageName" label="咨询阶段" min-width="8%">
              <template slot-scope="scope">
                <span>{{ scope.row.consultStageName }}</span>
                <span v-if="scope.row.consultDay > 0"> - {{ scope.row.consultDay }} 天</span>
              </template>
            </el-table-column>
            <el-table-column prop="sellPrice" label="报价(元)" min-width="8%"></el-table-column>
            <el-table-column prop="buyIdeaName" label="购买意向" min-width="8%"></el-table-column>
            <el-table-column prop="userName" label="业务员" min-width="8%"></el-table-column>
            <el-table-column prop="brandInfo" label="最新跟进" min-width="12%">
              <template slot-scope="scope">
                <template v-if="scope.row.followPlanList.length == 0 && scope.row.followFeedbackList.length == 0">--</template>
                <div v-else class="flex">
                  <el-tooltip class="item" effect="light" trigger="click" placement="bottom">
                    <div slot="content">
                      <div class="consultPlanWra">
                        <div class="consultPlanTitle">最新跟进：</div>
                        <div class="consultPlanItem" v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0">
                          <div class="plWra">计划</div>
                          <div class="followTime">{{ scope.row.followPlanList[0].followTime }}</div>
                          <div class="spe">
                            <div class="cir"></div>
                            <div class="vLine"></div>
                          </div>
                          <div class="followContent">{{ scope.row.followPlanList[0].followContent }}</div>
                        </div>
                        <template v-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0">
                          <div class="consultPlanItem" v-for="(item, index) in scope.row.followFeedbackList.slice(0, 3)" :key="index">
                            <div class="plWraEmp">&nbsp;&nbsp;</div>
                            <div class="followTime">{{ item.followTime }}</div>
                            <div class="spe">
                              <div class="cir"></div>
                              <div class="vLine"></div>
                            </div>
                            <div class="followContent">{{ item.followContent }}</div>
                          </div>
                        </template>
                      </div>
                    </div>
                    <div v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0" class="custom-div consultPlan">
                      <div class="pl">
                        <div class="line1">[计划]</div>
                        <div class="line1 ellipsis" :title="scope.row.followPlanList[0].followTime">{{ scope.row.followPlanList[0].followTime }}</div>
                        <div class="line2 ellipsis" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent }}</div>
                      </div>
                      <div class="consultPlanMore"></div>
                    </div>
                    <div v-else-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0" class="custom-div consultPlan">
                      <div class="pr">
                        <div class="line1 ellipsis" :title="scope.row.followFeedbackList[0].followTime">{{ scope.row.followFeedbackList[0].followTime }}</div>
                        <div class="line2 ellipsis" :title="scope.row.followFeedbackList[0].followContent">{{ scope.row.followFeedbackList[0].followContent }}</div>
                      </div>
                      <div class="consultPlanMore"></div>
                    </div>
                  </el-tooltip>
                </div>
                
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template slot-scope="scope">
                <span class="normalPlainBtn" @click="handleOpt(scope.row)">跟进反馈</span>
                <span class="defaultPlainBtn" @click="handleOpt(scope.row)">查看详情</span>
              </template>
            </el-table-column>

            <div slot="empty" class="empty">
              <div class="no-data-img">
                <img
                  src="@/assets/images/tradeMarkSales/table-empty.png"
                  alt=""
                />
              </div>
            </div>
          </el-table>
        </div>

        <div class="homePaginationWra">
          <div class="pageFooter">
            <div><div v-show="multipleSelection1.length > 0" class="selTot">已选<span> {{multipleSelection1.length}} </span>条记录</div></div>
            <g-pagination :query-params="homePagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
          </div>
        </div>
      </div>
      <div v-if="activeTab!='all'" class="tabContentWrapper"></div>
    </div>

    <el-dialog
      :visible.sync="dgjDiaVisible"
      width="300px"
      top="25vh"
      :show-close="false"
      :append-to-body="false"
      :close-on-click-modal="false"
      class="dgjDialog"
    >
      <div class="dgjDiaCon">
        <img src="@/assets/images/tradeMarkSales/icon-close.png" alt="" @click="handleDgj(2)" class="closeBtn" />
        <div class="dgjDiaTitle">今日待跟进</div>
        <div class="line1"><span>10</span>条</div>
        <div class="line2">商标咨询</div>
        <div class="ljck" @click="handleDgj(1)">立即查看</div>
        <div class="wdzs" @click="handleDgj(2)">晚点再说</div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';
import { intClsList, groupsData } from '../../constant'
import { mapState } from 'vuex';
import { sysDict, addRedisData } from '@/apis/common/common';
import { getDepartmentTree } from '@/apis/trademarkSales/consultMag';
export default {
  components: {
    GPagination,
  },
  computed: {
    ...mapState('userInfo', {
      rolePermissionList: state => state.rolePermissionList,
      roleDepartmentId: state => state.roleDepartmentId,
      warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
    }),
  },
  data() {
    return {
      homeLoading: false,
      homePagination: {
        pageSize: 20,
        pageNo: 1,
        total: 0
      },
      isOpen: true,

      checkedConditionObj: {
        hasBrandName: null,
        noHasBrandName: null,
        applicantNames: null,

        // 咨询起止
        consultStartDate: null,
        consultEndDate: null,

        isFollow: false,

        consultStatus: null,
        contactSource: null,
        subjectNature: null,
        purchaseIntention: null,
        salesman: null,

        department: ['2L'],
        

      },
      brandApplicantMin: '',
      brandApplicantMax: '',
      iptType: '1',
      iptTypeOptions: [{ dictValue: '1', dictLabel: '咨询商标' },{ dictValue: '2', dictLabel: '咨询公司' },{ dictValue: '3', dictLabel: '咨询人' },{ dictValue: '4', dictLabel: '联系方式' }],
      vague: '',
      
      consultDate: null,
      pickerOptions:{
        shortcuts: [
          {
            text: '最近7天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近30天',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          },
        ]
      },

      checkedSmallType: [],
      intClsListCy: [],
      intClsPopoverVisible: false,

      consultStatusOpts: [],
      contactSourceOpts: [],
      subjectNatureOpts: [],
      purchaseIntentionOpts: [],
      departmentList: [],
      salesmanList: [],

      checkedDepart: [],
      departPopoverVisible: false,
      defaultProps: {
        children: 'children',
        label: 'name',
        isLeaf: (data, node) => {
          if (node.level === 2) {
            return true
          }
        }
      },

      activeTab: 'all',
      tabList: [{name: '全部',type: 'all'},{name: '按商标',type: 'brand'},{name: '按客户',type: 'customer'}],


      multipleSelection1: [],
      tableData1: [],


      dgjDiaVisible: false,
      dgjTotal: 0,


    };
  },
  created() {},
  mounted() {
    this.intClsListCy = intClsList;
    this.querySearchCondition();
    this.getDepartmentList();
    this.getSalesmanList();
    this.getAllList();
    // TODO 获取待跟进总数
    this.$nextTick(()=>{
      this.setTableHeight('init');
    })
  },
  methods: {
    toggleOpen(){
      this.isOpen = !this.isOpen;
      if(this.isOpen){
        this.setTableHeight('init');
        this.setSearchContentHeight(130);
      } else {
        this.setTableHeight();
        this.setSearchContentHeight(70);
      }
    },
    setSearchContentHeight(height) {
      let searchDom = this.$refs.searchContent;
      let searchDomWra = this.$refs.conWrapper;
      if (searchDom) {
        searchDom.style.height = height ? `${height}px` : 'auto';
        searchDomWra.style.height = height ? `${height - 20}px` : 'auto';
        // searchDomWra.style.overflow = height ? 'hidden' : 'auto';
      }
    },
    setTableHeight(type) {
      let tableDom = this.$refs.tableContent;
      if (tableDom) {
        if(type == 'init'){
          tableDom.style.height = 'calc(100vh - 303px)';
        } else {
          tableDom.style.height = 'calc(100vh - 243px)';
        }
      }
    },
    querySearchCondition(){
      this.consultStatusOpts = [];
      this.contactSourceOpts = [];
      this.subjectNatureOpts = [];
      this.purchaseIntentionOpts = [];
      let promiseArr = [
        sysDict({ dictType: "BRAND_REG_YEAR_TYPE" }), // 咨询阶段
        sysDict({ dictType: "APPLICANT_PERSON_TYPE" }), // 来源
        sysDict({ dictType: "BRAND_STRUCT" }), // 主体性质
        sysDict({ dictType: "BRAND_STRUCT" }), // 主体性质
      ];
      Promise.all(promiseArr).then((res) => {
        if (res.length == 4) {
          this.consultStatusOpts = res[0].data;
          this.contactSourceOpts = res[1].data;
          this.subjectNatureOpts = res[2].data;
          this.purchaseIntentionOpts = res[3].data;
          this.consultStatusOpts.unshift({ dictValue: null, dictLabel: '全部' });
          this.contactSourceOpts.unshift({ dictValue: null, dictLabel: '全部' });
          this.subjectNatureOpts.unshift({ dictValue: null, dictLabel: '全部' });
          this.purchaseIntentionOpts.unshift({ dictValue: null, dictLabel: '全部' });
        }
      }, (err) => {
        console.log('筛选条件查询失败');
      });
    },
    getDepartmentList(){
      this.departmentList = [];
      getDepartmentTree({queryType: 1}).then(res => {
        this.departmentList = res.data || [];
      })
    },
    handleDepartChange(data, checked, indeterminate){
      // console.log(data, checked, indeterminate);
    },
    getSalesmanList(){
      this.salesmanList = [];
      sysDict({ dictType: "BRAND_STRUCT" }).then(res=>{
        this.salesmanList = res.data;
        this.salesmanList.unshift({ dictValue: null, dictLabel: '全部' });
      })
    },
    changeCondition(type){
      if(type=='vague'){
        this.handleSelIpt();
      } else if(type=='consultDate'){
        if(this.consultDate){
          this.checkedConditionObj.consultStartDate = this.consultDate[0];
          this.checkedConditionObj.consultEndDate = this.consultDate[1];
        } else {
          this.checkedConditionObj.consultStartDate = null;
          this.checkedConditionObj.consultEndDate = null;
        }
        console.log(this.consultDate);
      } else if(type=='vague'){
        this.handleSelIpt();
      } else if(type=='niceCheck'){
        this.niceCheck();
      }
      // TODO
    },
    handleSelIpt(){
      if(this.vague){
        if(this.iptType==1){
          this.checkedConditionObj.hasBrandName = this.vague;
          this.checkedConditionObj.noHasBrandName = null;
          this.checkedConditionObj.applicantNames = null;
        } else if(this.iptType==2){
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = this.vague;
          this.checkedConditionObj.applicantNames = null;
        } else if(this.iptType==3){
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
          this.checkedConditionObj.applicantNames = this.vague;
        }
      } else {
        this.checkedConditionObj.hasBrandName = null;
        this.checkedConditionObj.noHasBrandName = null;
        this.checkedConditionObj.applicantNames = null;
      }
    },

    resetCls(){
      this.checkedSmallType = []
      this.intClsListCy.forEach(element => {
        element.active = false
      });
    },
    niceCheck() {
      this.intClsPopoverVisible = false;
      this.$refs['intClsPopover'].doClose();
    },
     // 点大类
    clickActive(item, index) {
      if (item.active) {
        item.active = false
        let selectId = this.checkedSmallType.indexOf(String(item.id));
        if (selectId !== -1) {
          this.checkedSmallType.splice(selectId, 1);
        }
      } else {
        item.active = true
        this.checkedSmallType = [...this.checkedSmallType]
        this.checkedSmallType.push(String(item.id))
      }
      const setData = new Set(this.checkedSmallType);
      this.checkedSmallType = [...setData];
    },
    showClsPopoverVisible(){
      this.intClsPopoverVisible = true;
    },
    hideClsPopoverVisible(){
      this.intClsPopoverVisible = false;
    },

    showDepartPopoverVisible(){
      this.departPopoverVisible = true;
    },
    hideDepartPopoverVisible(){
      this.departPopoverVisible = false;
    },
    resetDepart(){
      this.$refs.departTree.setCheckedKeys([]);
    },
    confirmDepart(){
      const checkedNodes = this.$refs.departTree.getCheckedNodes();
      console.log(checkedNodes);
      let arr = checkedNodes.map(node => node.idStr);
      this.checkedConditionObj.department = arr;
      this.departPopoverVisible = false;
      this.$refs['departPopover'].doClose();
      // TODO
    },

    changeTab(item){
      this.activeTab = item.type;
      // TODO 分别掉接口
    },

    handlePaginationChange(params) {
      this.homePagination = params;
      // this.getList();
      // TODO
    },
    handleSelectionChange1(val){
      this.multipleSelection1 = val;
    },
    getAllList(){
      let records = [
        {
          "userName": "王小二",
          followSign: 1,
          followState: 1,
          "consultTime": "2023-01-01 13:33:55",
          "tmName": "图形说",
          "intCls": 25,
          "consultCompany": "公司名称公司名称公司",
          "consultName": "胡一刀",
          "companyFlag": "标签标签标签",
          "property": 0,
          "propertyName": "主体性质名称",
          "consultStageName": "已定",
          "sellPrice": 20000,
          "buyIdeaName": "强烈",
          "contactMethod": "18888888888",
          "consultContent": "内容内容内容内容内容内容内容内容内容内容内容内容内容",
          "followPlanList": [
            {
              "followTime": "2024-04-10 12:23:34",
              "followContent": "跟进计划内容",
            }
          ],
          "followFeedbackList": [
            {
             
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容",
            },
            {
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容",
            }
          ],
        },
        {
          "userName": "王小二",
          followSign: 0,
          followState: 2,
          "consultTime": "2023-01-01 13:33:55",
          "tmName": "图形说",
          "intCls": 25,
          "consultCompany": "公司名称公司名称公司",
          "consultName": "胡一刀",
          "companyFlag": "标签标签标签",
          "property": 0,
          "propertyName": "主体性质名称",
          "consultStageName": "已定",
          "sellPrice": 20000,
          "buyIdeaName": "强烈",
          "contactMethod": "18888888888",
          "consultContent": "内容内容内容内容内容内容内容内容内容内容内容内容内容",
          "followPlanList": [
          ],
          "followFeedbackList": [
            {
             
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容",
            },
            {
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容",
            }
          ],
        },
        {
          "userName": "王小二",
          followSign: 1,
          "consultTime": "2023-01-01 13:33:55",
          "tmName": "图形说",
          "intCls": 25,
          "consultCompany": "公司名称公司名称公司",
          "consultName": "胡一刀",
          "companyFlag": "标签标签标签",
          "property": 0,
          "propertyName": "主体性质名称",
          "consultStageName": "已定",
          "sellPrice": 20000,
          "buyIdeaName": "强烈",
          "contactMethod": "18888888888",
          "consultContent": "内容内容内容内容内容内容内容内容内容内容内容内容内容",
          "followPlanList": [
            {
              "followTime": "2024-04-10 12:23:34",
              "followContent": "跟进计划内容",
            }
          ],
          "followFeedbackList": [
            {
             
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容",
            },
            {
              "followTime": "2024-04-10 12:23:34",
              "followContent": "最新跟进-跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容跟进反馈内容",
            }
          ],
        }
      ];
      this.tableData1 = records;
    },

    handleDgj(type){
      if(type==1){
        this.checkedConditionObj.isFollow = true;
        this.changeCondition('isFollow');
      }
      this.dgjDiaVisible = false;
    },



  },
};
</script>
<style lang="scss" scoped>
@import '@/assets/scss/elementSelf.scss';
.consultMag{
  background: #fff;
  font-family: MicrosoftYaHei !important;
  min-height: calc(100vh - 100px);
  .defaultBtn{
    color: #333;
    border-color: #CCCCCC;
    background-color: #ffffff;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;
    &:hover{
      color: #FF7200;
      border-color: #FF7200;
      background-color: #ffffff;
    }
  }
  .plainBtn{
    color: #FF7200;
    border-color: #FF7200;
    background-color: #FFFFFF;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;
    &:hover{
      color: #FF7200;
      border-color: #FF7200;
      background-color: #FFF1E6;
    }
  }
  .normalBtn{
    color: #FF7200;
    border-color: #FF7200;
    background-color: #FFF1E6;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
    }
  }
  .mainBtn{
    color: #FFFFFF;
    border-color: #FF7200;
    background-color: #FF7200;
    width: auto !important;
    padding: 10px !important;
    min-width: 80px;
    height: 32px;
    &:hover{
      color: #FFFFFF;
      border-color: #FF7200;
      background-color: #FF7200;
      opacity: 0.8;
    }
  }
  .normalPlainBtn{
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
  .defaultPlainBtn{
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
  .ellipsis{
    display: inline-block;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mulEllipsis{
    word-break: break-all;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
  }
  .flex{
    display: flex;
  }
  .searchCondition{
    padding: 1px 40px 10px;
    background: #fff;
    box-sizing: border-box;
    overflow: hidden;
  }
  .condition-wrapper{
    background: #fafafa;
    width: 100%;
    padding: 8px 10px;
    box-sizing: border-box;
    margin: 10px 0 0;
    .openedInfo{
      max-height: 108px;
      overflow: auto;
    }
    .closedInfo{
      max-height: 36px;
      overflow: hidden;
    }
    .conditionTitle{
      width: 70px;
      margin-right: 5px;
      line-height: 32px;
      font-size: 13px;
    }
    .condition-info{
      flex: 1;
      width: calc(100% - 330px);
      font-size: 13px;
      display: flex;
      position: relative;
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

      .conditionList{
        width: calc(100% - 85px);
        display: flex;
        flex-wrap: wrap;
        .checked-group {
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          .checked-group-box {
            font-size: $font-size-small;
            color: #ff7200;
            border: 1px solid #FFD0A9;
            padding: 6px 8px;
            margin-right: 8px;
            margin-bottom: 4px;
            margin-top: 4px;
            max-width: 245px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            img{
              width: 8px;
              height: 8px;
            }
          }
          .checked-group-del {
            font-size: 12px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            color: #FF7200;
            cursor: pointer;
            line-height: 36px;
            margin-left: 10px;
          }
        }
      }
      .ellMore{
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
          font-family: PingFangSC, PingFang SC;
          font-weight: 400;
          color: #FF7200;
          cursor: pointer;
          line-height: 36px;
          margin-left: 10px;
        }
      }
    }
    
    .slide{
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

    .mainCondition{
      position: relative;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      padding-top: 5px;
      .iptType{
        width: 120px;
        &::v-deep .el-select__caret {
          &::before{
            content: '';
          }
          background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png'); /* 替换为自定义图标的路径 */
          background-size: 10px;
          background-repeat: no-repeat;
          background-position: center;
        }
      }
      .vagueIpt{
        width: 471px;
        margin-right: 10px;
        margin-bottom: 10px;
      }
      .mixIpt{
        height: 30px;
        line-height: 30px;
        border: 1px solid #DDDDDD;
        &::v-deep .el-input-group__prepend{
          background-color: #fff;
          border: none !important;
        }
        &::v-deep .el-input-group__prepend div.el-select .el-input__inner,
        &::v-deep .el-input-group__prepend div.el-select:hover .el-input__inner {
          border: none !important;
          font-size: 12px !important;
          height: 30px !important;
          line-height: 30px !important;
        }
        &::v-deep .el-input-group__append{
          background-color: #fff;
          border: none !important;
        }
        &::v-deep .el-input__inner{
          border: none !important;
          font-size: 12px;
          padding-right: 0;
          height: 30px !important;
          line-height: 30px !important;
        }
        &::v-deep .el-input-group__append, &::v-deep .el-input-group__prepend{
          border-radius: 2px !important;
          border: 1px solid #DDDDDD;
        }
        &:hover{
          border: 1px solid #ff7200 !important;
        }
        .searchBtn{
          width: 14px;
          height: 14px;
          cursor: pointer;
        }
      }
      .consultDateWra{
        display: flex;
        margin-right: 10px;
        height: 30px;
        line-height: 30px;
        margin-bottom: 10px;
        .label{
          font-size: 12px;
          font-family: PingFangSC, PingFang SC;
          font-weight: 400;
          color: #999999;
          padding: 0 8px;
          line-height: 30px;
        }
        .datePicker{
          height: 30px;
          width: 240px;
          &::v-deep .el-range__icon{
            background-image: url('@/assets/images/tradeMarkSales/icon-calendar.png'); /* 替换为自定义图标的路径 */
            background-size: 18px;
            background-repeat: no-repeat;
            background-position: center;
          }
           &::v-deep .el-range__icon::before {
            content: '替';
            font-size: 16px;
            visibility: hidden;
          }
        }
      }
      .checkboxWra{
        display: flex;
        margin-right: 10px;
        height: 30px;
        line-height: 30px;
        margin-bottom: 10px;
        .followCheck{
          &::v-deep .el-checkbox__label{
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 12px;
            color: #333333;
          }
        }
      }
      .prependSelect{
        display: flex;
        margin-right: 10px;
        border: 1px solid #DDDDDD;
        border-radius: 2px;
        height: 30px;
        line-height: 28px;
        background: #fff;
        margin-bottom: 10px;
        &:hover{
          border: 1px solid #ff7200;
        }
        .label{
          font-size: 12px;
          font-family: PingFangSC, PingFang SC;
          font-weight: 400;
          color: #999999;
          padding: 0 8px;
          line-height: 30px;
          min-width: 55px;
          display: inline-block;
        }
        .selectWra{
          width: 90px;
          border: none !important;
          &::v-deep .el-input__inner{
            border: none !important;
            height: 28px;
            line-height: 28px;
            font-size: 12px !important;
            padding-left: 10px;
          }
          &::v-deep .el-select__caret {
            &::before{
              content: '';
            }
            background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png'); /* 替换为自定义图标的路径 */
            background-size: 10px;
            background-repeat: no-repeat;
            background-position: center;
          }
        }
        .mulSelectWra{
          width: 170px;
          &::v-deep .el-select__tags-text{
            max-width: 65px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
      .intClsWra{
        .brandType {
          font-family: PingFangSC, PingFang SC;
          font-weight: 400;
          font-size: 12px;
          color: #333333;
          width: 80px;
          display: inline-block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          padding-right: 15px;
          position: relative;
          cursor: pointer;
          .icon-down{
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }
      .departWra{
        .brandType {
          font-family: PingFangSC, PingFang SC;
          font-weight: 400;
          font-size: 12px;
          color: #333333;
          width: 80px;
          display: inline-block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          padding-right: 15px;
          position: relative;
          cursor: pointer;
          .icon-down{
            position: absolute;
            right: 4px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }

      .popoverText{
        margin-right: 10px;
        margin-bottom: 10px;
        font-size: 12px;
        height: 30px;
        line-height: 30px;
        border: 1px solid #e6e6e6;
        border-radius: 2px;
        display: inline-block;
        padding: 0 15px;
        background: #fff;
        cursor: pointer;
        &:hover{
          border: 1px solid #FF7200;
        }
      }
      .actPopText{
        color: #FF7200;
      }
    }
  }

  .contentWrapper{
    background: #f6f6f6;
    padding: 10px;
    box-sizing: border-box;
    .allContentWrapper{
      background: #FFFFFF;
      box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
      border-radius: 4px;
      padding: 15px;
      box-sizing: border-box;
      .toolBar{
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 32px;
        padding: 0 5px;
        box-sizing: border-box;
        .toolBarLeft{
          display: flex;
          border-radius: 2px;
          .activeTab{
            background: #fff1e6 !important;
            border: 1px solid #FF7200 !important;
            color: #FF7200 !important;
            border-radius: 2px;
            height: 26px !important;
            line-height: 26px !important
          }
          .tabItem{
            display: inline-block;
            width: 57px;
            height: 28px;
            line-height: 28px;
            background: #F5F5F5;
            font-family: MicrosoftYaHei;
            font-size: 12px;
            color: #666666;
            text-align: center;
            cursor: pointer;
          }
        }
        .toolBarRight{
          display: flex;
          align-items: center;
        }
      }
      .tableContentWrapper{
        margin-top: 5px;
        &::v-deep .el-table{
          font-size: $font-size-small;
          thead th{
            background-color: #ffffff;
          }
          .el-table__body-wrapper::-webkit-scrollbar {
            width: 10px;
            height: 10px;
          }
          .el-table__body-wrapper::-webkit-scrollbar-thumb {
            background-color: #E5E5E5;
            border-radius: 6px;
          }
          .el-table__body tr.current-row > td.el-table__cell{
            background-color: #ecf5ff !important;
          }
        }
        .empty{
          text-align: center;
          padding: 70px 0 120px;
          .no-data-img{
            width: 200px;
            height: 125px;
            margin: 0 auto;
            img{width: 100%}
          }
        }
        .dgjStatus{
          background: #FF6655;
          border-radius: 2px;
          padding: 2px 4px;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #ffffff;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          margin-right: 10px;
        }
        .ygjStatus{
          background: #22CC88;
          border-radius: 2px;
          padding: 2px 4px;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #ffffff;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          margin-right: 10px;
        }
        .tagInfo{
          display: flex;
          align-items: center;
          .companyFlag{
            background: rgba(255,114,0,0.1);
            border-radius: 2px;
            padding: 2px 4px;
            font-family: MicrosoftYaHei;
            font-size: 12px;
            color: #FF7200;
            line-height: 16px;
            text-align: center;
            font-style: normal;
            margin-right: 10px;
          }
          .consultName{
            font-family: MicrosoftYaHei;
            font-size: 12px;
            color: #666666;
            line-height: 16px;
            text-align: left;
            font-style: normal;
            text-decoration-line: underline;
            cursor: pointer;
          }
        }
        .consultPlan{
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #666666;
          line-height: 16px;
          text-align: left;
          display: flex;
          align-items: center;
          .pl{
            max-width: 85%;
          }
          .line1{
            color: #666666;
          }
          .line2{
            color: #222222;
          }
        }
        .consultPlanMore{
          width: 12px;
          height: 18px;
          background-image: url('@/assets/images/tradeMarkSales/icon-more.png'); /* 替换为自定义图标的路径 */
          background-size: 12px 18px;
          background-repeat: no-repeat;
          background-position: center;
          &:hover{
            background-image: url('@/assets/images/tradeMarkSales/icon-more-act.png'); /* 替换为自定义图标的路径 */
            background-size: 12px 18px;
            background-repeat: no-repeat;
            background-position: center;
          }
        }
      }
    }
    .tabContentWrapper{
       
    }

    .homePaginationWra{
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
      .pageFooter{
        display: flex;
        justify-content: space-between;
        align-items: center;
        .selTot{
          font-size: 12px;
          font-family: MicrosoftYaHei;
          color: #333333;
          position: relative;
          top: -5px;
          span{
            color: #ff7200;
          }
        }
      }
      &::v-deep .el-pagination{
        padding-right: 0 !important;
      }
      &::v-deep .el-pagination__total{
        margin-right: 0 !important;
      }
    }
  }
  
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

  .form-info {
    width: 950px;
  }

  .departPopoverWrapper{
    padding: 10px;
    width: 160px;
    .departWra{
      height: 300px;
      overflow: auto;
    }
    .departFoot{
      margin-top: 21px;
      display: flex;
      justify-content: flex-end;
      .resetBtn{
        background: #ffffff;
        border: 1px solid #cccccc;
        color: #666666;
        width: 80px;
        height: 28px;
        line-height: 26px;
        text-align: center;
        cursor: pointer;
        &:hover{
          border: 1px solid #ffdcc0;
          background: #fff7f1;
          color: #ff7200;
        }
      }
      .confirmBtn{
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
        &:hover{
          background: rgba(255, 114, 0, 0.8);
        }
      }
    }
  }
  .contactsInfo {
    width: 300px;
    box-sizing: border-box;
    padding: 10px;

    .infoLine {
      display: flex;
      font-size: 12px;
      line-height: 22px;
      text-align: left;
      font-style: normal;

      .contactsInfo-title {
        width: 60px;
        color: #666666;
      }

      .contactsInfo-content {
        flex: 1;
        color: #333333;
      }
    }
  }

  .consultPlanWra{
    width: 428px;
    background: #FFFFFF;
    border-radius: 2px;
    box-sizing: border-box;
    padding: 15px;
    .consultPlanTitle{
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      font-size: 12px;
      color: #222222;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      margin-bottom: 10px;
    }
    .consultPlanItem{
      display: flex;
      .plWra{
        width: 34px;
        height: 18px;
        line-height: 18px;
        text-align: center;
        border-radius: 2px;
        border: 1px solid #FFB84E;
        font-family: MicrosoftYaHei;
        font-size: 11px;
        color: #FF9900;
      }
      .plWraEmp{
        width: 36px;
        height: 18px;
        line-height: 18px;
        
      }
      .followTime{
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        line-height: 20px;
        margin-left: 3px;
      }
      .spe{
        width: 20px;
        position: relative;
        padding-top: 7px;
        .cir{
          width: 7px;
          height: 7px;
          background: #D1D1D1;
          border-radius: 50%;
          margin: 0 auto;
        }
        .vLine{
          width: 1px;
          height: 35px;
          background: #E4E4E4;
          margin: 0 auto;
        }
      }
      .followContent{
        flex: 1;
        height: 18px;
        line-height: 18px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #333333;
        line-height: 18px;
        text-align: left;
        font-style: normal;
      }
    }
  }
  
  .dgjDialog{
    &::v-deep .el-dialog__body, &::v-deep .el-dialog__header {
      padding: 0;
    }
    ::v-deep .el-dialog{
      background: none;
      box-shadow: none;
    }
    .dgjDiaCon{
      width: 300px;
      height: 288px;
      position: relative;
      border-radius: 16px;
      background-image: url('@/assets/images/tradeMarkSales/dgjBg.png'); 
      background-size: 300px 288px;
      background-repeat: no-repeat;
      background-position: center;
      text-align: center;
      .closeBtn{
        width: 14px;
        height: 14px;
        position: absolute;
        top: 20px;
        right: 20px;
        cursor: pointer;
      }
      .dgjDiaTitle{
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: bold;
        font-size: 16px;
        color: #222222;
        line-height: 21px;
        text-align: center;
        font-style: normal;
        padding-top: 35px;
      }
      .line1{
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #999999;
        line-height: 16px;
        text-align: center;
        font-style: normal;
        padding-top: 24px;
        span{
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: bold;
          font-size: 38px;
          color: #FF6655;
          line-height: 50px;
        }
      }
      .line2{
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #333333;
        line-height: 16px;
        padding-top: 6px;
      }
      .ljck{
        width: 140px;
        height: 32px;
        line-height: 32px;
        background: #FF6655;
        border-radius: 2px;
        text-align: center;
        cursor: pointer;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 500;
        font-size: 14px;
        color: #FFFFFF;
        margin: 36px auto 14px;
      }
      .wdzs{
        cursor: pointer;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 400;
        font-size: 14px;
        color: #666666;
        line-height: 18px;
      }
    }
  }
</style>
<style lang="scss">
// tooltip黑箭头
.el-tooltip__popper .popper__arrow{
  border-width: 0 !important;
}
</style>