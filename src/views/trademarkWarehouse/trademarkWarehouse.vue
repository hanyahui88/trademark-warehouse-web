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
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue" style="width: 120px;"></el-option>
            </el-select>
            <img src="@/assets/images/trademarkWarehouse/icon-search-active.png" slot="append" class="searchBtn" alt="" @click="handleSelIpt()" />
          </el-input>

          <div class="prependSelect">
            <span class="label">效果图</span>
            <el-select v-model="checkedConditionObj.isEffectPicture" @change="changeCondition('isEffectPicture')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in isEffectPictureOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">同名商标</span>
            <el-select v-model="checkedConditionObj.sameTmNameType" @change="changeCondition('sameTmNameType')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in sameTmNameTypeOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">注册年限</span>
            <el-select v-model="checkedConditionObj.regYear" @change="changeCondition('regYear')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in regYearOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">品牌释义</span>
            <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in isBrandDefinitionOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">主体类型</span>
            <el-select v-model="checkedConditionObj.applicantType" @change="changeCondition('applicantType')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in applicantTypeOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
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
                  <el-option v-for="item in dateTypeOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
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
              <div class="checkGroup">
                <el-checkbox
                  v-for="item in colData1"
                  :key="item.prop"
                  class="headerCheckbox"
                   v-model="item.show"
                >
                  {{item.label}}
                </el-checkbox>
              </div>
            </div>
            <span slot="reference" title="筛选列" class="filterIconWra"> <span class="filterIcon"></span> </span>
          </el-popover>
        </div>
      </div>
      <div class="table-content">
        <el-table 
          :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" stripe highlight-current-row 
          @selection-change="handleSelectionChange1" @sort-change="handleSortChange">
          <el-table-column 
            v-for="column in colData1.filter(i=>i.show)" :label="column.label" :key="column.label" :prop="column.prop"
            :sortable="column.sortable" :align="column.align" :width="column.width">
            <template #header>
              <div v-if="column.prop == 'intClsName'">
                {{ column.label }}
                <img src="@/assets/images/common/more-arrow-down.png" style="width: 12px" alt="" />
              </div>
              <div v-else-if="column.prop == 'regNo' || column.prop=='brandDefinition' || column.prop == 'scope' || column.prop == 'remark'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  trigger="manual"
                  v-model="column.showDiyFilter">
                  <div class="diyFilterIptPopoverWrapper">
                    <div class="diyFilterIptCon">
                      <el-input v-model="diyFilterIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyFilterPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'structName'">
                <el-select v-model="column.label" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                  <el-option
                    v-for="item in brandStructOpts"
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue"
                  >
                  </el-option>
                </el-select>
              </div>
              <div v-else-if="column.prop == 'saleStatusName'">
                <el-select v-model="column.label" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                  <el-option
                    v-for="item in upOrDownOpts"
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue"
                  >
                  </el-option>
                </el-select>
              </div>
              <div v-else-if="column.prop == 'attrName'">
                <el-select v-model="column.label" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                  <el-option
                    v-for="item in attrNameOpts"
                    :key="item.dictValue"
                    :label="item.dictLabel"
                    :value="item.dictValue"
                  >
                  </el-option>
                </el-select>
              </div>
              <div v-else-if="column.prop == 'tmName'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  trigger="manual"
                  v-model="column.showDiyFilter">
                  <div class="diyTmNamePopoverWrapper">
                    <div class="diyTmNameCon">
                      <div class="diyTit">中文字数</div>
                      <div class="diyTmNameList">
                        <span 
                          v-for="(numItem) in brandChineseNumOpts" :key="numItem.dictValue" class="numItem" 
                          :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                          @click="toggleActive(numItem)">
                          {{ numItem.dictLabel }}
                        </span>
                      </div>
                      <div class="diyTit">英文字数</div>
                      <div class="diyTmNameList">
                        <span 
                          v-for="(numItem) in brandEngNumOpts" :key="numItem.dictValue" class="numItem" 
                          :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                          @click="toggleActive(numItem)">
                          {{ numItem.dictLabel }}
                        </span>
                      </div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyTmNamePop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div> 
              <div v-else-if="column.prop == 'sellPrice'" style="display: inline-block;">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  trigger="manual"
                  v-model="column.showDiyFilter">
                  <div class="diySellPricePopoverWrapper">
                    <div class="diySellPriceCon">
                      <div class="iptPrice">
                        <el-input class="iptWr" size="small" v-model="minPrice" placeholder="最小值" onkeyup="value=value.replace(/\D/g,'')" @input="resetSelPrice()"></el-input>
                        <span class="sep">至</span>
                        <el-input class="iptWr" size="small" v-model="maxPrice" placeholder="最大值" onkeyup="value=value.replace(/\D/g,'')" @input="resetSelPrice()"></el-input>
                      </div>
                      <div v-for="(priceVa) in sellPriceOpts" :key="priceVa.dictValue" class="priceDictLabel" :class="{actPrice: curSelPriceVal == priceVa.dictValue}" @click="changeSelPrice(priceVa.dictValue)">{{priceVa.dictLabel}}</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiySellPricePop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPriceText" @click.stop="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'labelNames'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  trigger="manual"
                  v-model="column.showDiyFilter">
                  <div class="diyLnPopoverWrapper">
                    <div class="lnWra">
                      <el-input class="lnIptWr" size="small" v-model="lnIptFilter" placeholder="标签关键字" @input="changeLnIpt()"> <img slot="suffix" class="icon-search" src="@/assets/images/trademarkWarehouse/icon-search.png" alt="" /> </el-input>
                      <div v-if="labelNameOpts && labelNameOpts.length > 0" class="lnOptsWra">
                        <div class="lnOpt" :class="{ 'lnActive': (lnOpt.active && lnOpt.active == true)}" v-for="(lnOpt, index) in labelNameOpts" :key="index" @click="selectLnOpt(lnOpt)">
                          <span>{{ lnOpt.dictLabel }}</span>
                          <img class="duihao" v-if="lnOpt.active && lnOpt.active == true" src="@/assets/images/trademarkWarehouse/icon-duihao.png" alt="" />
                        </div>
                      </div>
                      <div v-else class="nodata">
                        暂无数据
                      </div>
                    </div>
                    <div class="footer">
                      <span class="txt">已选</span>
                      <span>
                        <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                        <span class="confirmBtn" @click="confirmDiyLnPop(column)">确认</span>
                      </span>
                    </div>
                    <div class="selectLnWra">
                      <div class="selectLnCon">
                        <span v-for="(sel,index) in selLnArr" :key="sel.dictValue" class="selLnItem">
                          <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                          <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)" alt="" />
                        </span>
                      </div>
                    </div>
                    
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else style="display: inline-block;">{{ column.label }}</div>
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
import { sysDict } from '@/apis/common/common';
import { getBaseAttrList, getBaseLabelList } from '@/apis/trademarkWarehouse/trademarkWarehouse';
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

          regNos: null,
          brandDefinition: null,
          scope: null,
          remark: null,

          struct: null,
          upOrDown: null,
          relateAttrId: null,

          brandChineseNumType: [],
          brandEnglishNumType: [],

          sellMinPrice: null,
          sellMaxPrice: null,

          relateLabelIds: null,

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
        iptTypeOptions: [{ dictValue: '1', dictLabel: '商标名包含' },{ dictValue: '2', dictLabel: '商标名不包含' },{ dictValue: '3', dictLabel: '申请人名' }],
        vague: '',

        isEffectPictureOpts: [
          {dictLabel: '全部',dictValue: null},
          {dictLabel: '有效果图',dictValue: 1},
          {dictLabel: '无效果图',dictValue: 0}
        ],
        sameTmNameTypeOpts: [
          {dictLabel: '全部',dictValue: null},
          {dictLabel: '中文同名',dictValue: 1},
          {dictLabel: '英文同名',dictValue: 2}
        ],
        regYearOpts: [],
        isBrandDefinitionOpts: [
          {dictLabel: '全部',dictValue: null},
          {dictLabel: '有释义',dictValue: 1},
          {dictLabel: '无释义',dictValue: 2}
        ],
        applicantTypeOpts: [],

        riskPopoverVisible: false,

        datePopoverVisible: false,
        pickerOptions: this.pickerOptions,
        dateType: '1',
        dateTypeOpts: [{ dictValue: '1', dictLabel: '申请日期' },{ dictValue: '2', dictLabel: '初审日期' },{ dictValue: '3', dictLabel: '注册日期' },{ dictValue: '4', dictLabel: '上架日期' },{ dictValue: '5', dictLabel: '下架日期' },{ dictValue: '6', dictLabel: '成交日期' }],
        dateRange: null,

        cgList: [],

        diyFilterIpt: '',
        brandStructOpts: [],
        upOrDownOpts: [
          { dictValue: '挂售状态', dictLabel: '挂售状态' },
          { dictValue: 1, dictLabel: '上架' },
          { dictValue: 0, dictLabel: '下架' }
        ],
        attrNameOpts: [],

        brandChineseNumOpts: [],
        brandEngNumOpts: [],

        sellPriceOpts: [],
        minPrice: null,
        maxPrice: null,
        curSelPriceVal: null,

        lnIptFilter: '',
        labelNameOpts: [],
        dcLabelNameOpts: [],
        selLnArr: [],


        colFilterVisible: false,
        colData1:  [
          {label: '商标类别',prop: 'intClsName',width: "180",isFixed:true,sortable: false, align:'center',show: true,showDiyFilter: false},
          {label: '注册证号',prop: 'regNo',width: "180",isFixed:false,sortable: false, align:'center',show: true,showDiyFilter: false},
          {label: '商标形式',prop: 'structName',width: "140",isFixed:false,sortable: false, align:'center',show: true, showDiyFilter: false},
          {label: '商标名称',prop: 'tmName',width: "180",isFixed:false,sortable: false, align:'center',show: true,showDiyFilter: false},
          {label: '商标图样',prop: 'brandDrawImage',width: "180",isFixed:false,sortable: false, align:'center',show: true},
          {label: '法律状态',prop: 'statusName',width: "180",isFixed:false,sortable: false, align:'center',show: true, showDiyFilter: false},
          {label: '销售状态',prop: 'sellStatus',width: "180",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
          {label: '销售价格',prop: 'sellPrice',width: "180",isFixed:false,sortable: 'custom', align:'center',show: true, showDiyFilter: false},
          {label: '挂售状态',prop: 'saleStatusName',width: "120",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
          {label: '申请日期',prop: 'appDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '初审日期',prop: 'announcementDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '注册日期',prop: 'regDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '上架日期',prop: 'upDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '下架日期',prop: 'downDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '成交日期',prop: 'tradeDate',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '咨询次数',prop: 'consultNum',width: "180",isFixed:false,sortable: 'custom', align:'center',show: false},
          {label: '品牌释义',prop: 'brandDefinition',width: "180",isFixed:false,sortable: false, align:'center',show: true, showDiyFilter: false},
          {label: '适用范围',prop: 'scope',width: "180",isFixed:false,sortable: false, align:'center',show: true, showDiyFilter: false},
          {label: '所属群组',prop: 'goodCode',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '所属标签',prop: 'labelNames',width: "180",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
          {label: '商标属性',prop: 'attrName',width: "130",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
          {label: '所属仓库',prop: 'storeName',width: "180",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
          {label: '申请人名',prop: 'applicantName',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '来源方式',prop: 'source',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '应用效果图',prop: 'brandEffectImage',width: "180",isFixed:false,sortable: false, align:'center',show: false},
          {label: '备注',prop: 'remark',width: "180",isFixed:false,sortable: false, align:'center',show: false, showDiyFilter: false},
        ],
        tableData1: [],
        multipleSelection1: [],
      };
    },
    computed: {},
    watch: {
     
    },
    created() {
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

      this.querySearchCondition();
      this.getBaseAttrListFn();
      this.getBaseLabelListFn();
      this.getList();
      
    },

    methods: {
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
        // item.intClsName = this.getLabelByValue(item.intCls, this.cgList);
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
      getBaseAttrListFn(){
        var that = this;
        that.attrNameOpts = [];
        let arr = [
          {idStr: '1', name: '整标', status: 1},
          {idStr: '2', name: '超值', status: 1},
          {idStr: '3', name: '参标', status: 1},
          {idStr: '4', name: '权大师独家', status: 1},
          {idStr: '5', name: '猪八戒独家', status: 1},
          {idStr: '6', name: '参标', status: 0},
          {idStr: '7', name: '参标', status: 0},
        ]
        arr.forEach(item =>{
          if(item.status){
            that.attrNameOpts.push({
              dictLabel: item.name,
              dictValue: item.idStr
            })
          }
        })
        that.attrNameOpts.unshift({ dictValue: '商标属性', dictLabel: '商标属性' })
        // TODO 
        // getBaseAttrList().then(res=>{

        // })
      },
      getBaseLabelListFn(){
        var that = this;
        that.labelNameOpts = [];
        let arr = [
          {idStr: '1', name: '家电厨卫'},
          {idStr: '2', name: '水产食品'},
          {idStr: '3', name: '客家菜'},
          {idStr: '4', name: '农家菜'},
          {idStr: '5', name: '茶餐厅'},
          {idStr: '6', name: '川菜'},
          {idStr: '7', name: '粤菜'},
          {idStr: '8', name: '卤菜'},
          {idStr: '9', name: '烤肉'},
          {idStr: '10', name: '烤鱼'},
          {idStr: '11', name: '倒三角'},
          {idStr: '12', name: '大数据'},
        ]
        arr.forEach(item =>{
          that.labelNameOpts.push({
            dictLabel: item.name,
            dictValue: item.idStr
          })
        })
        this.dcLabelNameOpts = JSON.parse(JSON.stringify(this.labelNameOpts))
        // TODO 
        // getBaseLabelList().then(res=>{

        // })
      },
      
      querySearchCondition(){
        this.regYearOpts = [];
        this.applicantTypeOpts = [];
        this.brandStructOpts = [];
        let promiseArr = [
          sysDict({ dictType: "BRAND_REG_YEAR_TYPE" }), // 注册年限
          sysDict({ dictType: "APPLICANT_PERSON_TYPE" }), // 主体类型
          sysDict({ dictType: "BRAND_STRUCT" }), // 商标结构
          sysDict({ dictType: "BRAND_CHINESE_NUMBER_TYPE" }), // 中文字数
          sysDict({ dictType: "BRAND_ENGLISH_NUMBER_TYPE" }), // 英文字数
          sysDict({ dictType: "BRAND_SELL_PRICE_TYPE" }), // 销售价格
          sysDict({ dictType: "BRAND_CLASS" }), // 45大类
        ];
        Promise.all(promiseArr).then((res) => {
          if (res.length == 7) {
            console.log(res);
            this.regYearOpts = res[0].data;
            this.applicantTypeOpts = res[1].data;
            this.brandStructOpts = res[2].data;
            this.brandChineseNumOpts = res[3].data;
            this.brandEngNumOpts = res[4].data;
            this.sellPriceOpts = res[5].data;
            this.cgList = res[6].data;
            this.regYearOpts.unshift({ dictValue: null, dictLabel: '全部' });
            this.applicantTypeOpts.unshift({ dictValue: null, dictLabel: '全部' });
            this.brandStructOpts.unshift({ dictValue: '商标形式', dictLabel: '商标形式' });
          }
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },
      getLabelByValue(value, list) {
        if(value){
          list.forEach(item=>{
            if(item.dictValue == value){
              return item.dictLabel
            }
          })
        } else {
          return '';
        }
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

      showDiyFilterPop(column){
        this.$set(column, 'showDiyFilter', true)
      },
      hideDiyFilterPop(column){
        this.$set(column, 'showDiyFilter', false)
      },
      confirmDiyFilterPop(column){
        this.setHeaderIpt(column);
        this.hideDiyFilterPop(column);
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },
      setHeaderIpt(column){
        if(column.prop == 'regNo'){
          this.checkedConditionObj.regNos = this.diyFilterIpt || null;
        } else if(column.prop == 'brandDefinition'){
          this.checkedConditionObj.brandDefinition = this.diyFilterIpt || null;
        } else if(column.prop == 'scope'){
          this.checkedConditionObj.scope = this.diyFilterIpt || null;
        } else if(column.prop == 'remark'){
          this.checkedConditionObj.remark = this.diyFilterIpt || null;
        }
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },
      changeHeaderSel(evt, column){
        console.log(evt, column);
        if(column.prop == 'structName'){
          this.checkedConditionObj.struct = evt == '商标形式' ? null : evt;
        } else if(column.prop == 'saleStatusName'){
          this.checkedConditionObj.upOrDown = evt == '挂售状态' ? null : evt;
        } else if(column.prop == 'attrName'){
          this.checkedConditionObj.relateAttrId = evt == '商标属性' ? null : evt;
        }
        console.log(this.checkedConditionObj);
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },

      toggleActive(item){
        this.$set(item, 'active', !item.active);
      },
      confirmDiyTmNamePop(column){
        let arr1 = [],arr2 = [];
        this.brandChineseNumOpts.forEach(item=>{
          if(item.active && item.active == true){
            arr1.push(item.dictValue);
          }
        })
        this.brandEngNumOpts.forEach(item=>{
          if(item.active && item.active == true){
            arr2.push(item.dictValue);
          }
        })
        this.checkedConditionObj.brandChineseNumType = arr1;
        this.checkedConditionObj.brandEnglishNumType = arr2;
        console.log(this.checkedConditionObj.brandChineseNumType, this.checkedConditionObj.brandEnglishNumType);
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column);
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },
      changeSelPrice(val){
        this.curSelPriceVal = val;
        this.minPrice = null;
        this.maxPrice = null;
      },
      resetSelPrice(){
        this.curSelPriceVal = null;
      },
      confirmDiySellPricePop(){
        if(this.curSelPriceVal){
          this.checkedConditionObj.sellMinPrice = Number(this.curSelPriceVal.split('-')[0]);
          this.checkedConditionObj.sellMaxPrice = Number(this.curSelPriceVal.split('-')[1]);
        } else if(Number(this.minPrice) || Number(this.maxPrice)){
          this.checkedConditionObj.sellMinPrice = Number(this.minPrice) || null;
          this.checkedConditionObj.sellMaxPrice = Number(this.maxPrice) || null;
        } else {
          this.checkedConditionObj.sellMinPrice = null;
          this.checkedConditionObj.sellMaxPrice = null;
        }
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column);
          this.homePagination.pageNo = 1;
          console.log(this.checkedConditionObj);
          this.getList();
        })
      },
      changeLnIpt(){
        if(this.lnIptFilter){
          this.labelNameOpts = this.dcLabelNameOpts.filter(item => item.dictLabel.includes(this.lnIptFilter))
        } else {
          this.labelNameOpts = this.dcLabelNameOpts
        }
      },
      selectLnOpt(item){
        this.$set(item, 'active', !item.active)
        this.selLnArr = this.labelNameOpts.filter(item => item.active);
        this.dcLabelNameOpts = JSON.parse(JSON.stringify(this.labelNameOpts));
        console.log(this.selLnArr);
      },
      delLnItem(item,index){
        this.selLnArr.splice(index, 1);
        this.labelNameOpts.forEach(ln=>{
          if(ln.dictValue == item.dictValue){
            this.$set(ln, 'active', false)
          }
        })
        this.dcLabelNameOpts = JSON.parse(JSON.stringify(this.labelNameOpts))
      },
      confirmDiyLnPop(column){
        this.checkedConditionObj.relateLabelIds = this.selLnArr.map(item => item.dictValue).join(',');
        console.log(this.checkedConditionObj.relateLabelIds);
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column);
          this.homePagination.pageNo = 1;
          this.getList();
        })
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
        .colHeadPpText{
          display: flex;
          align-items: center;
          .searIcon{
            width: 14px;
            margin-left: 5px;
            cursor: pointer;
          }
        }
        .headerSelWra{
          &::v-deep .el-input__inner{
            border: none !important;
            font-weight: bold;
            color: #222222;
          }
        }
        .colHeadPriceText{
          display: inline-block;
          .searIcon{
            width: 14px;
            cursor: pointer;
            position: relative;
            top: 2px;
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
  .checkGroup{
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
.diyFilterIptPopoverWrapper{
  width: 280px;
  height: 180px;
  .diyFilterIptCon{
    padding: 20px 20px 10px;
    height: 85px;
    .diyFilterIpt{
      width: 236px;
    }
  }
  .footer{
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px ;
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
.diyTmNamePopoverWrapper{
  width: 300px;
  .diyTmNameCon{
    padding: 20px 15px;
    .diyTit{
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #666666;
      line-height: 26px;
    }
    .diyTmNameList{
      display: flex;
      flex-wrap: wrap;
      .numItem{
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
        &:hover{
          border: 1px solid #FF7200;
        }
        &:nth-child(3n){
          margin-right: 0;
        }
      }
      .bid-band_active{
        background: rgba(255,114,0,0.1);
        border-radius: 2px;
        border: 1px solid #FFD3B0;
        color: #FF7200;
      }
    }
  }
  .footer{
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px ;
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
.diySellPricePopoverWrapper{
  width: 24 0px;
  .diySellPriceCon{
    padding: 20px 15px;
    .iptPrice{
      display: flex;
      align-items: center;
      margin-bottom: 5px;
      .iptWr{
        width: 85px;
      }
      .sep{
        font-size: 12px;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 400;
        color: #222222;
        margin: 0 5px;
      }
    }
    .priceDictLabel{
      height: 36px;
      line-height: 36px;
      background: #ffffff;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #222222;
      cursor: pointer;
      &:hover{
        background: #F6F6F6;
      }
    }
    .actPrice{
      color: #FF7200;
    }
    
  }
  .footer{
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px ;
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
.diyLnPopoverWrapper{
  width: 308px;
  .lnWra{
    padding: 20px 15px;
    .lnIptWr{
      width: 270px;
      .icon-search{
        width: 14px;
        height: 14px;
        position: relative;
        top: 9px;
      }
    }
    .nodata{
      height: 150px;
      margin-top: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #999;
      font-size: 12px;
    }
    .lnOptsWra{
      height: 150px;
      overflow: auto;
      margin-top: 10px;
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
      .lnOpt{
        height: 32px;
        line-height: 32px;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #222222;
        background: #fff;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 10px;
        box-sizing: border-box;
        &:hover{
          background: #F6F6F6;
        }
        .duihao{
          width: 14px;
          height: 14px;
        }
      }
      .lnActive{
        color: #FF7200;
      }
    }
  }
  .footer{
    border-top: 1px solid #E5E5E5;
    padding: 10px 15px ;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .txt{
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #999999;
    }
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
  .selectLnWra{
    margin-top: 5px;
    padding: 10px 15px;
    max-height: 105px;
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
  .selectLnCon{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    .selLnItem{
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
      font-family: PingFangSC, PingFang SC;
      font-weight: 400;
      color: #FF7200;
      
      padding: 0 6px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      &:nth-child(3n){
        margin-right: 0;
      }
      .itm{
        display: inline-block;
        width: 60px;
        font-weight: 400;
        color: #FF7200;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      img{
        width: 8px;
        height: 8px;
        cursor: pointer;
      }
    }
  }
  
}



</style>