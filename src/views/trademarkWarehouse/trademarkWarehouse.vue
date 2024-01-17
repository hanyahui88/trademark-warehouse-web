<template>
  <div v-loading="homeLoading" class="trademarkWarehouse">
    <div class="condition-wrapper">
      <div class="flex">
        <div class="condition-info">
          <div class="conditionTitle">筛选条件：</div>
          <div class="conditionList">
            <div class="checked-group">
              <span
                v-for="item in checkedConditionArr"
                :key="item.id"
                class="checked-group-box"
              >{{ item.dictLabel || item.agentName }}<span
                style="margin: 0 4px; cursor: pointer;position: relative;top: -1px;"
                @click="closeCheckCondition(item.type, item)"
              >x</span></span>
              <span
                v-if="checkedConditionArr.length"
                class="checked-group-del"
                @click="deletedAllSearchCondition"
              >全部清除</span>
            </div>
          </div>
        </div>
        <div class="condition-history">
          <span class="saveConditionBtn">
            <img src="@/assets/images/trademarkWarehouse/icon-save.png" alt="" /> <span>保存筛选</span>
          </span>
          <el-select v-model="selectedHistoryCondition" size="small" filterable placeholder="我保存的筛选" :filter-method="historyConditionFilterMethod">
            <el-option
              v-for="item in historyConditionOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
              :title="item.label"
              class="historyConditionOpt"
              style="width: 200px;"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="flex conditionContent">
        <div class="mainCondition">
          <el-input size="small" placeholder="请输入关键内容，多个请用逗号分隔，回车即可搜索" v-model="vague" class="vagueIpt mixIpt" @keyup.enter.native="handleSelIpt()">
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.value" :label="item.label" :value="item.value" style="width: 120px;"></el-option>
            </el-select>
            <img src="@/assets/images/trademarkWarehouse/icon-search.png" slot="append" class="searchBtn" alt="" @click="handleSelIpt()" />
          </el-input>

          <div class="prependSelect">
            <span class="label">效果图</span>
            <el-select v-model="checkedConditionObj.isEffectPicture" @change="changeCondition('isEffectPicture')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in iptTypeOptions2" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">同名商标</span>
            <el-select v-model="checkedConditionObj.sameTmNameType" @change="changeCondition('sameTmNameType')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in iptTypeOptions2" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">注册年限</span>
            <el-select v-model="checkedConditionObj.regYear" @change="changeCondition('regYear')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in iptTypeOptions2" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">品牌释义</span>
            <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in iptTypeOptions2" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">主体类型</span>
            <el-select v-model="checkedConditionObj.applicantType" @change="changeCondition('applicantType')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in iptTypeOptions2" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </div>

          <el-popover
            placement="bottom"
            width="200"
            trigger="manual"
            content=""
            v-model="riskPopoverVisible">
            <div class="popoverWrapper">
              <div class="popoverItem">
                <div class="ppLabel">商标申请量</div>
                <div class="ppItem">
                  <el-input size="mini" v-model="popoverNumObj.brandApplicantMin" onkeyup="value=value.replace(/\D/g,'')" placeholder="最小值" class="smIpt"></el-input>
                  <span>至</span>
                  <el-input size="mini" v-model="popoverNumObj.brandApplicantMax" onkeyup="value=value.replace(/\D/g,'')" placeholder="最大值" class="smIpt"></el-input>
                </div>
              </div>
              <div class="popoverItem">
                <div class="ppLabel">商标注册量</div>
                <div class="ppItem">
                  <el-input size="mini" v-model="popoverNumObj.brandRegMin" onkeyup="value=value.replace(/\D/g,'')" placeholder="最小值" class="smIpt"></el-input>
                  <span>至</span>
                  <el-input size="mini" v-model="popoverNumObj.brandRegMax" onkeyup="value=value.replace(/\D/g,'')" placeholder="最大值" class="smIpt"></el-input>
                </div>
              </div>
              <div class="popoverItem">
                <div class="ppLabel">商标转让量</div>
                <div class="ppItem">
                  <el-input size="mini" v-model="popoverNumObj.brandTransferMin" onkeyup="value=value.replace(/\D/g,'')" placeholder="最小值" class="smIpt"></el-input>
                  <span>至</span>
                  <el-input size="mini" v-model="popoverNumObj.brandTransferMax" onkeyup="value=value.replace(/\D/g,'')" placeholder="最大值" class="smIpt"></el-input>
                </div>
              </div>
              <div class="popoverItem">
                <div class="ppLabel">商标补正量</div>
                <div class="ppItem">
                  <el-input size="mini" v-model="popoverNumObj.brandIncreaseMin" onkeyup="value=value.replace(/\D/g,'')" placeholder="最小值" class="smIpt"></el-input>
                  <span>至</span>
                  <el-input size="mini" v-model="popoverNumObj.brandIncreaseMax" onkeyup="value=value.replace(/\D/g,'')" placeholder="最大值" class="smIpt"></el-input>
                </div>
              </div>
              <div class="footer">
                <span class="resetBtn" @click="resetRisk()">重置</span>
                <span class="confirmBtn" @click="confirmRisk()">确认</span>
              </div>
            </div>
            <span slot="reference" class="popoverText" :class="{actPopText: riskPopoverVisible}" @click="riskPopoverVisible = true ">主体风险 <img src="@/assets/images/common/more-arrow-down.png" alt="" /></span>
          </el-popover>

          <el-popover
            placement="bottom"
            width="200"
            trigger="manual"
            content=""
            v-model="datePopoverVisible">
            <div class="popoverWrapper">
              <div class="popoverItem">
                <div class="ppLabel">日期类型</div>
                <el-select v-model="dateType" placeholder="日期类型" size="mini" class="dateTypeSel">
                  <el-option v-for="item in dateTypeOpts" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
              </div>

              <div class="popoverItem">
                <div class="ppLabel">日期选择</div>
                <el-date-picker
                  v-model="dateRange"
                  class="datePicker"
                  type="daterange"
                  :picker-options="pickerOptions"
                  size="mini"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                >
                </el-date-picker>
              </div>
              <div class="footer">
                <span class="resetBtn" @click="resetDate()">重置</span>
                <span class="confirmBtn" @click="confirmDate()">确认</span>
              </div>
            </div>
            <span slot="reference" class="popoverText" :class="{actPopText: datePopoverVisible}" @click="datePopoverVisible = true ">日期筛选 <img src="@/assets/images/common/more-arrow-down.png" alt="" /></span>
          </el-popover>
        </div>
        
      </div>
    </div>
    <div class="main-content">
      <div class="toolBars">
        <div class="toolBarsLeft"></div>
        <div class="toolBarsRight">
          <el-button size="small" class="defaultBtn">批量导入图片</el-button>
          <el-button size="small" class="plainBtn">批量导入商标</el-button>
          <el-button size="small" class="normalBtn">批量导出Excel</el-button>
          <el-button size="small" class="mainBtn">制作九宫格</el-button>
          <el-button size="small" class="toolBtn ml40">批量备注</el-button>
          <el-button size="small" class="toolBtn">批量上架</el-button>
          <el-button size="small" class="toolBtn">批量下架</el-button>
          <el-button size="small" class="toolBtn">批量添加标签</el-button>
          <el-button size="small" class="toolBtn">批量分配属性</el-button>
          <el-button size="small" class="toolBtn">批量分配仓库</el-button>

          <el-popover
            placement="bottom-end"
            width="200"
            trigger="click"
          >
            <div class="checkboxGroupPopoverContent">
              <div class="info">请选择列表中要展示的信息</div>
              <el-checkbox-group
                v-model="colOptions1"
                class="headerCheckboxGroup"
              >
                <el-checkbox
                  v-for="item in colSelect1"
                  :key="item"
                  :label="item"
                  class="headerCheckbox"
                >
                </el-checkbox>
              </el-checkbox-group>
            </div>
            <span slot="reference" title="筛选列" class="filterIconWra"> <span class="filterIcon"></span> </span>
          </el-popover>
        </div>
      </div>
      <div class="table-content">
        <el-table
          ref="tableDataRef1"
          width="100%"
          height="calc(100vh - 406px)"
          stripe
          highlight-current-row
          :data="tableData1"
          @selection-change="handleSelectionChange1"
          @sort-change="handleSortChange"
        >
          <el-table-column
            type="selection"
            min-width="5%"
            fixed
            align="center"
          ></el-table-column>
          <template v-for="(item, ind) in colData1">
            <el-table-column
              v-if="item.show"
              :key="item.prop"
              :label="item.label"
              :prop="item.prop"
              :sortable="item.sortable"
              :align="item.align"
              :show-overflow-tooltip="ind == 5"
              :width="item.width"
            >
              <template slot-scope="scope">
                <span v-if="item.prop == 'source'">
                  <a
                    v-if="scope.row.sourceUrl"
                    :href="scope.row.sourceUrl"
                    style="color: #3697ff; text-decoration: underline"
                  >{{ scope.row.source }}</a>
                  <span v-else>{{ scope.row.source }}</span>
                </span>
                
                <span v-else>{{ scope.row[item.prop] }}</span>
              </template>
            </el-table-column>
          </template>
          
          <el-table-column
            label="操作"
            width="120"
            fixed="right"
            align="center"
          >
            <template slot-scope="scope">
              <el-button
                size="small"
                type="primary"
                class="xsBtn"
                @click="openUnbindBrand(scope.row.fid)"
              >
                解绑
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <div class="homePaginationWra">
      <g-pagination :query-params="homePagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
    </div>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';
  export default {
    name: '',
    components: {
      GPagination,
    },
    data() {
      return {
        homeLoading: false,
        homePagination: {
          pageSize: 20,
          pageNo: 1,
          total: 0
        },
        selectedHistoryCondition: '', //
        historyConditionOptions: [],
        dcHistoryConditionOptions: [],

        // 已选条件
        checkedConditionArr: [
          {id: '1',dictLabel: ' 01化学原料',dictValue: '1',type: '45type',},
          {id: '2',dictLabel: ' 02化学原料',dictValue: '2',type: '45type',},
          {id: '3',dictLabel: ' 03化学原料',dictValue: '3',type: '45type',},
          {id: '4',dictLabel: ' 04化学原料',dictValue: '4',type: '45type',},
          {id: '5',dictLabel: ' 05化学原料',dictValue: '5',type: '45type',},
          {id: '6',dictLabel: ' 06化学原料',dictValue: '6',type: '45type',},
          {id: '7',dictLabel: ' 07化学原料',dictValue: '7',type: '45type',},
          {id: '8',dictLabel: ' 08化学原料',dictValue: '8',type: '45type',},
          {id: '9',dictLabel: ' 1万以下',dictValue: '9',type: 'price',},
          {id: '10',dictLabel: ' 3个字',dictValue: '10',type: '45type',},
          {id: '11',dictLabel: ' 2年以上',dictValue: '11',type: '45type',},
        ],
        checkedConditionObj: {
          hasBrandName: null,
          noHasBrandName: null,
          applicantNames: null,

          isEffectPicture: null,
          sameTmNameType: null,
          regYear: null,
          isBrandDefinition: null,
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
        },
        fieldSort: null,
        sort: null,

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

        iptType: '1',
        iptTypeOptions: [{ value: '1', label: '商标名包含' },{ value: '2', label: '商标名不包含' },{ value: '3', label: '申请人名' }],
        vague: '',

        iptTypeOptions2: [{ value: '1', label: '商标名包' },{ value: '2', label: '商标包含' },{ value: '3', label: '申请人名' }],

        riskPopoverVisible: false,

        datePopoverVisible: false,
        pickerOptions: this.pickerOptions,
        
        dateType: '1',
        dateTypeOpts: [{ value: '1', label: '申请日期' },{ value: '2', label: '初审日期' },{ value: '3', label: '注册日期' },{ value: '4', label: '上架日期' },{ value: '5', label: '下架日期' },{ value: '6', label: '成交日期' }],
        dateRange: null,

        colFilterVisible: false,
        colData1: [],
        tableData1: [],
        colSelect1: [],
        colOptions1: [],
        multipleSelection1: [],
      };
    },
    computed: {},
    watch: {
      colOptions1(valArr) {
        var arr = this.colSelect1.filter(i => valArr.indexOf(i) < 0); // 未选中
        this.colData1.filter(i => {
          if (arr.indexOf(i.label) != -1) {
            i.show = false;
            this.$nextTick(() => {
              this.$refs.tableDataRef1.doLayout();
            });
          } else {
            i.show = true;
            this.$nextTick(() => {
              this.$refs.tableDataRef1.doLayout();
            });
          }
        });
      },
    },
    created() {
      this.handleTableHead1();
    },
    mounted() {
      this.pickerOptions = base.pickerOptions;
      let historyConditionOptions = [
        { label: '1年期汽车电子行业商标', value: '1' },
        { label: '千元内川味火锅商标', value: '2' },
        { label: '2023年已下架商标', value: '3' },
        { label: '2023权大师售出商标', value: '4' },
        { label: '带“李”字的商标', value: '5' },
        { label: '42类已下架商标', value: '6' },
        { label: '3类在售商标', value: '7' },
        { label: '不公开仓库的43类汽车电子商标', value: '8' },
        { label: '连木沁镇的一大堆筛序', value: '9' },
        { label: '超长超长超长超长超长很长的筛选条件标签名称字符串字符串字符串', value: '10' }
      ];
      this.historyConditionOptions = historyConditionOptions;
      this.dcHistoryConditionOptions = historyConditionOptions;
      this.getList();
      
    },

    methods: {
      // 处理三方标源求购表头
      handleTableHead1(){
        var _this = this;
        this.colData1 = [
          {label: '商标类别',prop: 'intClsName',width: "180",isFixed:true,sortable: false, align:'center',show: true},
          {label: '注册证号',prop: 'regNo',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '商标形式',prop: 'structName',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '商标名称',prop: 'tmName',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '商标图样',prop: 'brandDrawImage',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '法律状态',prop: 'statusName',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '销售状态',prop: 'sellStatus',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '销售价格',prop: 'sellPrice',width: "180",isFixed:false,sortable: 'custom', align:'center',show: true},
          {label: '挂售状态',prop: 'saleStatusName',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '申请日期',prop: 'appDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '初审日期',prop: 'announcementDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '注册日期',prop: 'regDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '上架日期',prop: 'upDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '下架日期',prop: 'downDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '成交日期',prop: 'tradeDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '咨询次数',prop: 'consultNum',width: "180",isFixed:false,sortable: 'custom', align:'center',show: false},
          {label: '品牌释义',prop: 'brandDefinition',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '适用范围',prop: 'scope',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '所属群组',prop: 'goodCode',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '所属标签',prop: 'labelNames',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '商标属性',prop: 'attrName',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '所属仓库',prop: 'storeName',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '申请人名',prop: 'applicantName',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '来源方式',prop: 'source',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '应用效果图',prop: 'brandEffectImage',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '备注',prop: 'remark',width: "180",isFixed:false,sortable: false, align:'center',show: false},
        ]
        for (let i = 0; i < _this.colData1.length; i++) {
          _this.colSelect1.push(_this.colData1[i].label);
          if (!_this.colData1[i].show) { //初始化不想展示的列可以放在这个条件里
            continue;
          }
          _this.colOptions1.push(_this.colData1[i].label);
        }
      },
      handleSelectionChange1(val){
        this.multipleSelection1 = val;
      },
      // 排序
      handleSortChange(column){
        if(column.order === 'descending' ){
          this.fieldSort = column.prop;//  当前排序的字段
          this.sort = 1; // 降序
        }else {
          this.fieldSort = column.prop
          this.sort = 0; // 升序
        }
        this.homePagination.pageNo = 1;
        this.getList()
      },
      getList(){
        // 入参
        // fieldSort
        // sort

        this.homeLoading = true;
        // TODO 处理数据
        // intClsName
        // structName
        // statusName
        // saleStatusName
        
        setTimeout(() => {
          this.homeLoading = false;
        }, 1000);
      },
      handlePaginationChange(params) {
        console.log({ ...params });
        this.homePagination = params;
        this.getList();
      },
      
      historyConditionFilterMethod(query) {
        if (query) { //query存在
          this.historyConditionOptions = this.dcHistoryConditionOptions.filter((item) => {
            if (!!~item.label.indexOf(query) || !!~item.label.toUpperCase().indexOf(query.toUpperCase())) {
              return true
            }
          })
        } else { 
          this.historyConditionOptions = this.dcHistoryConditionOptions;
        }
      },
      // 关闭当前筛选条件
      closeCheckCondition(type, curItem) {
        this.$set(curItem, 'active', false);
        this.checkedConditionArr.splice(this.checkedConditionArr.findIndex(ele => ele.sysDictId == curItem.sysDictId), 1);
        this.$emit('deleteSearchCondition', type, curItem);
        if (type == 'containWords') {
          this.containWord = "";
        }
        
        if (type == 'bidPrice') {
          this.clearPriceRange();
        }
        
      },
      // 给已选条件添加条件
      setSearchCondition(type, item, isNice, fromCertain) {
        console.log(fromCertain);
        if (!isNice && !CHECKED_CON_MAP.has(type)) { // 非45大类
          CHECKED_CON_MAP.set(type, item);

          // 下面做了区分需要拓展商标价格编辑和包含文字的时候
          if (typeof item !== 'string') {
            this.setSearchListActive(type, item, 'addStyle');
            item.type = type;
            this.checkedConditionArr.push(item);
            this.$emit('searchConditionChange', type, item);
          } else {
            if (type == 'containWords') {
              this.$emit('searchConditionChange', type, this.containWord);
            } else if (type == 'bidPrice') {
              this.$emit('searchConditionChange', type, item);
            }
            this.checkedConditionArr.push({ dictLabel: item, type: type });
          }
        } else { // 45大类
          if (this.checkedConditionArr.filter(ele => ele.id == item.id) && (item && item.active)) {
            this.setSearchListActive(type, item, 'subStyle', 'nice');
            
            let curFindIdx = this.checkedConditionArr.findIndex(ele => ele.sysDictId == item.sysDictId);
            if (curFindIdx > -1) {
              this.checkedConditionArr.splice(curFindIdx, 1);
            }
            this.$emit('deleteSearchCondition', type, item);
          } else {
            this.setSearchListActive(type, item, 'addStyle', 'nice');
            item.type = type;
            this.checkedConditionArr.push(item);
            this.$emit('searchConditionChange', type, item);
            let active45typeLen = this.checkedConditionArr.length;
            setTimeout(() => {
              let type45Len = 0;
              for(let i=0;i<this.checkedConditionArr.length;i++){
                if(this.checkedConditionArr[i].type == "45types"){
                  type45Len++;
                }
              }
              if(type=='45types' && type45Len >= 2 && !this.sameNameCheck){
                this.sameNameCheck = true;
                this.$emit('searchConditionChange', 'sameCheck');
              }
            }, 500);
          }
        }
      },
      // 清除所有查询条件
      deletedAllSearchCondition() {
        this.checkedConditionArr = [];
        this.clearAllCheckedArr.forEach(ele => {
          this.$set(ele, 'active', false);
        })
        this.resetRisk();
        this.$emit('searchConditionChange', 'searchAll');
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
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getList()
        })
      },
      changeCondition(type){
        // TODO  处理已筛选保存
        this.homePagination.pageNo = 1;
        this.getList()
      },
      
      resetRisk(){
        this.popoverNumObj.brandApplicantMin = null;
        this.popoverNumObj.brandApplicantMax = null;
        this.popoverNumObj.brandRegMin = null;
        this.popoverNumObj.brandRegMax = null;
        this.popoverNumObj.brandTransferMin = null;
        this.popoverNumObj.brandTransferMax = null;
        this.popoverNumObj.brandIncreaseMin = null;
        this.popoverNumObj.brandIncreaseMax = null;
      },
      confirmRisk(){
        Object.assign(this.checkedConditionObj, this.popoverNumObj);
        this.homePagination.pageNo = 1;
        this.getList();
        this.riskPopoverVisible = false;
      },
      resetDate(){
        this.dateType = '1';
        this.dateRange = null;
      },
      confirmDate(){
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
        console.log(this.dateRange);
        if(this.dateRange){
          if(this.dateType = '1'){
            this.checkedConditionObj.appStartDate = this.dateRange[0];
            this.checkedConditionObj.appEndDate = this.dateRange[1];
          } else if(this.dateType = '2'){
            this.checkedConditionObj.announcementStartDate = this.dateRange[0];
            this.checkedConditionObj.announcementEndDate = this.dateRange[1];
          }  else if(this.dateType = '3'){
            this.checkedConditionObj.regStartDate = this.dateRange[0];
            this.checkedConditionObj.regEndDate = this.dateRange[1];
          }  else if(this.dateType = '4'){
            this.checkedConditionObj.upStartDate = this.dateRange[0];
            this.checkedConditionObj.upEndDate = this.dateRange[1];
          }  else if(this.dateType = '5'){
            this.checkedConditionObj.downStartDate = this.dateRange[0];
            this.checkedConditionObj.downEndDate = this.dateRange[1];
          }  else if(this.dateType = '6'){
            this.checkedConditionObj.tradeStartDate = this.dateRange[0];
            this.checkedConditionObj.tradeEndDate = this.dateRange[1];
          } 
        }
        this.homePagination.pageNo = 1;
        this.getList();
        this.datePopoverVisible = false;
      },
    },
  }
