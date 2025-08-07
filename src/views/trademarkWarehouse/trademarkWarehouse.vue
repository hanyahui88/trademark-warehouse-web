<template>
  <div v-loading="homeLoading" class="trademarkWarehouse">
    <div class="searchCondition" ref="searchContent">
      <div class="condition-wrapper" ref="conWrapper">
        <div class="flex" style="position: relative;">
        <div class="conditionTitle">筛选条件：</div>
          <div class="condition-info" :class="isOpen?'openedInfo':'closedInfo'">
            <div class="conditionList">
              <div class="checked-group" ref="checkedGroup">
                <span
                  v-for="item in checkedConditionArr"
                  :key="item.id"
                  :title="item.dictLabel"
                  class="checked-group-box"
                >
                  {{ item.dictLabel }}
                  <span
                    style="margin: 0 4px; cursor: pointer;position: absolute;right: 0;"
                    @click="closeCheckCondition(item.type, item)"
                  ><img src="@/assets/images/trademarkWarehouse/icon-cha.png" alt="" /></span>
                </span>
                <span
                  v-if="checkedConditionArr.length"
                  class="checked-group-del"
                  @click="deletedAllSearchCondition"
                >全部清除</span>
              </div>
            </div>
            <div class="ellMore" ref="ellMore">
              <span>...</span>
              <span
                v-if="checkedConditionArr.length"
                class="checked-group-del"
                @click="deletedAllSearchCondition"
              >全部清除</span>
            </div>
          </div>
          <div class="condition-history">
            <span class="saveConditionBtn" @click="showSaveConditionDia()">
              <img src="@/assets/images/trademarkWarehouse/icon-save.png" alt="" /> <span>保存筛选</span>
            </span>
            <el-popover
              placement="bottom-end"
              width="400"
              trigger="click"
              v-model="filterState"
              style="top: 79px"
            >
              <div class="filter-search-box">
                <el-input
                  placeholder="请输入关键字"
                  suffix-icon="el-icon-search"
                  v-model="selectedHistoryConditionSearch"
                >
                </el-input>
                <div class="filter-search-content globalScroll">
                  <div
                    class="filter-item"
                    v-for="(item, index) in historyConditionOptions"
                    v-show="item.conditionName.includes(selectedHistoryConditionSearch)"
                    :key="index"
                    :style="{color: item.id == selectedHistoryCondition ? '#ff7200' : '#222'}"
                    @click="changeSelCondition(item)"
                  >
                    <div class="filter-li">
                      <span class="conditionName">{{ item.conditionName }}</span>
                      <img @click.stop="deleteFilter(item)" src="@/assets/images/common/delete.png" alt=""/>
                    </div>
                  </div>
                </div>
              </div>
              <div class="filter-box" slot="reference">
                <nav class="filter-name">{{ selectedHistoryConditionName ? selectedHistoryConditionName : '已存筛选' }}</nav>
                <i
                  v-if="filterState"
                  class="el-icon-caret-top"
                  style="color: #ff7200"
                ></i>
                <i v-else class="el-icon-caret-bottom"></i>
              </div>
            </el-popover>
          </div>
          <div class="slide">
            <el-tooltip class="item" effect="dark" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()" :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')" alt="" />
            </el-tooltip>
          </div>
        </div>
        <div class="flex conditionContent">
          <div class="mainCondition">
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
              <span class="label">备注</span>
              <el-select v-model="checkedConditionObj.isRemark" @change="changeCondition('isRemark')" placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in remarkOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
              </el-select>
            </div>
            <div class="prependSelect">
              <span class="label">主体类型</span>
              <el-select v-model="checkedConditionObj.applicantType" @change="changeCondition('applicantType')" placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in applicantTypeOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
              </el-select>
            </div>
            <div class="prependSelect">
              <span class="label">挂售状态</span>
              <el-select v-model="checkedConditionObj.upOrDown" size="small" class="selectWra" @change="changeCondition('saleStatusName')" >
                <el-option
                  v-for="item in upOrDownOpts"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                >
                </el-option>
              </el-select>
            </div>

            <el-popover
              ref="riskPopover"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="popoverWrapper">
                <div class="popoverItem">
                  <div class="ppLabel">商标申请量</div>
                  <div class="ppItem">
                    <el-input size="mini" v-model="popoverNumObj.brandApplicantMin" onkeyup="value=value.replace(/\D/g,'')" placeholder="最小值" class="smIpt"></el-input>
                    <span>至</span>
                    <el-input size="mini" v-model="popoverNumObj.brandApplicantMax" placeholder="最大值" class="smIpt"></el-input>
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
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">主体风险 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>

            <el-popover
              ref="datePopover"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="datePopoverVisible"
              @show="showDatePopoverVisible"
              @hide="hideDatePopoverVisible">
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
              <span slot="reference" class="popoverText" @click="datePopoverVisible = true ">日期筛选 <img :src="datePopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopovertmName"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyTmNamePopoverWrapper">
                <div class="diyTmNameCon">
                  <div class="diyTit">中文字数</div>
                  <div class="diyTmNameList">
                    <span
                      v-for="(numItem) in brandChineseNumOpts" :key="numItem.dictValue" class="numItem"
                      :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                      @click="toggleActive(numItem, 'bc')">
                      {{ numItem.dictLabel }}
                    </span>
                  </div>
                  <div class="diyNum">
                    <span class="diyNumText" style="color: #999;">自定义字数：</span>
                    <div class="diyNumInputWra">
                      <el-input
                        v-model="bcNumMin"
                        size="mini"
                        class="diyNumInput"
                        placeholder="最小"
                        onkeyup="value=value.replace(/\D/g,'')"
                        @input="handleInputNum($event,'bc')"
                      ></el-input>
                      <span style="margin: 0 5px;"> - </span>
                      <el-input
                        v-model="bcNumMax"
                        size="mini"
                        class="diyNumInput"
                        placeholder="最大"
                        onkeyup="value=value.replace(/\D/g,'')"
                        @input="handleInputNum($event,'bc')"
                      ></el-input>
                    </div>
                  </div>
                  <div class="diyTit">英文字数</div>
                  <div class="diyTmNameList">
                    <span
                      v-for="(numItem) in brandEngNumOpts" :key="numItem.dictValue" class="numItem"
                      :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                      @click="toggleActive(numItem, 'be')">
                      {{ numItem.dictLabel }}
                    </span>
                  </div>
                  <div class="diyNum">
                    <span class="diyNumText" style="color: #999;">自定义字数：</span>
                    <div class="diyNumInputWra">
                      <el-input
                        v-model="beNumMin"
                        size="mini"
                        class="diyNumInput"
                        placeholder="最小"
                        onkeyup="value=value.replace(/\D/g,'')"
                        @input="handleInputNum($event,'be')"
                      ></el-input>
                      <span style="margin: 0 5px;"> - </span>
                      <el-input
                        v-model="beNumMax"
                        size="mini"
                        class="diyNumInput"
                        placeholder="最大"
                        onkeyup="value=value.replace(/\D/g,'')"
                        @input="handleInputNum($event,'be')"
                      ></el-input>
                    </div>
                  </div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDiyTmName('')">重置</span>
                  <span class="confirmBtn" @click="confirmDiyTmNamePop('', 'tmName')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">商标字数 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>

            <el-popover
              ref="riskPopoverregNo"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyFilterIptPopoverWrapper">
                <div class="diyFilterIptCon">
                  <el-input type="textarea" v-model="diyRegNoIpt" class="diyFilterIpt diyRegNoIptSty" placeholder="请输入筛选内容，多项换行符分割" size="small" :autosize="{ minRows: 4, maxRows: 4}"></el-input>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDiyFilterPop('', 'regNo')">重置</span>
                  <span class="confirmBtn" @click="confirmDiyFilterPop('', 'regNo')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">申请号 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <nice-all-type-dialog ref="niceAllTypeDialog" place="top" :checked-type="checkedSmallType" @changeTypes="changeTypes"></nice-all-type-dialog>

            <el-popover
              ref="riskPopoverstructName"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="brandStructOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in brandStructOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'structName')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'structName')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">商标形式 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverstatusName"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="statusNameOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in statusNameOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'statusName')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'statusName')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">法律状态 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoversellStatus"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="sellStatusOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in sellStatusOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'sellStatus')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'sellStatus')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">销售状态 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoversellPrice"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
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
                  <span class="resetBtn" @click="resetDiySellPrice('', 'sellPrice')">重置</span>
                  <span class="confirmBtn" @click="confirmDiySellPricePop('', 'sellPrice')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">销售价格 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>

            <el-popover
              ref="riskPopoverbrandDefinition"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyFilterIptPopoverWrapper">
                <div class="diyFilterIptCon">
                  <div class="">
                    <div class="bdIptTypeWra">
                      <div v-for="(mul) in bdIptTypeOpts" :key="mul.dictValue" class="bdIptTypeItem"
                        :class="{ 'bdTypeAct': (mul.dictValue == bdIptType)}" @click="changeBdIptType(mul.dictValue)">{{mul.dictLabel}}</div>
                    </div>
                    <el-input v-if="bdIptType != '2'" v-model="diyBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入包含关键词..." size="small"></el-input>
                    <el-input v-if="bdIptType != '1'" v-model="diyNoBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入不含关键词..." size="small"></el-input>
                  </div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDiyFilterPop('', 'brandDefinition')">重置</span>
                  <span class="confirmBtn" @click="confirmDiyFilterPop('', 'brandDefinition')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">品牌释义 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverscope"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyFilterIptPopoverWrapper">
                <div class="diyFilterIptCon">
                  <el-input v-model="diyScopeIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDiyFilterPop('', 'scope')">重置</span>
                  <span class="confirmBtn" @click="confirmDiyFilterPop('', 'scope')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">适用范围 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverremark"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyFilterIptPopoverWrapper">
                <div class="diyFilterIptCon">
                  <el-input v-model="diyRemarkIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="resetDiyFilterPop('', 'remark')">重置</span>
                  <span class="confirmBtn" @click="confirmDiyFilterPop('', 'remark')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">备注 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>

            <el-popover
              ref="riskPopoverlabelNames"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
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
                    <span class="resetBtn" @click="resetDiyLn('', 'labelNames')">重置</span>
                    <span class="confirmBtn" @click="confirmDiyLnPop('', 'labelNames')">确认</span>
                  </span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">所属标签 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverdownReason"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="reasonDelistOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in reasonDelistOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'downReason')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'downReason')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">下架原因 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverattrName"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="attrNameOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in attrNameOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'attrName')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'attrName')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">商标属性 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
            <el-popover
              ref="riskPopoverstoreName"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="riskPopoverVisible"
              @show="showRiskPopoverVisible"
              @hide="hideRiskPopoverVisible"
              >
              <div class="diyMulPopoverWrapper">
                <div v-if="storeNameOpts.length > 0" class="diyMulCon">
                  <div v-for="(mul) in storeNameOpts" :key="mul.dictValue" class="mulDictLabel"
                  :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop('', 'storeName')">取消</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop('', 'storeName')">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="riskPopoverVisible = true ">所属仓库 <img :src="riskPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
          </div>
          <!-- <div class="mainCondition">
            
          </div> -->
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
            <!-- <div class="associatSearchIcon" @click="handleSelIpt()">
              <img src="@/assets/images/trademarkWarehouse/icon-search-white.png" class="searchBtn" alt="" />
            </div> -->
            <div class="graphicRetrieval" @click="showImageCropper=true">
              <img src="@/assets/images/trademarkWarehouse/camera.png" class="searchBtn" alt="" />
              图形检索
            </div>
            <div class="mainSearchBtn" @click="handleSelIpt()">
              <img src="@/assets/images/trademarkWarehouse/icon-search-white.png" class="searchBtn" alt="" /> 搜索
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="toolBars">
        <div class="toolBarsLeft"></div>
        <div class="toolBarsRight">
          <el-popover
            placement="bottom-end"
            width="200"
            trigger="click"
          >
            <div class="checkboxGroupPopoverContent">
              <div class="info">请选择列表中要展示的信息</div>
              <div class="checkGroup">
                <el-checkbox-group
                  v-model="colOptions1"
                  class="headerCheckboxGroup"
                >
                  <el-checkbox
                    v-for="item in colSelect1"
                    :key="item"
                    :label="item"
                    :disabled="disabledColArr.includes(item)"
                  >
                  </el-checkbox>
                </el-checkbox-group>
              </div>
            </div>
            <span slot="reference" title="筛选列" class="filterIconWra"> <span class="filterIcon"></span> </span>
          </el-popover>


          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_remark')" size="small" class="defaultBtn" @click="showBatchRemarkDia()">批量备注</el-button>

          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_import_picture')" size="small" class="plainBtn" @click="showUpload('image')">批量导入图片</el-button>
          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_import_brand')" size="small" class="plainBtn" @click="showUpload('brand')">批量导入商标</el-button>

          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_label')" size="small" class="normalBtn" @click="showBatchAddLabelDia()">批量添加标签</el-button>
          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_attr')" size="small" class="normalBtn" @click="showBatchAttrDia('attr')">批量分配属性</el-button>
          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_wh')" size="small" class="normalBtn" @click="showBatchAttrDia('store')">批量分配仓库</el-button>
          <!-- <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_export')" size="small" class="normalBtn" @click="showBatchExportDia()">批量导出Excel</el-button> -->
          <el-dropdown @command="handleCommand" class="dropdownBtn"
            v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_export')">
            <el-button class="normalBtn dorpBtn">
              批量导出数据<i class="el-icon-arrow-down el-icon--right"></i>
            </el-button>
            <el-dropdown-menu slot="dropdown" style="width: 110px;">
              <el-dropdown-item command="excel">导出Excel</el-dropdown-item>
              <el-dropdown-item command="record">导出记录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>

          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_9gg')" size="small" class="mainBtn" @click="toNineGrid()">制作九宫格</el-button>
          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_up')" size="small" class="mainBtn" @click="showBatchUDDia(1)">批量上架</el-button>
          <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_wh_wh_down')" size="small" class="mainBtn" @click="showBatchUDDia(0)">批量下架</el-button>

        </div>
      </div>
      <div class="table-content" ref="tableContent">
        <el-table
          :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row row-key="idStr"
          @selection-change="handleSelectionChange1" @sort-change="handleSortChange">
          <el-table-column type="selection" width="50" align="center" :reserve-selection="true"></el-table-column>

          <template v-for="(column) in colData1">

          <el-table-column
            v-if="column && column.show" :fixed="column.isFixed"
            :label="column.label" :key="column.label" :prop="column.prop"
            :sortable="column.sortable" :align="column.align" :min-width="column.width">
            <template #header>
              <div v-if="column.prop == 'intClsName'">
                <nice-all-type-dialog ref="niceAllTypeDialog" :checked-type="checkedSmallType" @changeTypes="changeTypes"></nice-all-type-dialog>
              </div>
              <div v-else-if="column.prop == 'regNo' || column.prop=='brandDefinition' || column.prop == 'scope' || column.prop == 'remark'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)"
                  >
                  <div class="diyFilterIptPopoverWrapper">
                    <div class="diyFilterIptCon">
                      <el-input v-if="column.prop == 'regNo'" type="textarea" v-model="diyRegNoIpt" class="diyFilterIpt diyRegNoIptSty" placeholder="请输入筛选内容，多项换行符分割" size="small" :autosize="{ minRows: 4, maxRows: 4}"></el-input>
                      <!-- <el-input v-if="column.prop == 'brandDefinition'" v-model="diyBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input> -->
                      <el-input v-if="column.prop == 'scope'" v-model="diyScopeIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                      <el-input v-if="column.prop == 'remark'" v-model="diyRemarkIpt" class="diyFilterIpt" placeholder="请输入筛选内容" size="small"></el-input>
                      <div v-if="column.prop == 'brandDefinition'" class="">
                        <div class="bdIptTypeWra">
                          <div v-for="(mul) in bdIptTypeOpts" :key="mul.dictValue" class="bdIptTypeItem"
                            :class="{ 'bdTypeAct': (mul.dictValue == bdIptType)}" @click="changeBdIptType(mul.dictValue)">{{mul.dictLabel}}</div>
                        </div>
                        <!-- <el-select size="small" class="bdIptTypeSelect" v-model="bdIptType">
                          <el-option
                            v-for="item in bdIptTypeOpts"
                            :key="item.dictValue"
                            :label="item.dictLabel"
                            :value="item.dictValue"
                          >
                          </el-option>
                        </el-select> -->
                        <el-input v-if="bdIptType != '2'" v-model="diyBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入包含关键词..." size="small"></el-input>
                        <el-input v-if="bdIptType != '1'" v-model="diyNoBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入不含关键词..." size="small"></el-input>
                      </div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="resetDiyFilterPop(column)">重置</span>
                      <span class="confirmBtn" @click="confirmDiyFilterPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'structName'" :title="column.label">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="brandStructOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in brandStructOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'saleStatusName'">
                <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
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
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="attrNameOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in attrNameOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'downReason'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="reasonDelistOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in reasonDelistOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'tmName'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyTmNamePopoverWrapper">
                    <div class="diyTmNameCon">
                      <div class="diyTit">中文字数</div>
                      <div class="diyTmNameList">
                        <span
                          v-for="(numItem) in brandChineseNumOpts" :key="numItem.dictValue" class="numItem"
                          :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                          @click="toggleActive(numItem, 'bc')">
                          {{ numItem.dictLabel }}
                        </span>
                      </div>
                      <div class="diyNum">
                        <span class="diyNumText" style="color: #999;">自定义字数：</span>
                        <div class="diyNumInputWra">
                          <el-input
                            v-model="bcNumMin"
                            size="mini"
                            class="diyNumInput"
                            placeholder="最小"
                            onkeyup="value=value.replace(/\D/g,'')"
                            @input="handleInputNum($event,'bc')"
                          ></el-input>
                          <span style="margin: 0 5px;"> - </span>
                          <el-input
                            v-model="bcNumMax"
                            size="mini"
                            class="diyNumInput"
                            placeholder="最大"
                            onkeyup="value=value.replace(/\D/g,'')"
                            @input="handleInputNum($event,'bc')"
                          ></el-input>
                        </div>
                      </div>
                      <div class="diyTit">英文字数</div>
                      <div class="diyTmNameList">
                        <span
                          v-for="(numItem) in brandEngNumOpts" :key="numItem.dictValue" class="numItem"
                          :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                          @click="toggleActive(numItem, 'be')">
                          {{ numItem.dictLabel }}
                        </span>
                      </div>
                      <div class="diyNum">
                        <span class="diyNumText" style="color: #999;">自定义字数：</span>
                        <div class="diyNumInputWra">
                          <el-input
                            v-model="beNumMin"
                            size="mini"
                            class="diyNumInput"
                            placeholder="最小"
                            onkeyup="value=value.replace(/\D/g,'')"
                            @input="handleInputNum($event,'be')"
                          ></el-input>
                          <span style="margin: 0 5px;"> - </span>
                          <el-input
                            v-model="beNumMax"
                            size="mini"
                            class="diyNumInput"
                            placeholder="最大"
                            onkeyup="value=value.replace(/\D/g,'')"
                            @input="handleInputNum($event,'be')"
                          ></el-input>
                        </div>
                      </div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="resetDiyTmName(column)">重置</span>
                      <span class="confirmBtn" @click="confirmDiyTmNamePop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'sellPrice'" style="display: inline-block;">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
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
                      <span class="resetBtn" @click="resetDiySellPrice(column)">重置</span>
                      <span class="confirmBtn" @click="confirmDiySellPricePop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPriceText" @click.stop.prevent="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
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

              <div v-else-if="column.prop == 'statusName'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="statusNameOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in statusNameOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPpText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'sellStatus'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="sellStatusOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in sellStatusOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPriceText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" style="width: 10px;" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else-if="column.prop == 'storeName'">
                <el-popover
                  :ref="'diyPopover' + column.prop"
                  placement="bottom"
                  width="200"
                  :visible.sync="column.showDiyFilter"
                  @show="() => showDiyFilterPop(column)"
                  @hide="() => hideDiyFilterPop(column)">
                  <div class="diyMulPopoverWrapper">
                    <div v-if="storeNameOpts.length > 0" class="diyMulCon">
                      <div v-for="(mul) in storeNameOpts" :key="mul.dictValue" class="mulDictLabel"
                      :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">{{mul.dictLabel}}({{ mul.count }})</div>
                    </div>
                    <div v-else class="diyMulCon">
                      <div class="nd">暂无数据</div>
                    </div>
                    <div class="footer">
                      <span class="resetBtn" @click="hideDiyFilterPop(column)">取消</span>
                      <span class="confirmBtn" @click="confirmDiyMulPop(column)">确认</span>
                    </div>
                  </div>
                  <span slot="reference" class="colHeadPriceText" @click="showDiyFilterPop(column)">
                    {{ column.label }}
                    <img class="searIcon" :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')" alt="" />
                  </span>
                </el-popover>
              </div>
              <div v-else style="display: inline-block;">{{ column.label }}</div>
            </template>

            <template slot-scope="scope">
              <div v-if="column.prop == 'brandDrawImage' || column.prop == 'brandEffectImage'">
                <span v-if="scope.row[column.prop]" class="imgItem" @click="showImg(scope.row[column.prop])">
                  <img :src="scope.row[column.prop+'Thumbnail'].indexOf('.pdf') >-1 ? pdf : (scope.row[column.prop+'Thumbnail'].indexOf('http') > -1 ? scope.row[column.prop+'Thumbnail'] : toBaseUrl + scope.row[column.prop+'Thumbnail'])" alt="" />
                </span>
                <span v-else>--</span>
              </div>
              <div class="mulEllipsis" v-else-if="column.prop == 'brandDefinition' || column.prop == 'scope' || column.prop == 'goodCode' || column.prop == 'labelNames' || column.prop == 'attrName' || column.prop == 'storeName' || column.prop == 'remark' || column.prop == 'downReason'">
                <el-tooltip class="item" popper-class="diyTooltip" effect="dark" :content="scope.row[column.prop] || '--'" placement="top">
                  <span class="mulEllipsis">{{ scope.row[column.prop] || '--' }}</span>
                </el-tooltip>
              </div>
              <div v-else-if="column.prop == 'regNo'" class="ellipsis">
                <span v-if="scope.row.country == '中国'" style="cursor: pointer;text-decoration: underline;" @click="goodsDetail(scope.row)">{{ scope.row[column.prop] || '--' }}</span>
                <span v-else style="cursor: not-allowed;">{{ scope.row[column.prop] || '--' }}</span>
              </div>
              <div class="mulEllipsis" :title="scope.row[column.prop] / 100" v-else-if="column.prop == 'sellPrice'">
                {{ scope.row[column.prop] ? scope.row[column.prop] / 100 : '--' }}
              </div>
              <div v-else class="ellipsis" :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}</div>
            </template>
          </el-table-column>
          </template>

          <el-table-column label="操作" width="100" align="center" fixed="right">
            <template slot-scope="scope">
              <el-button
                size="small"
                type="text"
                @click="goBrandInfo(scope.row)"
              >详情</el-button>
            </template>
          </el-table-column>

          <div slot="empty" class="empty">
            <div class="no-data-img">
              <img
                src="@/assets/images/trademarkWarehouse/img-no-data.png"
                alt=""
              />
            </div>
          </div>
        </el-table>
      </div>
    </div>

    <div class="homePaginationWra">
      <div class="pageFooter">
        <div style="display: flex; align-items: center;">
          <div v-show="multipleSelection1.length > 0" class="selTot">已选<span> {{multipleSelection1.length}} </span>条记录</div>
          <div v-show="multipleSelection1.length > 0" class="clearBtn" @click="clearSelection">清空已选</div>
        </div>
        <g-pagination :query-params="homePagination" :user-page-sizes="[20, 50, 60, 90, 100, 300, 500, 1000]" @handlePaginationChange="handlePaginationChange"></g-pagination>
      </div>
    </div>

    <div v-if="imgStr" id="search-img" v-commonDrag class="search-img-box">
      <div class="img-title">检索原图 <img class="closeImg" @click="closePicture()" src="@/assets/images/common/icon-close-ccc.png" alt="" /></div>
      <div class="img-bottom-box">
        <el-upload
          action=""
          ref="qlUpload"
          :auto-upload="false"
          :on-change="onCertificateChange"
          :show-file-list="false">
          <div id="reUploadCover" class="before-upload" @mouseover="handleMouseover" @mouseleave="handleMouseleave">
            <img alt="" class="upload-img" :src="imgStr" />
            <div class="mouseoverBox" v-if="showHoverPayload" @click.stop="reUploadCover()">
              <span class="reLoadBtn" @click.stop="reUploadCover()">重新上传</span>
            </div>
          </div>
        </el-upload>
      </div>
    </div>
    <el-dialog
      v-loading="homeLoading"
      :visible.sync="showSaveConditionDiaVisible"
      width="342px"
      top="25vh"
      title="保存筛选条件"
      :show-close="true"
      :append-to-body="false"
      :close-on-click-modal="false"
      class="dialogWrapper"
    >
      <div class="lineItem">
        <div class="label"><span style="color: red;">*</span> 自定义筛选名称</div>
        <div class="con">
          <el-input v-model="conditionName" type="text" size="small" class="ipt" placeholder="请输入，50字以内" maxlength="50" show-word-limit></el-input>
        </div>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="closeSaveDia()">取消</el-button>
        <el-button class="btn" size="small" type="primary" @click="handleSubmitSaveDia()">确认</el-button>
      </div>
    </el-dialog>

    <el-dialog
      :visible.sync="imgShow"
      width="550px"
      top="25vh"
      :show-close="false"
      :append-to-body="false"
      :close-on-click-modal="true"
      class="imgShowDialog"
      @close="imgShow = false, imgUrl = ''"
    >
      <div class="imgCon">
        <img :src="imgUrl" alt="" />
      </div>
    </el-dialog>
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

    <batch-remark-dia :show-visible="showBatchRemarkDiaVisible" :id-str-list="idStrList" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batch-remark-dia>
    <batch-up-down-dia :show-visible="showBatchUDDiaVisible" :id-str-list="idStrList" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batch-up-down-dia>
    <batch-label-dia :show-visible="showBatchAddLabelDiaVisible" :id-str-list="idStrList" :cls="intClsList[0]+''" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batch-label-dia>
    <batch-attr-dia :show-visible="showBatchAttrDiaVisible" :id-str-list="idStrList" :batch-type="batchType" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batch-attr-dia>

    <batch-upload-dia :show-visible="showBatchUploadDiaVisible" :file-type="fileType" @closeUploadDialog="closeUploadDialog" @updateSuccess="refreshWarehouseList" @openImportHistoryListDia="openImportHistoryListDia"></batch-upload-dia>
    <batch-export-record-dia :show-visible="showBatchExportRecordVisible" @closeDialog="closeDialog"></batch-export-record-dia>
    <batch-export-dia :show-visible="showBatchExportDiaVisible" :id-str-list="idStrList" @closeDialog="closeExportDialog" @updateSuccess="refreshWarehouseList"></batch-export-dia>
    <import-history-list-dia :dia-visible="importHistoryListVisible" :file-type="fileTypeHis" @closeImpHisDialog="closeImpHisDialog"></import-history-list-dia>
    <!-- 图形检索 -->
    <picture-cropper-dia ref="pictureCropperDia" :show-visible="showImageCropper" @closeDialog="closeDialog" @searchListByTmid="searchListByTmid"></picture-cropper-dia>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import PictureCropperDia from './components/pictureCropperDia.vue'