</script>

<style lang='scss' scoped>
  .trademarkWarehouse {
    padding: 1px 20px;
    background: #fff;
    box-sizing: border-box;
    min-height: calc(100vh - 120px);
    .defaultBtn{
      color: #333;
      border-color: #CCCCCC;
      background-color: #ffffff;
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
      &:hover{
        color: #FFFFFF;
        border-color: #FF7200;
        background-color: #FF7200;
        opacity: 0.8;
      }
    }
    .flex{
      display: flex;
    }
    .condition-wrapper{
      background: #fafafa;
      width: 100%;
      padding: 15px 10px;
      box-sizing: border-box;
      margin: 10px 0;
      .condition-info{
        flex: 1;
        width: calc(100% - 310px);
        font-size: 13px;
        display: flex;
        .conditionTitle{
          width: 70px;
          margin-right: 5px;
          line-height: 32px;
        }
        .conditionList{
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
              padding: 6px 8px;
              margin-right: 4px;
              margin-top: 5px;
              margin-bottom: 5px;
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
      }
      .condition-history{
        width: 300px;
        display: flex;
        .saveConditionBtn{
          display: flex;
          align-items: center;
          font-size: 13px;
          font-family: MicrosoftYaHei;
          color: #222222;
          height: 32px;
          margin-right: 10px;
          cursor: pointer;
          span{
            text-decoration: underline;
          }
          img{
            width: 14px;
            height: 14px;
            margin-right: 5px;
          }
        }
      }

      .conditionContent{
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 10px;
        .mainCondition{
          display: flex;
          align-items: center;
          // max-width: calc(100% - 400px);
          flex-wrap: wrap;
          .iptType{
            width: 120px;
          }
          .vagueIpt{
            width: 510px;
            margin-right: 5px;
            margin-bottom: 5px;
          }
          .mixIpt{
            &::v-deep .el-input-group__prepend{
              background-color: #fff;
              border-right: none !important;
              &::v-deep .el-input__inner{
                border-right: none !important;
              }
            }
            &::v-deep .el-input-group__prepend div.el-select .el-input__inner, 
            &::v-deep .el-input-group__prepend div.el-select:hover .el-input__inner {
              border: none !important;
            }
            &::v-deep .el-input-group__append{
              background-color: #fff;
              border-left: none !important;
              &::v-deep .el-input__inner{
                border-left: none !important;
              }
            }
            &::v-deep el-input__inner{
              border-left: none !important;
              border-right: none !important;
            }
            .searchBtn{
              width: 14px;
              height: 14px;
              cursor: pointer;
            }
          }
          .prependSelect{
            display: flex;
            margin-right: 10px;
            border: 1px solid #DDDDDD;
            border-radius: 2px;
            height: 32px;
            line-height: 32px;
            background: #fff;
            margin-bottom: 5px;
            .label{
              font-size: 12px;
              font-family: PingFangSC, PingFang SC;
              font-weight: 400;
              color: #999999;
              padding: 0 8px;
            }
            .selectWra{
              width: 110px;
              border: none !important;
              &::v-deep .el-input__inner{
                border: none !important;
                height: 30px;
                line-height: 30px;
              }
            }
          }
          
          .popoverText{
            margin-right: 10px;
            margin-bottom: 5px;
            font-size: 13px;
            height: 30px;
            line-height: 30px;
            border: 1px solid #e6e6e6;
            border-radius: 2px;
            display: inline-block;
            padding: 0 15px;
            background: #fff;
            cursor: pointer;
          }
          .actPopText{
            color: #FF7200;
            border: 1px solid #FF7200;
          }
        }
      }
    }
    .main-content{
      .ml40{
        margin-left: 40px;
      }
      .toolBars{
        display: flex;
        justify-content: space-between;
        .toolBarsRight{
          display: flex;
          align-items: center;
        }
        .filterIconWra{
          margin-left: 10px;
          display: inline-block;
          width: 32px;
          height: 32px;
          line-height: 32px;
          border-radius: 2px;
          border: 1px solid #CCCCCC;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          .filterIcon{
            display: inline-block;
            width: 20px;
            height: 20px;
            background: url("@/assets/images/trademarkWarehouse/icon-filter.png") no-repeat center;
            background-size: 20px;
          }
          &:hover{
            border: 1px solid #ff7200;
            .filterIcon{
              display: inline-block;
              width: 20px;
              height: 20px;
              background: url("@/assets/images/trademarkWarehouse/icon-filter-active.png") no-repeat center;
              background-size: 20px;
            }
          } 
        }
        
      }
      .table-content{
        font-size: $font-size-small;
        margin-top: 10px;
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
        }
      }
    }
    .homePaginationWra{
      text-align: right;
      position: fixed;
      right: 20px;
      bottom: 15px;
      &::v-deep .el-pagination{
        padding-right: 0 !important;
      }
      &::v-deep .el-pagination__total{
        margin-right: 0 !important;
      }
    }
  }
</style>
<style lang="scss">
.popoverWrapper{
  padding: 10px 15px;
  .popoverItem{
    margin-bottom: 10px;
    .ppLabel{
      font-size: 12px;
      color: #999;
      line-height: 25px;
    }
    .ppItem{
      display: flex;
      align-items: center;
      .smIpt{
        width: 80px;
      }
      span{
        margin: 0 10px;
      }
    }
  }
  .dateTypeSel{
    width: 205px;
  }
  .datePicker{
    width: 205px;
    margin-top: 15px;
  }
  .footer{
    margin-top: 15px;
    display: flex;
    justify-content: center;
    .resetBtn{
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
    .confirmBtn{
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
.checkboxGroupPopoverContent{
  padding: 10px;
  .info{
    font-size: 12px;
    font-family: MicrosoftYaHei;
    color: #999999;
    line-height: 32px;
  }
  .headerCheckboxGroup{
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
    .headerCheckbox{
      display: block !important;
      line-height: 30px;
    }
  }
  
}

</style>