import GPagination from '@/components/g-pagination';
import NiceAllTypeDialog from "./components/niceAllTypeDialog.vue";
import BatchRemarkDia from "./components/batchRemarkDia.vue";
import BatchUpDownDia from './components/batchUpDownDia';
import BatchAttrDia from './components/batchAttrDia';
import BatchLabelDia from './components/batchLabelDia';
import BatchUploadDia from './components/batchUploadDia';
import BatchExportDia from './components/batchExportDia';
import importHistoryListDia from './components/importHistoryListDia';
import BatchExportRecordDia from "./components/batchExportRecordDia.vue";
import pdf from "@/assets/images/common/icon-pdf.png";
import * as type from "@/store/mutation-types";
import { mapState } from 'vuex';

import { sysDict, addRedisData, imgUpload } from '@/apis/common/common';
import { getWarehousePageList, getBaseAttrList, getBaseLabelList, getWarehouseFieldCount, brandUpOrDown, getConditionList, saveCondition, getBrandEncryptionKey, batchRemove } from '@/apis/trademarkWarehouse/trademarkWarehouse';
let CHECKED_CON_MAP = new Map();
  export default {
    name: '',
    components: {
      GPagination,
      NiceAllTypeDialog,
      BatchRemarkDia,
      BatchUpDownDia,
      BatchAttrDia,
      BatchLabelDia,
      BatchUploadDia,
      BatchExportDia,
      PictureCropperDia,
      importHistoryListDia,
      BatchExportRecordDia,
    },
    data() {
      return {
        imgStr: null,
        searchTmids:'',
        getBaseLabelListFnThrot:false,
        chosenGroupIds: [],
        brandAttrDictValue: [],
        importHistoryListVisible:false,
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
        removeTagFlag:false,
        deleteFilterObj:null,
        initialImg: null,  // 本地图片用require,链接地址不用
        showImageCropper: false,
        homeLoading: false,
        homePagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        isOpen: true,
        selectedHistoryCondition: '',
        selectedHistoryConditionSearch: "",
        selectedHistoryConditionName: "",
        historyConditionOptions: [],
        dcHistoryConditionOptions: [],

        // 已选条件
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

        },

        bcNumMin: '',
        bcNumMax: '',
        beNumMin: '',
        beNumMax: '',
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
        iptTypeOptions: [{ dictValue: '1', dictLabel: '商标名包含' },{ dictValue: '2', dictLabel: '商标名不含' },{ dictValue: '3', dictLabel: '商标名包含且不含' },{ dictValue: '4', dictLabel: '申请人名' }],
        vague: '',
        vagueA: '',
        vagueB: '',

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
          {dictLabel: '无释义',dictValue: 0}
        ],
        remarkOpts: [
          {dictLabel: '全部',dictValue: null},
          {dictLabel: '有备注',dictValue: 1},
          {dictLabel: '无备注',dictValue: 0}
        ],
        reasonDelistOpts:[
          {dictLabel: '交易成功',dictValue: 1},
          {dictLabel: '官方核准转让',dictValue: 2},
          {dictLabel: '主体有风险',dictValue: 3},
          {dictLabel: '商标被异议',dictValue: 4},
          {dictLabel: '商标被撤三',dictValue: 5},
          {dictLabel: '其它',dictValue: 6},
        ],
        applicantTypeOpts: [],

        riskPopoverVisible: false,

        datePopoverVisible: false,
        pickerOptions: this.pickerOptions,
        dateType: '1',
        dateTypeOpts: [{ dictValue: '1', dictLabel: '申请日期' },{ dictValue: '2', dictLabel: '初审日期' },{ dictValue: '3', dictLabel: '注册日期' },{ dictValue: '4', dictLabel: '上架日期' },{ dictValue: '5', dictLabel: '下架日期' },{ dictValue: '6', dictLabel: '成交日期' }],
        dateRange: null,

        cgList: [],
        checkedSmallType: [],

        diyRegNoIpt: '',

        bdIptType: '1',
        bdIptTypeOpts: [{ dictValue: '1', dictLabel: '包含' },{ dictValue: '2', dictLabel: '不含' },{ dictValue: '3', dictLabel: '包含且不含' }],
        diyBrandDefinitionIpt: '',
        diyNoBrandDefinitionIpt: '',
        diyScopeIpt: '',
        diyRemarkIpt: '',
        brandStructOpts: [],
        suoshuduankouOpts: [],
        upOrDownOpts: [
          { dictValue: null, dictLabel: '挂售状态' },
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
        selTmpList: [],

        statusNameOpts: [],
        sellStatusOpts: [],
        storeNameOpts: [],


        colFilterVisible: false,
        colData1: [
          {label: '商标名称',prop: 'tmName',width: "120",isFixed:true,sortable: false, align:'left',show: false,showDiyFilter: false},
          {label: '申请号',prop: 'regNo',width: "80",isFixed:true,sortable: false, align:'left',show: false,showDiyFilter: false},
          {label: '商标类别',prop: 'intClsName',width: "100",isFixed:true,sortable: false, align:'left',show: false,showDiyFilter: false},
          {label: '商标形式',prop: 'structName', width: "105",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},

          {label: '图样效果图',prop: 'brandDrawImage',width: "130",isFixed:false,sortable: false, align:'left',show: false},
          {label: '法律状态',prop: 'statusName', width: "110",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '销售状态',prop: 'sellStatus', width: "110",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '销售价格',prop: 'sellPrice',width: "120",isFixed:false,sortable: 'custom', align:'left',show: false, showDiyFilter: false},
          {label: '挂售状态',prop: 'saleStatusName', curSelect: null, width: "105",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '申请日期',prop: 'appDate',width: "110",isFixed:false,sortable: false, align:'left',show: false},
          {label: '初审日期',prop: 'announcementDate',width: "110",isFixed:false,sortable: false, align:'left',show: false},
          {label: '注册日期',prop: 'regDate',width: "110",isFixed:false,sortable: false, align:'left',show: false},
          {label: '上架日期',prop: 'upDate',width: "120",isFixed:false,sortable: false, align:'left',show: false},
          {label: '下架日期',prop: 'downDate',width: "120",isFixed:false,sortable: false, align:'left',show: false},
          {label: '成交日期',prop: 'tradeDate',width: "110",isFixed:false,sortable: false, align:'left',show: false},
          {label: '咨询次数',prop: 'consultNum',width: "100",isFixed:false,sortable: 'custom', align:'left',show: false},
          {label: '品牌释义',prop: 'brandDefinition',width: "180",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '适用范围',prop: 'scope',width: "180",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '所属群组',prop: 'goodCode',width: "180",isFixed:false,sortable: false, align:'left',show: false},
          {label: '所属标签',prop: 'labelNames',width: "180",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '下架原因',prop: 'downReason',width: "180",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '商标属性',prop: 'attrName', width: "105",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '所属仓库',prop: 'storeName', width: "120",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
          {label: '申请人名',prop: 'applicantName',width: "150",isFixed:false,sortable: false, align:'left',show: false},
          {label: '来源方式',prop: 'source',width: "100",isFixed:false,sortable: false, align:'left',show: false},
          {label: '应用效果图',prop: 'brandEffectImage',width: "130",isFixed:false,sortable: false, align:'left',show: false},
          {label: '备注',prop: 'remark',width: "180",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
        ],
        tableData1: [],
        multipleSelection1: [],
        colSelect1: [],
        colOptions1: [],
        disabledColArr: ['商标名称','申请号','商标类别'], // 禁用选择的列

        idStrList: [],
        intClsList: [],
        showBatchRemarkDiaVisible: false,
        showBatchUDDiaVisible: false,
        status: null,
        showBatchAddLabelDiaVisible: false,

        showBatchAttrDiaVisible: false,
        batchType: '',

        showSaveConditionDiaVisible: false,
        conditionName: '',

        imgUrl: '',
        imgShow: false,
        timer: null,
        imgPrefix: 'https://tm-files.oss-cn-beijing.aliyuncs.com/',
        toBaseUrl: "https://tm-other.oss-cn-beijing.aliyuncs.com/",

        showBatchUploadDiaVisible: false,
        showBatchExportDiaVisible:false,
        fileType: '',
        fileTypeHis: '',

        showBatchExportRecordVisible: false,

        screenWidth: '',
        screenHeight: '',
        filterState: false,
        labelNameOptsSave: [],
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
        localStorage.setItem('whHomeFieldList_'+document.domain, JSON.stringify(valArr));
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
        handler(newVal){
          if(this.checkedConditionArr.length > 0){
            if(this.isOpen){
              this.$nextTick(()=>{
                let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
                if(checkedGroupH > 36){
                  this.setTableHeight();
                  if(this.screenWidth >= 1575){
                    this.setSearchContentHeight(292);
                  } else {
                    this.setSearchContentHeight(292);
                  }
                } else {
                  this.setTableHeight('default');
                  if(this.screenWidth >= 1575){
                    this.setSearchContentHeight(222);
                  } else {
                    this.setSearchContentHeight(222);
                  }
                }
              })
            } else {
              if(this.isOpen){
                this.setTableHeight('default');
                if(this.screenWidth >= 1575){
                  this.setSearchContentHeight(222);
                } else {
                  this.setSearchContentHeight(222);
                }
              } else {
                this.setTableHeight('init');
                this.setSearchContentHeight(60);
              }
            }
          } else {
            if(this.isOpen){
              this.setTableHeight('default');
              if(this.screenWidth >= 1575){
                this.setSearchContentHeight(222);
              } else {
                this.setSearchContentHeight(222);
              }
            } else {
              this.setTableHeight('init');
              this.setSearchContentHeight(60);
            }
          }
          this.$nextTick(()=>{
            let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
            if(checkedGroupH > 36){
              if(!this.isOpen){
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
            newVal.forEach(val=>{
              this.labelNameOpts.forEach(ln=>{
                if(val == ln.dictValue){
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
        handler(newVal, oldVal){
          if(this.checkedConditionArr.length > 0){
            let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
            if(this.isOpen){
              if(checkedGroupH > 36){
                this.setTableHeight();
                if(this.screenWidth >= 1575){
                  this.setSearchContentHeight(292);
                } else {
                  this.setSearchContentHeight(292);
                }
              } else {
                this.setTableHeight('default');
                if(this.screenWidth >= 1575){
                  this.setSearchContentHeight(222);
                } else {
                  this.setSearchContentHeight(222);
                }
              }
            } else {
              if(this.isOpen){
                this.setTableHeight('default');
                if(this.screenWidth >= 1575){
                  this.setSearchContentHeight(222);
                } else {
                  this.setSearchContentHeight(222);
                }
              } else {
                this.setTableHeight('init');
                this.setSearchContentHeight(60);
              }
            }
          } else {
            if(this.isOpen){
              this.setTableHeight('default');
              if(this.screenWidth >= 1575){
                this.setSearchContentHeight(222);
              } else {
                this.setSearchContentHeight(222);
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
      window.onresize = () => {
        return (() => {
          this.screenWidth = document.body.clientWidth;
          this.screenHeight = document.body.clientHeight;
        })();
      };
      this.pickerOptions = base.pickerOptions;

      this.getConditionListFn();
      this.querySearchCondition();
      this.getBaseAttrListFn();
      this.getBaseLabelListFn();
      this.$nextTick(()=>{
        this.setTableHeight('default');
      })
    },

    methods: {
      toggleOpen(){
        this.isOpen = !this.isOpen;
        let checkedGroupH = this.$refs.checkedGroup.offsetHeight;
        if(this.isOpen){
          this.$refs.ellMore.style.display = 'none';

          if(checkedGroupH > 36){
            this.setTableHeight();
            if(this.screenWidth >= 1575){
              this.setSearchContentHeight(292);
            } else {
              this.setSearchContentHeight(292);
            }
          } else {
            this.setTableHeight('default');
            if(this.screenWidth >= 1575){
              this.setSearchContentHeight(222);
            } else {
              this.setSearchContentHeight(222);
            }
          }
        } else {
          if(checkedGroupH > 36){
            if(!this.isOpen){
              this.$refs.ellMore.style.display = 'block';
            } else {
              this.$refs.ellMore.style.display = 'none';
            }
          }
          this.setTableHeight('init');
          this.setSearchContentHeight(60);
        }
      },
      // 处理表头
      handleTableHead1(){
        var _this = this;
        let storageWhFieldList = JSON.parse(localStorage.getItem('whHomeFieldList_'+document.domain));
        let defaultFieldList = ["商标名称","申请号","商标类别","商标形式","图样效果图","法律状态","销售价格","品牌释义","适用范围"];
        let newArr = storageWhFieldList && storageWhFieldList.length > 0 ? storageWhFieldList : defaultFieldList;
        for (let i = 0; i < _this.colData1.length; i++) {
          _this.colSelect1.push(_this.colData1[i].label);
          for(let j = 0; j < newArr.length; j++){
            if(newArr[j] == _this.colData1[i].label){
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
          if(type == 'default'){
            if(this.screenWidth >= 1575){
              // 多了两行
              tableDom.style.height = 'calc(100vh - 370px)';
            } else {
              tableDom.style.height = 'calc(100vh - 372px)';
            }
          } else if(type == 'init'){
            tableDom.style.height = 'calc(100vh - 210px)';
          } else {
            if(this.screenWidth >= 1575){
              tableDom.style.height = 'calc(100vh - 440px)';
            } else {
              tableDom.style.height = 'calc(100vh - 442px)';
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

      handleSelectionChange1(val){
        this.multipleSelection1 = val;
        this.idStrList = [];
        this.intClsList = [];
        this.multipleSelection1.forEach(item=>{
          this.idStrList.push(item.idStr);
          this.intClsList.push(item.intCls);
        })
      },
      clearSelection(){
        this.multipleSelection1 = [];
        this.idStrList = [];
        this.intClsList = [];
        this.$refs.tableDataRef1.clearSelection();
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
        var that = this;
        that.homeLoading = true;

        this.tableData1 = []
        let params = {
          ...that.checkedConditionObj,
          fieldSort: that.fieldSort,
          sort: that.sort,
          departmentId: that.roleDepartmentId || this.$store.state.userInfo.roleDepartmentId,
          pageNo: that.homePagination.pageNo,
          pageSize: that.homePagination.pageSize,
          userIdStr: that.warehouseLoginInfoOffice.userId
        }
        if(this.searchTmids.length>0){
          params['regNosByGraphSearch'] = this.searchTmids
        }
        getWarehousePageList(params).then(res=>{
          that.homeLoading = false;
          if(res.code=='00000'){
            that.tableData1 = res.data.records || [];
            that.tableData1.forEach(item=>{
              item.brandDrawImageThumbnail = item.brandDrawImage ? item.brandDrawImage+'?x-oss-process=image/resize,w_100' : item.brandDrawImage;
              item.brandEffectImageThumbnail = item.brandEffectImage ? item.brandEffectImage+'?x-oss-process=image/resize,w_100' : item.brandEffectImage;
            })
            that.homePagination.total = res.data.total;
          }
        })
      },
      getWarehouseFieldCountFn(){
        var that = this;
        let params = {
          ...this.checkedConditionObj,
          departmentId: that.roleDepartmentId || that.$store.state.userInfo.roleDepartmentId,
          pageNo: 1,
          pageSize: 999,
          userIdStr: that.warehouseLoginInfoOffice.userId
        }
        if(this.searchTmids.length>0){
          params['regNosByGraphSearch'] = this.searchTmids
        }
        getWarehouseFieldCount(params).then(res=>{
          if(res.code=='00000'){
            let arr = res.data;
            console.log(this.checkedConditionObj);
            arr.forEach(item=>{
              if(item.key == 'lawStatus'){
                if(this.checkedConditionObj.statusName && this.checkedConditionObj.statusName.length > 0){
                  this.checkedConditionObj.statusName.forEach(valueA => {
                    item.fieldCount.forEach(objB => {
                      if (valueA === objB.dictValue) {
                        objB.active = true;
                      }
                    });
                  });
                  this.statusNameOpts = item.fieldCount;
                } else {
                  this.statusNameOpts = item.fieldCount;
                }
              } else if(item.key == 'sellStatus'){
                if(this.checkedConditionObj.sellStatus && this.checkedConditionObj.sellStatus.length > 0){
                  this.checkedConditionObj.sellStatus.forEach(valueA => {
                    item.fieldCount.forEach(objB => {
                      if (valueA === objB.dictValue) {
                        objB.active = true;
                      }
                    });
                  });
                  this.sellStatusOpts = item.fieldCount;
                } else {
                  this.sellStatusOpts = item.fieldCount;
                }
              } else if(item.key == 'storeStatus'){
                if(this.checkedConditionObj.relateStoreId && this.checkedConditionObj.relateStoreId.length > 0){
                  this.checkedConditionObj.relateStoreId.forEach(valueA => {
                    item.fieldCount.forEach(objB => {
                      if (valueA === objB.dictValue) {
                        objB.active = true;
                      }
                    });
                  });
                  this.storeNameOpts = item.fieldCount;
                } else {
                  this.storeNameOpts = item.fieldCount;
                }
              }
            })
          }
        })
      },
      handlePaginationChange(params) {
        this.homePagination = params;
        this.getList();
      },
      async getBaseAttrListFn(){
        var that = this;
        that.attrNameOpts = [];
        await getBaseAttrList({pageNo: 1, pageSize: 999}).then(res=>{
          if(res.code=='00000'){
            let arr = res.data.records;
            arr.forEach(item =>{
              if(item.status){
                if(item.name=="超值"||item.name=="优选"||item.name=="高端"){
                  that.attrNameOpts.push({
                    active: true,
                    dictLabel: item.name,
                    dictValue: item.idStr
                  })
                  this.brandAttrDictValue.push(item.idStr)
                }else{
                  that.attrNameOpts.push({
                    dictLabel: item.name,
                    dictValue: item.idStr
                  })
                }
              }
            })
            this.checkedConditionArr=[ { "dictLabel": "商标属性: 高端、优选、超值", "dictValue": this.brandAttrDictValue.join('、'), "type": "attrName" } ]
            this.checkedConditionObj['relateAttrId'] = this.brandAttrDictValue
            this.getWarehouseFieldCountFn();
            this.getList();
            // that.attrNameOpts.unshift({ dictValue: null, dictLabel: '商标属性' })
          }
        })
      },
      getBaseLabelListFn(){
        var that = this;
        that.labelNameOpts = [];
        let params = {
          pageNo: 1, pageSize: 999,
        }
        if(this.chosenGroupIds.length>0){
          let groupIds = [...new Set(this.chosenGroupIds)].map(element=>{
            return Number(element)<10?'0'+Number(element):Number(element)
          })
          params['brandCategoryNum'] = groupIds.join(',')
          if(!this.getBaseLabelListFnThrot){
            getBaseLabelList(params).then(res=>{
              this.getBaseLabelListFnThrot = false
              if(res.code=='00000'){
                let arr = res.data.records;
                arr.forEach(item =>{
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
              this.checkedConditionObj.relateLabelIds = this.selLnArr.join(',');
            })
          }
          this.getBaseLabelListFnThrot = true
        }else{//最后一个大类清空后，删除所有标签
          let checkedConditionArr = [];
          this.checkedConditionArr.forEach(element => {
            if (element.type != "labelNames") {
              checkedConditionArr.push(element);
            }
          })
          this.checkedConditionArr = checkedConditionArr;
          this.checkedConditionObj.relateLabelIds = '';
        }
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
            this.regYearOpts = res[0].data;
            this.applicantTypeOpts = res[1].data;
            this.brandStructOpts = res[2].data;
            this.brandChineseNumOpts = res[3].data;
            this.brandEngNumOpts = res[4].data;
            this.sellPriceOpts = res[5].data;
            this.cgList = res[6].data;
            this.regYearOpts.unshift({ dictValue: null, dictLabel: '全部' });
            this.applicantTypeOpts.unshift({ dictValue: null, dictLabel: '全部' });
            // this.brandStructOpts.unshift({ dictValue: null, dictLabel: '商标形式' });
          }
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },

      handleCloseCon(lType, isCou){
        if(this.checkedConditionArr && this.checkedConditionArr.length > 0){
          let curItem = null;
          for(var i=0;i<this.checkedConditionArr.length;i++){
            if(this.checkedConditionArr[i].type==lType){
              curItem = this.checkedConditionArr[i]
              break;
            }
          }
          if(curItem){
            this.closeCheckCondition(lType, curItem, isCou);
          } else if(lType=='statusName' || lType=='sellStatus' || lType== 'storeName' || lType== 'downReason' || lType== 'structName' || lType == 'attrName'){
            this.$nextTick(()=>{
              this.homePagination.pageNo = 1;
              if(isCou != 1){
                this.getWarehouseFieldCountFn();
              }
              this.getList()
            })
          }
        } else if(lType=='statusName' || lType=='sellStatus' || lType== 'storeName' || lType== 'downReason' || lType== 'structName' || lType == 'attrName'){
          this.$nextTick(()=>{
            this.homePagination.pageNo = 1;
            if(isCou != 1){
              this.getWarehouseFieldCountFn();
            }
            this.getList()
          })
        }
      },
      // 关闭当前筛选条件
      closeCheckCondition(type, curItem, isQueryCount) {
        this.$set(curItem, 'active', false);
        this.selectedHistoryCondition = '';
        this.selectedHistoryConditionName = "";
        this.selectedHistoryConditionSearch = "";
        if(curItem.dictValue){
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
          this.checkedConditionObj.applicantNames = null;
        }
        if(type=='isEffectPicture'){
          this.checkedConditionObj.isEffectPicture = null;
        }
        if(type=='sameTmNameType'){
          this.checkedConditionObj.sameTmNameType = null;
        }
        if(type=='regYear'){
          this.checkedConditionObj.regYear = null;
        }
        if(type=='isBrandDefinition'){
          this.checkedConditionObj.isBrandDefinition = null;
        }
        if(type=='applicantType'){
          this.checkedConditionObj.applicantType = null;
        }
        if(type=='brandApplicant'){
          this.popoverNumObj.brandApplicantMin = null;
          this.popoverNumObj.brandApplicantMax = null;
          this.checkedConditionObj.brandApplicantMin = null;
          this.checkedConditionObj.brandApplicantMax = null;
        }
        if(type=='brandReg'){
          this.popoverNumObj.brandRegMin = null;
          this.popoverNumObj.brandRegMax = null;
          this.checkedConditionObj.brandRegMin = null;
          this.checkedConditionObj.brandRegMax = null;
        }
        if(type=='brandTransfer'){
          this.popoverNumObj.brandTransferMin = null;
          this.popoverNumObj.brandTransferMax = null;
          this.checkedConditionObj.brandTransferMin = null;
          this.checkedConditionObj.brandTransferMax = null;
        }
        if(type=='brandIncrease'){
          this.popoverNumObj.brandIncreaseMin = null;
          this.popoverNumObj.brandIncreaseMax = null;
          this.checkedConditionObj.brandIncreaseMin = null;
          this.checkedConditionObj.brandIncreaseMax = null;
        }
        if(type=='dateRange'){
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
        if(type=='regNo'){
          this.diyRegNoIpt = null;
          this.checkedConditionObj.regNos = null;
        }
        if(type=='brandDefinition'){
          this.diyBrandDefinitionIpt = null;
          this.diyNoBrandDefinitionIpt = null;
          this.checkedConditionObj.brandDefinition = null;
          this.checkedConditionObj.noHasBrandDefinition = null;
        }
        if(type=='scope'){
          this.diyScopeIpt = null;
          this.checkedConditionObj.scope = null;
        }
        if(type=='remark'){
          this.diyRemarkIpt = null;
          this.checkedConditionObj.remark = null;
        }

        if(type=='structName'){
          this.checkedConditionObj.struct = [];
          this.brandStructOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }
        if(type=='saleStatusName'){
          this.checkedConditionObj.upOrDown = null;
          this.colData1.forEach(col=>{
            if(col.prop == type){
              this.$set(col,'curSelect',null);
            }
          })
        }
        if(type=='attrName'){
          this.checkedConditionObj.relateAttrId = [];
          this.attrNameOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }

        if(type=='statusName'){
          this.checkedConditionObj.statusName = [];
          this.statusNameOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }
        if(type=='sellStatus'){
          this.checkedConditionObj.sellStatus = [];
          this.sellStatusOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }
        if(type=='storeName'){
          this.checkedConditionObj.relateStoreId = [];
          this.storeNameOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }
        if(type=='brandChineseNum'){
          if(this.checkedConditionObj.brandChineseNumType && this.checkedConditionObj.brandChineseNumType.length > 0){
            this.checkedConditionObj.brandChineseNumType.splice(this.checkedConditionObj.brandChineseNumType.indexOf(curItem.dictValue),1);
          } else {
            this.checkedConditionObj.brandChineseNumMin = '';
            this.checkedConditionObj.brandChineseNumMax = '';
            this.bcNumMin = '';
            this.bcNumMax = '';

          }
        }
        if(type=='brandEngNum'){
          if(this.checkedConditionObj.brandEnglishNumType && this.checkedConditionObj.brandEnglishNumType.length > 0){
            this.checkedConditionObj.brandEnglishNumType.splice(this.checkedConditionObj.brandEnglishNumType.indexOf(curItem.dictValue),1);
          } else {
            this.checkedConditionObj.brandEnglishNumMin = '';
            this.checkedConditionObj.brandEnglishNumMax = '';
            this.beNumMin = '';
            this.beNumMax = '';
          }
        }
        if(type=='sellPrice'){
          this.curSelPriceVal = null;
          this.checkedConditionObj.sellMinPrice = null;
          this.checkedConditionObj.sellMaxPrice = null;
          this.minPrice = null;
          this.maxPrice = null;
        }

        if(type=='labelNames'){
          this.selLnArr = this.selLnArr.filter(item => item != curItem.dictValue);
          this.checkedConditionObj.relateLabelIds = this.selLnArr.join(',');
        }
        if(type=='45types'){
          let intCls = [],terms = [];
          let index = 0
          this.checkedSmallType = this.checkedSmallType.filter(item => item != curItem.dictValue)
          if(curItem.dictLabel.indexOf('类')==-1){
            index = this.chosenGroupIds.indexOf(curItem.dictLabel.substring(0, 2))
          }else{
            index = this.chosenGroupIds.indexOf(curItem.dictValue)
          }
          if(index>=0){
            this.chosenGroupIds.splice(index,1)
          }
          this.checkedSmallType.forEach(item=>{
            if(item.length > 3){
              let obj = {dictLabel: item, dictValue: item, active: true}
              terms.push(item);
            } else {
              let onj2 = {dictLabel: this.cgList.filter(cg=>cg.dictValue == Number(item))[0].dictLabel, dictValue: Number(item), active: true};
              intCls.push(Number(item));
            }
          })
          this.checkedConditionObj.intCls = intCls;
          this.checkedConditionObj.terms = terms;
          this.getBaseLabelListFn();
        }
        if(type=='downReason'){
          this.checkedConditionObj.downReasons = []
          this.reasonDelistOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }
        if(type=='isRemark'){
          this.checkedConditionObj.isRemark = null
          this.remarkOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }


        // this.$nextTick(()=>{
        //   this.homePagination.pageNo = 1;
          // if(isQueryCount != 1){
          //   this.getWarehouseFieldCountFn();
          // }
        //   this.getList()
        // })
      },
      // 给已选条件添加条件
      setSearchCondition(type, item, isNice, isQueryCount, notQu) {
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
            this.checkedConditionArr.push({ dictLabel: item, type: type });
          }
        } else if (!isNice && CHECKED_CON_MAP.has(type)){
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
        this.$nextTick(()=>{
          // TODO
          // if(notQu != 1){
            // this.homePagination.pageNo = 1;
            // if(isQueryCount != 1){
            //   this.getWarehouseFieldCountFn();
            // }
            // this.getList()
          // }
        })
      },
      // 清除所有查询条件
      deletedAllSearchCondition(clearHis) {
        this.chosenGroupIds = []
        this.checkedConditionArr = [];
        if(clearHis!=1){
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
        this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0].resetChecked();

        this.checkedConditionObj.isEffectPicture = null;
        this.checkedConditionObj.sameTmNameType = null;
        this.checkedConditionObj.regYear = null;
        this.checkedConditionObj.isBrandDefinition = null;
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
        this.remarkOpts.forEach(item=>{
          this.$set(item,'active',false);
        })

        this.checkedConditionObj.struct = [];
        this.brandStructOpts.forEach(item=>{
          this.$set(item,'active',false);
        })

        this.checkedConditionObj.upOrDown = null;
        this.colData1.forEach(col=>{
          this.$set(col,'curSelect',null);
        })

        if(this.checkedConditionObj.relateAttrId && this.checkedConditionObj.relateAttrId.length>0){
          this.brandAttrDictValue = [];
          for(var i = 0;i<this.attrNameOpts.length;i++){
            this.$set(this.attrNameOpts[i],'active',false);
            if(this.attrNameOpts[i].dictLabel=="超值"||this.attrNameOpts[i].dictLabel=="优选"||this.attrNameOpts[i].dictLabel=="高端"){
              this.$set(this.attrNameOpts[i],'active',true);
              this.brandAttrDictValue.push(this.attrNameOpts[i].dictValue);
            }
          }
          this.checkedConditionArr=[ { "dictLabel": "商标属性: 高端、优选、超值", "dictValue": this.brandAttrDictValue.join('、'), "type": "attrName" } ]
          this.checkedConditionObj['relateAttrId'] = this.brandAttrDictValue
        } else {
          this.checkedConditionObj.relateAttrId = [];
          this.attrNameOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }

        this.checkedConditionObj.brandChineseNumType = [];
        this.checkedConditionObj.brandEnglishNumType = [];
        this.brandChineseNumOpts.forEach(item=>{
          this.$set(item, 'active', false);
        })
        this.brandEngNumOpts.forEach(item=>{
          this.$set(item, 'active', false);
        })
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
        this.labelNameOpts.forEach(item=>{
          this.$set(item, 'active', false);
        })

        this.checkedConditionObj.relateStoreId = [];
        this.checkedConditionObj.statusName = [];
        this.checkedConditionObj.sellStatus = [];
        this.statusNameOpts.forEach(item=>{
          this.$set(item,'active',false);
        })
        this.sellStatusOpts.forEach(item=>{
          this.$set(item,'active',false);
        })
        this.storeNameOpts.forEach(item=>{
          this.$set(item,'active',false);
        })

        this.checkedConditionObj.intCls = [];
        this.checkedConditionObj.terms = [];


        this.resetRisk();
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          if(clearHis!=1){
            this.getList();
            this.getWarehouseFieldCountFn();
          }
        })
      },

      changeTypes(payload){
        this.chosenGroupIds = []
        this.checkedSmallType = payload
        if(this.checkedConditionArr.length > 0){
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != '45types');
        }
        let intCls = [],terms = [];
        this.checkedSmallType.forEach(item=>{
          if(item.length > 3){
            this.chosenGroupIds.push(item.substring(0, 2))
            let obj = {dictLabel: item.substring(0, 2) +' ' + item, dictValue: item, active: true}
            this.setSearchCondition('45types', obj, true, 0, 1);
            terms.push(item);
          } else {
            let onj2 = {dictLabel: this.cgList.filter(cg=>cg.dictValue == Number(item))[0].dictLabel, dictValue: Number(item), active: true};
            this.chosenGroupIds.push(onj2.dictValue)
            this.setSearchCondition('45types', onj2, true, 0, 1);
            intCls.push(Number(item));
          }
        })
        this.checkedConditionObj.intCls = intCls;
        this.checkedConditionObj.terms = terms;
        this.$nextTick(()=>{
          this.getBaseLabelListFn();
          // this.homePagination.pageNo = 1;
          // this.getList();
          // this.getWarehouseFieldCountFn();
        })
      },
      handleSelIpt(){
        if(this.vague||this.vagueA||this.vagueB){
          this.vague = this.vague.replace(/，/g, ',');
          this.vagueA = this.vagueA.replace(/，/g, ',');
          this.vagueB = this.vagueB.replace(/，/g, ',');
          if(this.iptType==1){
            this.checkedConditionObj.hasBrandName = this.vague;
            this.checkedConditionObj.noHasBrandName = null;
            this.checkedConditionObj.applicantNames = null;
          } else if(this.iptType==2){
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = this.vague;
            this.checkedConditionObj.applicantNames = null;
          } else if(this.iptType==3){
            this.checkedConditionObj.hasBrandName = this.vagueA;
            this.checkedConditionObj.noHasBrandName = this.vagueB;
            this.checkedConditionObj.applicantNames = null;
          } else if(this.iptType==4){
            this.checkedConditionObj.hasBrandName = null;
            this.checkedConditionObj.noHasBrandName = null;
            this.checkedConditionObj.applicantNames = this.vague;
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
          this.checkedConditionObj.applicantNames = null;

          this.handleCloseCon('containVague');
        }
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getWarehouseFieldCountFn();
          this.getList()
        })
      },
      changeCondition(type){
        if(type=='isEffectPicture'){
          let str = this.isEffectPictureOpts.filter(ele => ele.dictValue == this.checkedConditionObj.isEffectPicture)[0].dictLabel;
          if(this.checkedConditionObj.isEffectPicture !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.isEffectPicture};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('isEffectPicture');
          }
        } else if(type=='sameTmNameType'){
          let str = this.sameTmNameTypeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.sameTmNameType)[0].dictLabel;
          if(this.checkedConditionObj.sameTmNameType !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.sameTmNameType};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('sameTmNameType');
          }
        } else if(type=='regYear'){
          let str = this.regYearOpts.filter(ele => ele.dictValue == this.checkedConditionObj.regYear)[0].dictLabel;
          if(this.checkedConditionObj.regYear !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.regYear};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('regYear');
          }
        } else if(type=='isBrandDefinition'){
          let str = this.isBrandDefinitionOpts.filter(ele => ele.dictValue == this.checkedConditionObj.isBrandDefinition)[0].dictLabel;
          if(this.checkedConditionObj.isBrandDefinition !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.isBrandDefinition};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('isBrandDefinition');
          }
        } else if(type=='applicantType'){
          let str = this.applicantTypeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.applicantType)[0].dictLabel;
          if(this.checkedConditionObj.applicantType !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.applicantType};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('applicantType');
          }
        } else if(type=='isRemark'){
          let str = this.remarkOpts.filter(ele => ele.dictValue == this.checkedConditionObj.isRemark)[0].dictLabel;
          if(this.checkedConditionObj.isRemark !== null){
            let obj = {dictLabel: str, dictValue: this.checkedConditionObj.isRemark};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('isRemark');
          }
        } else if(type == 'saleStatusName'){
          let str = this.upOrDownOpts.filter(ele => ele.dictValue == this.checkedConditionObj.upOrDown)[0].dictLabel;
          this.colData1.forEach(col=>{
            if(col.prop == type){
              this.$set(col,'curSelect',this.checkedConditionObj.upOrDown);
            }
          })
          if(this.checkedConditionObj.upOrDown !== null){
            let obj = {dictLabel: `挂售状态: ${str}`, dictValue: this.checkedConditionObj.upOrDown};
            this.setSearchCondition(type , obj);
          } else {
            this.handleCloseCon('saleStatusName');
          }
        }
      },

      showRiskPopoverVisible(){
        this.riskPopoverVisible = true;
      },
      hideRiskPopoverVisible(){
        this.riskPopoverVisible = false;
      },
      showDatePopoverVisible(){
        this.datePopoverVisible = true;
      },
      hideDatePopoverVisible(){
        this.datePopoverVisible = false;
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
        if(this.checkedConditionObj.brandApplicantMin != null || this.checkedConditionObj.brandApplicantMax != null){
          let obj = {dictLabel: `商标申请量: ${this.checkedConditionObj.brandApplicantMin || ''} - ${this.checkedConditionObj.brandApplicantMax || ''}`,dictValue: `${this.checkedConditionObj.brandApplicantMin || ''};${this.checkedConditionObj.brandApplicantMax || ''}`};
          this.setSearchCondition('brandApplicant', obj);
        } else {
          this.handleCloseCon('brandApplicant');
        }
        if(this.checkedConditionObj.brandRegMin != null || this.checkedConditionObj.brandRegMax != null){
          let obj = {dictLabel: `商标注册量: ${this.checkedConditionObj.brandRegMin || ''} - ${this.checkedConditionObj.brandRegMax || ''}`,dictValue: `${this.checkedConditionObj.brandRegMin || ''};${this.checkedConditionObj.brandRegMax || ''}`};
          this.setSearchCondition('brandReg', obj);
        } else {
          this.handleCloseCon('brandReg');
        }
        if(this.checkedConditionObj.brandTransferMin != null || this.checkedConditionObj.brandTransferMax != null){
          let obj = {dictLabel: `商标转让量: ${this.checkedConditionObj.brandTransferMin || ''} - ${this.checkedConditionObj.brandTransferMax || ''}`,dictValue: `${this.checkedConditionObj.brandTransferMin || ''};${this.checkedConditionObj.brandTransferMax || ''}`};
          this.setSearchCondition('brandTransfer', obj);
        } else {
          this.handleCloseCon('brandTransfer');
        }
        if(this.checkedConditionObj.brandIncreaseMin != null || this.checkedConditionObj.brandIncreaseMax != null){
          let obj = {dictLabel: `商标补正量: ${this.checkedConditionObj.brandIncreaseMin || ''} - ${this.checkedConditionObj.brandIncreaseMax || ''}`,dictValue: `${this.checkedConditionObj.brandIncreaseMin || ''};${this.checkedConditionObj.brandIncreaseMax || ''}`};
          this.setSearchCondition('brandIncrease', obj);
        } else {
          this.handleCloseCon('brandIncrease');
        }

        this.$nextTick(()=>{
          // this.homePagination.pageNo = 1;
          // this.getList();
          // this.getWarehouseFieldCountFn();
        })
        this.riskPopoverVisible = false;
        this.$refs['riskPopover'].doClose();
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
        if(this.dateRange){
          if(this.dateType == '1'){
            this.checkedConditionObj.appStartDate = this.dateRange[0];
            this.checkedConditionObj.appEndDate = this.dateRange[1];
            let obj = {dictLabel: `申请日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          } else if(this.dateType == '2'){
            this.checkedConditionObj.announcementStartDate = this.dateRange[0];
            this.checkedConditionObj.announcementEndDate = this.dateRange[1];
            let obj = {dictLabel: `初审日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          }  else if(this.dateType == '3'){
            this.checkedConditionObj.regStartDate = this.dateRange[0];
            this.checkedConditionObj.regEndDate = this.dateRange[1];
            let obj = {dictLabel: `注册日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          }  else if(this.dateType == '4'){
            this.checkedConditionObj.upStartDate = this.dateRange[0];
            this.checkedConditionObj.upEndDate = this.dateRange[1];
            let obj = {dictLabel: `上架日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          }  else if(this.dateType == '5'){
            this.checkedConditionObj.downStartDate = this.dateRange[0];
            this.checkedConditionObj.downEndDate = this.dateRange[1];
            let obj = {dictLabel: `下架日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          }  else if(this.dateType == '6'){
            this.checkedConditionObj.tradeStartDate = this.dateRange[0];
            this.checkedConditionObj.tradeEndDate = this.dateRange[1];
            let obj = {dictLabel: `成交日期: ${this.dateRange[0]} 至 ${this.dateRange[1]}`,dictValue: `${this.dateType};${this.dateRange}`}
            this.setSearchCondition('dateRange', obj);
          }
        } else {
          this.handleCloseCon('dateRange');
        }
        this.datePopoverVisible = false;
        this.$refs['datePopover'].doClose();
      },

      showDiyFilterPop(column){
        // this.colData1.forEach(item=>{
        //   this.$set(item, 'showDiyFilter', false)
        // })
        // this.$set(column, 'showDiyFilter', true)

        var that = this;
        that.colData1.forEach(item=>{
          if(column.prop == item.prop){
            that.$set(item, 'showDiyFilter', true)
          } else {
            that.$set(item, 'showDiyFilter', false)
            // that.$refs['diyPopover' + item.prop] && that.$refs['diyPopover' + item.prop].length > 0 && that.$refs['diyPopover' + item.prop][0].doClose();
            that.$refs['diyPopover' + item.prop] && that.$refs['diyPopover' + item.prop].length > 0 && that.$refs['diyPopover' + item.prop].forEach(ppp=>{
              ppp.doClose();
            });
          }
        })
        if(column.prop == 'labelNames'){
          that.getBaseLabelListFn();
        }
        that.$nextTick(()=>{
          that.$set(column, 'showDiyFilter', true)
        })
      },
      hideDiyFilterPop(column,prop){
        if(column){
          this.$set(column, 'showDiyFilter', false)
          // this.$refs['diyPopover' + column.prop][0].doClose();
          this.$refs['diyPopover' + column.prop] && this.$refs['diyPopover' + column.prop].forEach(item=>{
            item.doClose();
          })
        } else {
          this.riskPopoverVisible = false;
          this.$refs['riskPopover'+prop].doClose();
        }
      },
      changeBdIptType(dictValue){
        this.bdIptType = dictValue;
      },
      resetDiyFilterPop(column,prop){
        let propName = column ? column.prop : prop;
        if(propName == 'regNo'){
          this.diyRegNoIpt = '';
        } else if(propName == 'brandDefinition'){
          this.bdIptType = '1';
          this.diyBrandDefinitionIpt = '';
          this.diyNoBrandDefinitionIpt = '';
        } else if(propName == 'scope'){
          this.diyScopeIpt = '';
        } else if(propName == 'remark'){
          this.diyRemarkIpt = '';
        }
      },
      confirmDiyFilterPop(column, prop){
        let propName = column ? column.prop : prop;
        if(propName == 'regNo'){
          let len = this.diyRegNoIpt.split('\n').length;
          if(len > 1000){
            this.$message.warning('最多可输入1000个申请号');
            return;
          }
        }
        this.setHeaderIpt(column, prop);
        this.hideDiyFilterPop(column, prop);
      },
      setHeaderIpt(column,prop){
        let propName = column ? column.prop : prop;
        if(propName == 'regNo'){
          this.checkedConditionObj.regNos = this.diyRegNoIpt.split('\n').join(',') || null;
          if(this.diyRegNoIpt){
            let vagueArr = this.diyRegNoIpt.split('\n') || [];
            let obj = {dictLabel: vagueArr.length > 2 ? "申请号:" + vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr.length + '件' : "申请号:" +this.diyRegNoIpt, dictValue: this.diyRegNoIpt}
            this.setSearchCondition('regNo', obj);
          } else {
            this.handleCloseCon('regNo');
          }
        } else if(propName == 'brandDefinition'){
          if(this.diyBrandDefinitionIpt || this.diyNoBrandDefinitionIpt){
            if(this.bdIptType==1){
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = null;
            } else if(this.bdIptType==2){
              this.checkedConditionObj.brandDefinition = null;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            } else if(this.bdIptType==3){
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            }
            let str = ''
            if(this.bdIptType == 3){
              str = '品牌释义包含: ' + this.diyBrandDefinitionIpt + ' 且 不包含: ' + this.diyNoBrandDefinitionIpt;
            } else if(this.bdIptType == 1){
              str = '品牌释义'+this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' + this.diyBrandDefinitionIpt;
            } else if(this.bdIptType == 2){
              str = '品牌释义'+this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' + this.diyNoBrandDefinitionIpt;
            }
            let obj = {dictLabel: str, dictValue: this.bdIptType + ';' + this.vague};
            this.setSearchCondition('brandDefinition', obj);
          } else {
            this.checkedConditionObj.brandDefinition = null;
            this.checkedConditionObj.noHasBrandDefinition = null;

            this.handleCloseCon('brandDefinition');
          }
        } else if(propName == 'scope'){
          this.checkedConditionObj.scope = this.diyScopeIpt || null;
          if(this.diyScopeIpt){
            let obj = {dictLabel: `适用范围: ${this.diyScopeIpt}`, dictValue: this.diyScopeIpt}
            this.setSearchCondition('scope', obj);
          } else {
            this.handleCloseCon('scope');
          }
        } else if(propName == 'remark'){
          this.checkedConditionObj.remark = this.diyRemarkIpt || null;
          if(this.diyRemarkIpt){
            let obj = {dictLabel: `备注: ${this.diyRemarkIpt}`, dictValue: this.diyRemarkIpt}
            this.setSearchCondition('remark', obj);
          } else {
            this.handleCloseCon('remark');
          }
        }
      },
      changeHeaderSel(evt, column){
        if(column.prop == 'saleStatusName'){
          this.checkedConditionObj.upOrDown = evt;
          if(evt == null){
            this.handleCloseCon('saleStatusName');
          } else {
            let str = this.upOrDownOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {dictLabel: `挂售状态: ${str}`, dictValue: column.curSelect}
            this.setSearchCondition('saleStatusName', obj);

          }
        }
      },
      confirmDiyMulPop(column,prop){
        let propName = prop || column.prop;
        if(propName == 'statusName'){
          let arr1 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'statusName');
          }
          this.statusNameOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
            }
          })

          this.checkedConditionObj.statusName = arr1;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `法律状态: ${arr1.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('statusName', obj, false, 1);
          } else {
            this.handleCloseCon('statusName', 1);
          }
        } else if(propName == 'sellStatus'){
          let arr1 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'sellStatus');
          }
          this.sellStatusOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
            }
          })

          this.checkedConditionObj.sellStatus = arr1;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `销售状态: ${arr1.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('sellStatus', obj, false, 1);
          } else {
            this.handleCloseCon('sellStatus', 1);
          }
        } else if(propName == 'storeName'){
          let arr1 = [];
          let arr2 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'storeName');
          }
          this.storeNameOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })
          this.checkedConditionObj.relateStoreId = arr1;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `所属仓库: ${arr2.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('storeName', obj, false, 1);
          } else {
            this.handleCloseCon('storeName', 1);
          }
        } else if(propName == 'structName'){
          let arr1 = [];
          let arr2 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'structName');
          }
          this.brandStructOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.struct = arr1;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `商标形式: ${arr2.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('structName', obj, false, 1);
          } else {
            this.handleCloseCon('structName', 1);
          }
        } else if(propName == 'attrName'){
          let arr1 = [];
          let arr2 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'attrName');
          }
          this.attrNameOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.relateAttrId = arr1;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `商标属性: ${arr2.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('attrName', obj, false, 1);
          } else {
            this.handleCloseCon('attrName', 1);
          }
        }else if(propName == "downReason"){
          let arr1 = [];
          let arr2 = [];
          if(this.checkedConditionArr.length > 0){
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'downReason');
          }
          this.reasonDelistOpts.forEach(item=>{
            if(item.active && item.active == true){
              arr1.push(item.dictValue);
              arr2.push(item.dictLabel);
            }
          })

          this.checkedConditionObj.downReasons = arr2;
          if(arr1 && arr1.length > 0){
            let obj = {dictLabel: `下架原因: ${arr2.join('、')}`, dictValue: arr1.join('、')}
            this.setSearchCondition('downReason', obj, false, 1);
          } else {
            this.handleCloseCon('downReason', 1);
          }
        }
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column, prop);
        })
      },
      // 不获取count
      changeHeaderCountSel(evt, column){
        if(column.prop == 'statusName'){
          this.checkedConditionObj.statusName = evt;
          if(evt == null){
            this.handleCloseCon('statusName', 1);
          } else {
            let str = this.statusNameOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {dictLabel: `法律状态: ${str}`, dictValue: column.curSelect}
            this.setSearchCondition('statusName', obj, false, 1);
          }
        } else if(column.prop == 'sellStatus'){
          this.checkedConditionObj.sellStatus = evt;
          if(evt == null){
            this.handleCloseCon('sellStatus', 1);
          } else {
            let str = this.sellStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {dictLabel: `销售状态: ${str}`, dictValue: column.curSelect}
            this.setSearchCondition('sellStatus', obj, false, 1);
          }
        } else if(column.prop == 'storeName'){
          this.checkedConditionObj.relateStoreId = evt;
          if(evt == null){
            this.handleCloseCon('storeName', 1);
          } else {
            let str = this.storeNameOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {dictLabel: `所属仓库: ${str}`, dictValue: column.curSelect}
            this.setSearchCondition('storeName', obj, false, 1);
          }
        }
        this.$nextTick(()=>{
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },

      toggleActive(item, type){
        this.$set(item, 'active', !item.active);
        if(type== 'bc'){
          this.bcNumMin = '';
          this.bcNumMax = '';
        }
        if(type== 'be'){
          this.beNumMin = '';
          this.beNumMax = '';
        }
      },
      handleInputNum(val,type){
        if(type=='bc'){
          this.brandChineseNumOpts.forEach(item=>{
            this.$set(item, 'active', false);
          })
        } else {
          this.brandEngNumOpts.forEach(item=>{
            this.$set(item, 'active', false);
          })
        }
      },
      resetDiyTmName(column){
        this.brandChineseNumOpts.forEach(item=>{
          this.$set(item, 'active', false);
        })
        this.brandEngNumOpts.forEach(item=>{
          this.$set(item, 'active', false);
        })
        this.bcNumMin = '';
        this.bcNumMax = '';
        this.beNumMin = '';
        this.beNumMax = '';
      },
      confirmDiyTmNamePop(column,prop){
        let arr1 = [],arr2 = [];
        if(this.checkedConditionArr.length > 0){
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'brandChineseNum').filter(ele => ele.type != 'brandEngNum');
        }
        this.brandChineseNumOpts.forEach(item=>{
          if(item.active && item.active == true){
            arr1.push(item.dictValue);
            this.setSearchCondition('brandChineseNum', item, true, 0, 1);
          }
        })
        this.brandEngNumOpts.forEach(item=>{
          if(item.active && item.active == true){
            arr2.push(item.dictValue);
            this.setSearchCondition('brandEngNum', item, true, 0, 1);
          }
        })
        if(arr1.length == 0 && (this.bcNumMin || this.bcNumMax)){
          let obj = {dictLabel: `中文字数: ${this.bcNumMin}-${this.bcNumMax}个字`, dictValue: `${this.bcNumMin}-${this.bcNumMax}`, type: 'brandChineseNum',active: true};
          this.setSearchCondition('brandChineseNum', obj, true, 0, 1);
        }
        if(arr2.length == 0 && (this.beNumMin || this.beNumMax)){
          let obj = {dictLabel: `英文字数: ${this.beNumMin}-${this.beNumMax}个字母`, dictValue: `${this.beNumMin}-${this.beNumMax}`, type: 'brandEngNum',active: true};
          this.setSearchCondition('brandEngNum', obj, true, 0, 1);
        }
        this.checkedConditionObj.brandChineseNumType = arr1;
        this.checkedConditionObj.brandEnglishNumType = arr2;
        this.checkedConditionObj.brandChineseNumMin = this.bcNumMin;
        this.checkedConditionObj.brandChineseNumMax = this.bcNumMax;
        this.checkedConditionObj.brandEnglishNumMin = this.beNumMin;
        this.checkedConditionObj.brandEnglishNumMax = this.beNumMax;

        this.$nextTick(()=>{
          this.hideDiyFilterPop(column,prop);
          // this.homePagination.pageNo = 1;
          // this.getList();
          // this.getWarehouseFieldCountFn();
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
      resetDiySellPrice(){
        this.minPrice = null;
        this.maxPrice = null;
        this.curSelPriceVal = null;
      },
      confirmDiySellPricePop(column, prop){
        if(this.curSelPriceVal){
          this.checkedConditionObj.sellMinPrice = Number(this.curSelPriceVal.split('-')[0]);
          this.checkedConditionObj.sellMaxPrice = Number(this.curSelPriceVal.split('-')[1]);
          let str = this.sellPriceOpts.filter(ele => ele.dictValue == this.curSelPriceVal)[0].dictLabel;
          let obj = {dictLabel: `销售价格: ${str}`, dictValue: this.curSelPriceVal}
          this.setSearchCondition('sellPrice', obj);
        } else if(Number(this.minPrice) || Number(this.maxPrice)){
          this.checkedConditionObj.sellMinPrice = Number(this.minPrice) || null;
          this.checkedConditionObj.sellMaxPrice = Number(this.maxPrice) || null;
          let str = `${(this.minPrice) || ''} 至 ${(this.maxPrice) || ''}`;
          let obj = {dictLabel: `销售价格: ${str}`, dictValue: `${Number(this.minPrice)}-${Number(this.maxPrice)}`, isZdy: 1}
          this.setSearchCondition('sellPrice', obj);
        } else {
          this.checkedConditionObj.sellMinPrice = null;
          this.checkedConditionObj.sellMaxPrice = null;
          this.handleCloseCon('sellPrice');
        }
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column, prop);
        })
      },
      lnFilterMethod(query){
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
      delLnItem(item,index){
        this.selTmpList.splice(index, 1);
        this.selLnArr.splice(this.selLnArr.indexOf(item.dictValue), 1);
      },
      resetDiyLn(){
        this.selLnArr = [];
      },
      confirmDiyLnPop(column, prop){
        if(this.checkedConditionArr.length > 0){
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'labelNames');
        }
        this.selTmpList.forEach(item=>{
          this.$set(item, 'active', true);
          this.setSearchCondition('labelNames', item, true, 0, 1);
        })

        this.checkedConditionObj.relateLabelIds = this.selLnArr.join(',');
        this.$nextTick(()=>{
          this.hideDiyFilterPop(column, prop);
          // this.homePagination.pageNo = 1;
          // this.getList();
          // this.getWarehouseFieldCountFn();
        })
        this.labelNameOptsSave = this.labelNameOpts.filter(element=>element.active)
      },



      goodsDetail(row){
        getBrandEncryptionKey({regNo: row.regNo, intCls: row.intCls}).then(res=>{
          if(res.code=='00000'){
            let ref = window.opener && window.opener.document.referrer || '';
            let href = '';
            let encryptionKey = res.data && res.data.encryptionKey;
            if (
              encryptionKey &&
              (location.hostname == "localhost" ||
                location.hostname == "apre-wh.quandashi.com")
            ) {
              href = "http://apre-client.qianjianjihua.com/search/searchdetail?id=" + encryptionKey
            } else {
              href = "http://client.qianjianjihua.com/search/searchdetail?id=" + encryptionKey
            }
            window.open(href, "_blank",
              "width=1280,height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes");
          }
        })
      },
      // 批量操作
      closeDialog(){
        this.showBatchRemarkDiaVisible = false;
        this.showBatchUDDiaVisible = false;
        this.status = null;
        this.showBatchAddLabelDiaVisible = false;
        this.showBatchAttrDiaVisible = false;
        this.showBatchExportDiaVisible = false;
        this.showImageCropper = false;
        this.showBatchExportRecordVisible = false;
      },
      closeExportDialog(type){
        this.showBatchExportDiaVisible = false;
        setTimeout(() => {
          type==1 && this.showExportRecordDia();
        }, 1000);
      },
      refreshWarehouseList(){
        this.homePagination.pageNo = 1;
        this.getList();
      },
      showBatchRemarkDia(){
        if(this.idStrList.length == 0 || this.multipleSelection1.length == 0){
          this.$message.warning('请选择要操作的数据');
          return;
        }
        this.showBatchRemarkDiaVisible = true;
      },
      showBatchUDDia(status){
        if(this.idStrList.length == 0 || this.multipleSelection1.length == 0){
          this.$message.warning('请选择要操作的数据');
          return
        }
        if(status == 1){
          this.homeLoading = true;
          brandUpOrDown({status: 1, idStrList: this.idStrList}).then(res=>{
            this.homeLoading = false;
            if(res.code=='00000'){
              this.$message.success('操作成功');
              this.refreshWarehouseList();
            }
          })
        } else {
          this.showBatchUDDiaVisible = true;
          this.status = status
        }

      },
      showBatchAddLabelDia(){
        if(this.idStrList.length == 0 || this.multipleSelection1.length == 0){
          this.$message.warning('请选择要操作的数据');
          return
        }
        if(this.intClsList.every(element => element === this.intClsList[0])){
          this.showBatchAddLabelDiaVisible = true;
        } else {
          this.$alert('仅支持一种相同商标类别的商标进行批量添加标签，请重新选择', '操作提示', {
            confirmButtonText: '我知道了',
            callback: action => {
            }
          });
        }
      },
      showBatchAttrDia(type){
        if(this.idStrList.length == 0 || this.multipleSelection1.length == 0){
          this.$message.warning('请选择要操作的数据');
          return
        }
        this.batchType = type;
        this.showBatchAttrDiaVisible = true;
      },
      handleCommand(command) {
        if (command === 'excel') {
          this.showBatchExportDia();
        } else if (command === 'record') {
          this.showExportRecordDia();
        }
      },
      showBatchExportDia (type) {
        if (this.idStrList.length == 0 || this.multipleSelection1.length == 0) {
          this.$message.warning('请选择要操作的数据');
          return
        }
        if (this.multipleSelection1.length > 5000) {
          this.$message.warning('最多选择5000个商标');
          return;
        }
        this.showBatchExportDiaVisible = true;
      },
      showExportRecordDia(){
        this.showBatchExportRecordVisible = true;
      },
      // 历史筛选条件
      showSaveConditionDia(){
        if(this.checkedConditionArr.length == 0){
          this.$message.warning('请先添加要保存的筛选条件');
          return
        }
        this.showSaveConditionDiaVisible = true;
      },
      closeSaveDia(){
        this.showSaveConditionDiaVisible = false;
        this.conditionName = '';
      },
      handleSubmitSaveDia(){
        if(!this.conditionName){
          this.$message.warning('请输入自定义筛选名称');
          return
        }
        this.homeLoading = true;
        saveCondition({type: 1, conditionName: this.conditionName, content: JSON.stringify(this.checkedConditionArr)}).then(res=>{
          this.homeLoading = false;
          if(res.code == 0){
            this.$message.success('保存成功');
            this.showSaveConditionDiaVisible = false;
            this.conditionName = '';
            this.getConditionListFn();
          }
        })
      },
      getConditionListFn(key){
        getConditionList({type: 1, conditionName: key || ''}).then(res=>{
          if(res.code == 0){
            if(!key || key == ''){
              this.historyConditionOptions = res.data;
              this.dcHistoryConditionOptions = res.data;
            } else {
              let arr = res.data && res.data.length ? JSON.parse(res.data[0].content) : [];
              this.handleSelectedCondition(arr)
            }
          } else{
            this.historyConditionOptions = [];
          }
        })
      },
      handleSelectedCondition(data){
        var that = this;
        if(!data || data.length==0){
          return
        }
        that.deletedAllSearchCondition('1');
        CHECKED_CON_MAP = new Map();


        let arr1 = [], arr2 = [], arr3 = [],arr4 = [];
        data.forEach(item=>{
          CHECKED_CON_MAP.set(item.type, item);
          if(item.type == 'containVague'){
            that.iptType = item.dictValue.split(';')[0]||1
            if(that.iptType == 3){
              this.vagueA = item.dictLabel.split(' 且 不包含: ')[0].split('商标名称包含: ')[1]||'';
              this.vagueB = item.dictLabel.split(' 且 不包含: ')[1]||'';
            }else{
              this.vague = item.dictValue.split(';')[1]||'';
            }
            if(this.iptType==1){
              this.checkedConditionObj.hasBrandName = this.vague;
              this.checkedConditionObj.noHasBrandName = null;
              this.checkedConditionObj.applicantNames = null;
            } else if(this.iptType==2){
              this.checkedConditionObj.hasBrandName = null;
              this.checkedConditionObj.noHasBrandName = this.vague;
              this.checkedConditionObj.applicantNames = null;
            } else if(this.iptType==3){
              this.checkedConditionObj.hasBrandName = this.vagueA;
              this.checkedConditionObj.noHasBrandName = this.vagueB;
              this.checkedConditionObj.applicantNames = null;
            } else if(this.iptType==4){
              this.checkedConditionObj.hasBrandName = null;
              this.checkedConditionObj.noHasBrandName = null;
              this.checkedConditionObj.applicantNames = this.vague;
            }
          } else if(item.type=='isEffectPicture'){
            this.checkedConditionObj.isEffectPicture = item.dictValue;
          } else if(item.type=='sameTmNameType'){
            this.checkedConditionObj.sameTmNameType = item.dictValue;
          } else if(item.type=='regYear'){
            this.checkedConditionObj.regYear = item.dictValue;
          } else if(item.type=='isBrandDefinition'){
            this.checkedConditionObj.isBrandDefinition = item.dictValue;
          } else if(item.type=='applicantType'){
            this.checkedConditionObj.applicantType = item.dictValue;
          } else if(item.type=='brandApplicant'){
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandApplicantMin = str.split(' - ')[0] || null;
            this.popoverNumObj.brandApplicantMax = str.split(' - ')[1] || null;
            this.checkedConditionObj.brandApplicantMin = str.split(' - ')[0] || null;
            this.checkedConditionObj.brandApplicantMax = str.split(' - ')[1] || null;
          } else if(item.type=='brandReg'){
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandRegMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandRegMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandRegMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandRegMax = str.split(' - ')[1] || null;;
          } else if(item.type=='brandTransfer'){
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandTransferMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandTransferMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandTransferMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandTransferMax = str.split(' - ')[1] || null;;
          } else if(item.type=='brandIncrease'){
            let str = item.dictLabel.split(': ')[1];
            this.popoverNumObj.brandIncreaseMin = str.split(' - ')[0] || null;;
            this.popoverNumObj.brandIncreaseMax = str.split(' - ')[1] || null;;
            this.checkedConditionObj.brandIncreaseMin = str.split(' - ')[0] || null;;
            this.checkedConditionObj.brandIncreaseMax = str.split(' - ')[1] || null;;
          } else if(item.type=='dateRange'){
            this.dateType = item.dictValue.split(';')[0] + '';
            this.dateRange = item.dictValue.split(';')[1].split(',');
            if(this.dateType == '1'){
              this.checkedConditionObj.appStartDate = this.dateRange[0];
              this.checkedConditionObj.appEndDate = this.dateRange[1];
            } else if(this.dateType == '2'){
              this.checkedConditionObj.announcementStartDate = this.dateRange[0];
              this.checkedConditionObj.announcementEndDate = this.dateRange[1];
            } else if(this.dateType == '3'){
              this.checkedConditionObj.regStartDate = this.dateRange[0];
              this.checkedConditionObj.regEndDate = this.dateRange[1];
            } else if(this.dateType == '4'){
              this.checkedConditionObj.upStartDate = this.dateRange[0];
              this.checkedConditionObj.upEndDate = this.dateRange[1];
            } else if(this.dateType == '5'){
              this.checkedConditionObj.downStartDate = this.dateRange[0];
              this.checkedConditionObj.downEndDate = this.dateRange[1];
            } else if(this.dateType == '6'){
              this.checkedConditionObj.tradeStartDate = this.dateRange[0];
              this.checkedConditionObj.tradeEndDate = this.dateRange[1];
            }
          } else if(item.type=='regNo'){
            this.diyRegNoIpt = item.dictValue;
            this.checkedConditionObj.regNos = item.dictValue ? item.dictValue.split('\n').join(',') : '';
          } else if(item.type=='brandDefinition'){
            that.bdIptType = item.dictValue.split(';')[0] || '1';
            if(that.bdIptType == 3){
              this.diyBrandDefinitionIpt = item.dictLabel.split(' 且 不包含: ')[0].split('品牌释义包含: ')[1]||'';
              this.diyNoBrandDefinitionIpt = item.dictLabel.split(' 且 不包含: ')[1]||'';
            } else if(that.bdIptType == 1){
              this.diyBrandDefinitionIpt = item.dictLabel.split(': ')[1]||'';
            } else if(that.bdIptType == 2){
              this.diyNoBrandDefinitionIpt = item.dictLabel.split(': ')[1]||'';
            }
            if(this.bdIptType==1){
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = null;
            } else if(this.bdIptType==2){
              this.checkedConditionObj.brandDefinition = null;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            } else if(this.bdIptType==3){
              this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt;
              this.checkedConditionObj.noHasBrandDefinition = this.diyNoBrandDefinitionIpt;
            }
          } else if(item.type=='scope'){
            this.diyScopeIpt = item.dictValue;
            this.checkedConditionObj.scope = item.dictValue;
          } else if(item.type=='remark'){
            this.diyRemarkIpt = item.dictValue;
            this.checkedConditionObj.remark = item.dictValue;
          } else if(item.type=='structName'){
            this.checkedConditionObj.struct = item.dictValue.split('、');
            for(let i = 0; i < this.brandStructOpts.length; i++){
              if(item.dictValue.indexOf(this.brandStructOpts[i].dictValue) > -1){
                this.$set(this.brandStructOpts[i],'active',true);
              }
            }
          } else if(item.type=='saleStatusName'){
            this.checkedConditionObj.upOrDown = item.dictValue;
            this.colData1.forEach(col=>{
              if(col.prop == item.type){
                this.$set(col,'curSelect',item.dictValue);
              }
            })
          } else if(item.type=='attrName'){
            this.checkedConditionObj.relateAttrId = item.dictValue.split('、');
            for(let i = 0; i < this.attrNameOpts.length; i++){
              if(item.dictValue.indexOf(this.attrNameOpts[i].dictValue) > -1){
                this.$set(this.attrNameOpts[i],'active',true);
              }
            }
          } else if(item.type=='statusName'){
            this.checkedConditionObj.statusName = item.dictValue.split('、');
            for(let i = 0; i < this.statusNameOpts.length; i++){
              if(item.dictValue.indexOf(this.statusNameOpts[i].dictValue) > -1){
                this.$set(this.statusNameOpts[i],'active',true);
              }
            }
          } else if(item.type=='sellStatus'){
            this.checkedConditionObj.sellStatus = item.dictValue.split('、');
            for(let i = 0; i < this.sellStatusOpts.length; i++){
              if(item.dictValue.indexOf(this.sellStatusOpts[i].dictValue) > -1){
                this.$set(this.sellStatusOpts[i],'active',true);
              }
            }

          } else if(item.type=='storeName'){
            this.checkedConditionObj.relateStoreId = item.dictValue.split('、');
            for(let i = 0; i < this.storeNameOpts.length; i++){
              if(item.dictValue.indexOf(this.storeNameOpts[i].dictValue) > -1){
                this.$set(this.storeNameOpts[i],'active',true);
              }
            }
          } else if(item.type=='brandChineseNum'){
            if(item.dictValue.indexOf('-') > -1){
              this.checkedConditionObj.brandChineseNumMin = item.dictValue.split('-')[0];
              this.checkedConditionObj.brandChineseNumMax = item.dictValue.split('-')[1];
              this.bcNumMin = item.dictValue.split('-')[0];
              this.bcNumMax = item.dictValue.split('-')[1];
            } else {
              arr1.push(item.dictValue);
              this.brandChineseNumOpts.forEach(bn=>{
                if(bn.dictValue == item.dictValue){
                  this.$set(bn,'active',true);
                }
              })
            }
          } else if(item.type=='brandEngNum'){
            if(item.dictValue.indexOf('-') > -1){
              this.checkedConditionObj.brandEnglishNumMin = item.dictValue.split('-')[0];
              this.checkedConditionObj.brandEnglishNumMax = item.dictValue.split('-')[1];
              this.beNumMin = item.dictValue.split('-')[0];
              this.beNumMax = item.dictValue.split('-')[1];
            } else {
              arr2.push(item.dictValue);
              this.brandEngNumOpts.forEach(bn=>{
                if(bn.dictValue == item.dictValue){
                  this.$set(bn,'active',true);
                }
              })
            }
          } else if(item.type=='sellPrice'){
            this.checkedConditionObj.sellMinPrice = item.dictValue.split('-')[0];
            this.checkedConditionObj.sellMaxPrice = item.dictValue.split('-')[1];
            if(item.isZdy == '1'){
              this.minPrice = item.dictValue.split('-')[0];
              this.maxPrice = item.dictValue.split('-')[1];
            } else {
              this.curSelPriceVal = item.dictValue;
            }
          } else if(item.type=='labelNames'){
            let ss = this.labelNameOpts.find(it => it.dictValue === item.dictValue) ? item.dictValue : null;
            ss && arr3.push(ss);
          } else if(item.type=='45types'){
            arr4.push(item.dictValue + '');
          }
        })
        Object.assign(that.checkedConditionArr, data);

        that.$nextTick(()=>{
          that.checkedConditionObj.brandChineseNumType = arr1;
          that.checkedConditionObj.brandEnglishNumType = arr2;
          that.selLnArr = arr3;
          that.checkedConditionObj.relateLabelIds = that.selLnArr.join(',');

          let intCls = [],terms = [];
          that.checkedSmallType = arr4;
          that.checkedSmallType.forEach(item=>{
            if(item.length > 3){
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
      changeSelCondition(item){
        this.selectedHistoryCondition = item.id;
        this.selectedHistoryConditionName = item.conditionName;
        this.filterState = false;
        let key = this.historyConditionOptions.filter(item=>item.id==this.selectedHistoryCondition)[0].conditionName
        this.getConditionListFn(key);
      },

      showImg(img){
        clearTimeout(this.timer)
        this.imgUrl = img.indexOf('.pdf') >-1 ? pdf : (img.indexOf('http') > -1 ? img : this.toBaseUrl + img);
        this.imgShow = true;
        // this.timer = setTimeout(() => {
        //   this.imgShow = false;
        // }, 2000);
      },

      goBrandInfo(curBrand) {
        let brandInfoPage = `${location.protocol}//${location.host}/trademarkDetails?brandId=${curBrand && curBrand.idStr}&satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}`;
        window.open(brandInfoPage, '_blank', 'width=1200, height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
      },

      showUpload(type){
        this.fileType = type;
        this.showBatchUploadDiaVisible = true;
      },
      closeUploadDialog(payload){
        this.showBatchUploadDiaVisible = false;
        this.fileType = '';
        if(payload=='refresh'){
          this.homePagination.pageNo = 1;
          this.getList();
          this.getWarehouseFieldCountFn();
        }
      },
      toNineGrid(){
        this.multipleSelection1
        if(this.multipleSelection1.length == 0){
          this.$message.warning('请选择要操作的数据');
          return;
        }
        if(this.multipleSelection1.length > 100){
          this.$message.warning('亲~九宫格分享最多支持100件商标哟，请调整后再试试~');
          return;
        }
        let checkedBrandArr = [];
        this.multipleSelection1.forEach(item=>{
          checkedBrandArr.push({id: item.idStr, qdsLogoImgUrl: item.brandDrawImage ? (item.brandDrawImage.indexOf('http') > -1 ? item.brandDrawImage : this.toBaseUrl + item.brandDrawImage) : '',
           qdsHbLogoImgUrl: item.logoOriginalUrl.indexOf('http') > -1 ? item.logoOriginalUrl : this.imgPrefix + item.logoOriginalUrl,
          tmName: item.tmName, price: item.sellPrice, intCls: item.intCls, regNo: item.regNo})
        })
        addRedisData({type: 'girdShareData', content: JSON.stringify(checkedBrandArr)}).then(res=>{
          if(res.code=='00000'){
            let nineGridPage = `${location.protocol}//${location.host}/nineGridShare?satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}`;
            window.open(nineGridPage, '_blank', 'width=1350, height=830,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
          }
        })
        // this.$store.commit(`warehouse/${type.SET_SELECTED_BRAND_ARR}`, checkedBrandArr);

      },
      deleteFilter(item){
        this.deleteFilterObj = item
        this.removeTagFlag=true
      },
      async deleteById(){
        let params = {
          id: this.deleteFilterObj.id
        }
        await batchRemove(params).then(res => {
          if (res.success) {
            this.removeTagFlag=false
            this.$message.success('删除成功');
            this.getConditionListFn();
          }
        })
      },
      changeImgStr(img){
        this.imgStr = img
      },
      async onCertificateChange(file) {
        let type = ["jpg", "jpeg", "png"];
        const suffix = file.name.substring(file.name.lastIndexOf(".") + 1);
        const isType = type.includes(suffix);
        const isLimit = file.size / 1024 < 300;//小于300kb,参照权搜
        if (!isType) {
          this.$toast.showToast(`上传文件只能是 ${type.join(",")} 格式!`);
          return
        }
        if (!isLimit) {
          this.$toast.showToast(`请上传小于300KB的图片!`);
          return
        }
        let { code, subCode, data, subMessage } = await this.uploadFile(file);
        if (code == 9091 && subCode == 10002) {
          if (data.urls[0].length > 0) {
            this.showImageCropper = true;
            this.initialImg = this.prefix + data.urls[0];
          } else {
            this.$toast.showToast("上传失败");
          }
        } else {
          this.$toast.showToast(subMessage);
        }
      },
      handleMouseover() {
        this.showHoverPayload = true;
      },
      handleMouseleave() {
        this.showHoverPayload = false;
      },
      reUploadCover() {
        this.showImageCropper = true;
      },
      async uploadFile(file) {
        if(file.raw){
          this.fileRawSize = file.raw.size;
        }
        let params = Object.assign({}, this.baseQueryParams, {
          chunk: 0,
          chunks: 1,
          type: 15,
          name: file.name,
          fileSize: this.fileRawSize,
          file: file.raw,
          timestamp: new Date().getTime(),
          sign: new Date().getTime()
        });
        let res = await imgUpload(params);
        return res;
      },
      openImportHistoryListDia(payload){
        this.fileTypeHis = payload;
        this.showBatchUploadDiaVisible = false
        this.importHistoryListVisible = true
      },
      closeImpHisDialog(){
        this.fileTypeHis = '';
        this.importHistoryListVisible = false
      },
      searchListByTmid(tmid,img){
        this.homePagination.pageNo = 1;
        this.homePagination.pageSize = 100;
        this.searchTmids = tmid
        this.showImageCropper = false
        this.imgStr = img
        this.getWarehouseFieldCountFn();
        this.getList()
      },
      closePicture(){
        this.showImageCropper = false;
        this.initialImg = null;
        this.imgStr = null;
        this.searchTmids = '';
        this.homePagination.pageNo = 1;
        this.homePagination.pageSize = 100;
        this.getWarehouseFieldCountFn();
        this.getList()
        this.$refs['pictureCropperDia'].clearSaveImg(false);
        this.$refs['pictureCropperDia'].clearInitialImg();
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';
  .trademarkWarehouse {
    // padding: 1px 20px;
    background: #fff;
    // box-sizing: border-box;
    font-family: MicrosoftYaHei !important;
    min-height: calc(100vh - 120px);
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
    .dropdownBtn{
      margin: 0 10px;
      .dorpBtn{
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
        &:hover{
          color: #FF7200;
          border-color: #FF7200;
          background-color: #FFF1E6;
          .el-icon-arrow-down {
            transform: rotate(180deg);
          }
        }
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
    .flex{
      display: flex;
    }
    .searchCondition{
      padding: 1px 40px;
      background: #fff;
      box-sizing: border-box;
      overflow: hidden;
    }
    .condition-wrapper{
      background: #fafafa;
      width: 100%;
      padding: 8px 10px;
      box-sizing: border-box;
      margin: 10px 0 14px;
      // min-width: 1260px;
      .mainSearchBtn{
        width: 72px;
        height: 30px;
        line-height: 30px;
        background: #ff7200;
        border-radius: 2px;
        font-weight: 400;
        font-size: 13px;
        color: #FFFFFF;
        box-sizing: border-box;
        cursor: pointer;
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        right: -200px;
        top: -1px;
        .searchBtn{
          display: inline-block;
          width: 16px;
          height: 16px;
          vertical-align: sub;
          margin-right: 6px;
        }
      }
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
              padding: 6px 18px 6px 8px;
              margin-right: 8px;
              margin-bottom: 4px;
              margin-top: 4px;
              max-width: 245px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              position: relative;
              img{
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
            font-family: MicrosoftYaHei;
            font-weight: 400;
            color: #FF7200;
            cursor: pointer;
            line-height: 36px;
            margin-left: 10px;
          }
        }
      }
      .condition-history{
        width: 158px;
        display: flex;
        margin-left: 10px;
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
        .hisSel{
          width: 150px;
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

      .conditionContent{
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        margin-top: 10px;
        .mainCondition{
          display: flex;
          align-items: center;
          // max-width: calc(100% - 400px);
          flex-wrap: wrap;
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
            margin-right: 6px;
            margin-bottom: 6px;
          }
          .mixIpt{
            height: 30px;
            line-height: 30px;
            border: 1px solid #DDDDDD;
            &::v-deep .el-input-group__prepend{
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
            &::v-deep .el-input-group__append{
              background-color: #fff;
              border: none !important;
              // border-left: none !important;
              // &::v-deep .el-input__inner{
              //   border-left: none !important;
              // }
            }
            &::v-deep .el-input__inner{
              border: none !important;
              // border-left: none !important;
              // border-right: none !important;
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
            .searchBtn{
              width: 14px;
              height: 14px;
              cursor: pointer;
            }
          }
          .prependSelect{
            display: flex;
            margin-right: 6px;
            border: 1px solid #DDDDDD;
            border-radius: 2px;
            height: 28px;
            line-height: 28px;
            background: #fff;
            margin-bottom: 6px;
            &:hover{
              border: 1px solid #ff7200;
            }
            .label{
              font-size: 12px;
              font-family: MicrosoftYaHei;
              font-weight: 400;
              color: #999999;
              padding: 0 0 0 8px;
              line-height: 28px;
            }
            .selectWra{
              width: 80px;
              border: none !important;
              &::v-deep .el-input__inner{
                border: none !important;
                height: 28px;
                line-height: 28px;
                font-size: 12px !important;
                padding-left: 4px;
                padding-right: 20px;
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
          }

          .popoverText{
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
            &:hover{
              border: 1px solid #FF7200;
            }
          }
          .actPopText{
            color: #FF7200;
            // border: 1px solid #FF7200;
          }
        }
        .associatSearch{
          border: 1px solid #DDDDDD;
          // border-right: none;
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
          .seacBox{
            width: 265px;
            ::v-deep .el-input__inner{
              display: inline-block;
              width: 265px;
              height: 26px;
              font-size: 12px;
              border: none !important;
              padding-left: 0;
            }
          }
          // .seacBox:nth-of-type(2){
          //   width: 386px;
          //   ::v-deep .el-input__inner{
          //     width: 376px;
          //   }
          // }
          .seacBoxOnly{
            width: 667px;
            ::v-deep .el-input__inner{
              width: 667px;
            }
          }
          .associatSearchIcon{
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
            img{
              display: inline-block;
              width: 18px;
              height: 18px;
            }
          }
          .graphicRetrieval{
            display: inline-block;
            width: 100px;
            height: 30px;
            line-height: 30px;
            background: #FF9900;
            border-radius: 2px;
            position: absolute;
            right: -115px;
            top: -1px;
            font-weight: 400;
            font-size: 13px;
            color: #FFFFFF;
            padding-left: 14px;
            box-sizing: border-box;
            cursor: pointer;
            .searchBtn{
              display: inline-block;
              width: 16px;
              height: 16px;
              vertical-align: sub;
            }
          }
          .graphicRetrieval:hover,
          .associatSearchIcon:hover{
            background: #FF7200;
          }
        }
      }
      .iptType{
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
    .main-content{
      margin-top: 10px;
      padding: 0 40px 10px;
      background: #fff;
      box-sizing: border-box;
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
        margin-top: 6px;
        .empty{
          text-align: center;
          // padding: 70px 0 120px;
          .no-data-img{
            width: 200px;
            height: 125px;
            margin: 0 auto;
            img{width: 100%}
          }
        }
        // margin-top: 14px;
        &::v-deep .el-table{
          font-size: $font-size-small;
          thead th{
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
          .el-table__body tr.current-row > td.el-table__cell{
            background-color: #ecf5ff !important;
          }
          .el-table__fixed-right, .el-table__fixed {
            height:auto !important;
            bottom:12px !important;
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
            padding-left: 0 !important;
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
        .colHeadPriceText{
          display: inline-block;
          .searIcon{
            width: 14px;
            cursor: pointer;
            position: relative;
            top: 2px;
          }
        }

        .imgItem{
          display: flex;
          width: 100px;
          height: 100px;
          align-items: center;
          cursor: pointer;
          img{
            width: 100%;
            height: 100%;
            max-height: 100px;
            max-width: 100px;
            object-fit: contain;
          }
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
      }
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
        .clearBtn{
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
      &::v-deep .el-pagination{
        padding-right: 0 !important;
      }
      &::v-deep .el-pagination__total{
        margin-right: 0 !important;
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

    .lineItem{
      // display: flex;
      // align-items: center;
      font-size: 12px;
      .label{
        // width: 70px;
        line-height: 32px;
      }
      .con{
        .ipt{
          width: 300px;
        }
      }
    }
    .footer{
      text-align: right;
      margin-top: 50px;
      .btn{
        width: 80px;
      }
    }
  }

  .imgShowDialog {
    &::v-deep .el-dialog__body, &::v-deep .el-dialog__header {
      padding: 0;
    }
    .imgCon{
      width: 550px;
      height: 400px;
      padding: 10px;
      box-sizing: border-box;
      img{
        width: 100%;
        height: 100%;
        max-width: 550px;
        max-height: 400px;
        object-fit: contain;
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
      line-height: 28px;
    }
    .headerCheckboxGroup{
      &::v-deep .el-checkbox{
        display: block !important;
        line-height: 28px;
      }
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
        .filter-li{
          display: flex;
          justify-content: space-between;
          align-items: center;
          img{
            display: none;
            width: 20px;
            height: 20px;
            margin-right: 10px;
          }
          .conditionName{
            display: inline-block;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
        .filter-li:hover{
          img{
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
.no-data-img img{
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

.diyFilterIptPopoverWrapper{
  width: 300px;
  height: 210px;
  .diyFilterIptCon{
    padding: 20px 20px 10px;
    height: 115px;
    .bdIptTypeSelect{
      margin-bottom: 10px;
      width: 170px;
    }
    .bdIptTypeWra{
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      .bdIptTypeItem{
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
        &:hover{
          border: 1px solid #FFD3B0;
        }
      }
      .bdTypeAct{
        background: rgba(255,114,0,0.1);
        border-radius: 1px;
        border: 1px solid #FFD3B0;
        color: #FF7200;
      }
    }

    .diyFilterIpt{
      width: 260px;
      margin-bottom: 5px;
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
      color: #333;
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
    .diyNum{
      padding-right: 8px;
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #666666;
      line-height: 26px;
      .diyNumInputWra{
        border-radius: 1px;
        border: 1px solid #E4E4E4;
      }
      .diyNumInput {
        width: 74px;
        height: 28px;
        border: none !important;
        .el-input__inner{
          border: none !important;
          text-align: center;
        }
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
        font-family: MicrosoftYaHei, MicrosoftYaHei;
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
.diyMulPopoverWrapper{
  width: 24 0px;
  .diyMulCon{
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
    .nd{
      font-size: 12px;
      color: #DDDDDD;
      text-align: center;
    }
    .mulDictLabel{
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
    .mul_active{
      color: #FF7200;
      background-image: url('@/assets/images/trademarkWarehouse/icon-duihao.png'); /* 替换为自定义图标的路径 */
      background-size: 20px;
      background-repeat: no-repeat;
      background-position: 136px;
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
  min-height: 330px;
  .lnWra{
    padding: 20px 15px;
    .lnIptWr{
      width: 278px;
      &:v-deep .el-select-dropdown__wrap {
        max-height: 160px !important;
      }
      .icon-search{
        width: 14px;
        height: 14px;
        position: relative;
        top: 9px;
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
      font-family: MicrosoftYaHei;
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
.dropdownTen .el-select-dropdown__wrap{
  max-height: 380px !important;
}
.el-select-dropdown {
  margin-top: 3px !important;
}
.diyFilterIptCon{
  .el-textarea__inner::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }
  .el-textarea__inner::-webkit-scrollbar-thumb {
    background-color: #E5E5E5;
    border-radius: 6px;
  }
}
.diyRegNoIptSty textarea{
  resize: none;
}
.search-img-box {
  position: fixed;
  top: 340px;
  right: 14px;
  width: 150px;
  box-sizing: border-box;
  background: #f9f9f9;
  box-shadow: 0px 2px 6px 2px #eff0f6;
  border: 1px solid #ffbb7f;
  border-radius: 2px;
  padding: 0 10px 10px;
  font-size: 12px;
  font-family: MicrosoftYaHei;
  color: #999999;
  text-align: center;
  //cursor: pointer;
  z-index: 110;

  .img-title {
    cursor: move;
    font-size: 12px;
    color: #222222;
    padding-top: 14px;
    padding-bottom: 10px;
    position: relative;
    .closeImg{
      position: absolute;
      right: 0;
      top: 6px;
      cursor: pointer;
      width: 12px;
      height: 12px;
    }
  }

  .img-bottom-box{
    position: relative;
    #reUploadCover{
      display: inline-block;
      width: 130px;
      height: 130px;
    }
    .mouseoverBox{
      position: absolute;
      left: 0;
      top: 0;
      width: 130px;
      height: 130px;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      .reLoadBtn{
        width: 80px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        border-radius: 2px;
        border: 1px solid #FFFFFF;
        color: #fff;
        font-size: 12px;
      }
    }
  }
  .upload-hover {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, .6);
    .hover-reload, .hover-zoom {
      width: 100%;
      height: 100%;
      height: 20px;
      line-height: 20px;
      color: #fff;
      font-size: $font-size-small;
      text-align: center;
      text-decoration: underline;
      cursor: pointer;
    }
  }

  .el-upload {
    width: 100%;
  }

  .before-upload{
    width: 200px;
    height: 200px;
  }
  .upload-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .tab {
    margin-top: 10px;
    margin-bottom: 8px;

    a {
      display: inline-block;
      padding: 0px 4px;
      line-height: 24px;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      font-size: 13px;
      color: #666666;
      text-align: center;

      &:nth-child(1) {
        border-right: 0;
      }

      &.active {
        background: #FFF0E5;
        border: 1px solid #FF7200;
        color: #FF7200;
      }
    }
  }
}
.labelNamesFooter{
  width: 100%;
  position: absolute;
  display: flex;
  bottom: 0;
  justify-content: space-evenly !important;
  box-sizing: border-box;
}
.diyTooltip{
  max-width: 300px !important;
  padding: 10px;
  box-sizing: border-box;
  background: #FFFFFF;
  line-height: 16px;
  box-shadow: 0px 0px 6px 2px rgba(12, 27, 50, 0.1);
}
</style>