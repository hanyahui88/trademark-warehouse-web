<template>
  <div id="designTable">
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
            <div class="prependSelect" v-if="isPendingApproval">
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
            <div class="prependSelect" v-if="isPendingApproval">
              <span class="label">设计师</span>
              <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in isBrandDefinitionOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <!-- 所属端口 -->
            <div class="prependSelect" v-if="isPendingApproval">
              <span class="label">所属端口</span>
              <el-select v-model="checkedConditionObj.isBrandDefinition" @change="changeCondition('isBrandDefinition')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in isBrandDefinitionOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <!-- 商标类别 -->
            <div class="prependSelect" v-if="isPendingApproval">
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
            <div class="prependSelect" v-if="isPendingApproval">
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
        <div class="right-btn" v-if="pageType == '1'">
          <el-button type="primary" class="plainBtn" @click="batchAllocation()"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量分配
          </el-button>
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')"
            @click="addDesign()">新增设计
          </el-button>
        </div>
        <div class="right-btn" v-if="pageType == '2'">
          <el-button type="primary" class="plainBtn" @click="batchAllocation()"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量分配
          </el-button>
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量上传
          </el-button>
        </div>
        <div class="right-btn" v-if="pageType == '4'">
          <el-button type="primary" class="plainBtn"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">设置精品设计
          </el-button>
          <el-button type="primary" class="plainBtn"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量导出
          </el-button>
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')">批量上传
          </el-button>
        </div>

        <div id="designTable" class="table-content" ref="tableContent">
          <el-table :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row
            row-key="idStr" @selection-change="handleSelectionChange1" @sort-change="handleSortChange">
            <!-- 选择列 -->
            <el-table-column type="selection" width="50" align="center" :reserve-selection="true"></el-table-column>
            <!-- 动态列渲染 -->
            <template v-for="(column) in colData1">
              <el-table-column v-if="column && column.show" :fixed="column.isFixed" :label="column.label"
                :key="column.label" :prop="column.prop" :sortable="column.sortable" :align="column.align"
                :min-width="column.width">
                <template #header>
                  <div v-if="column.prop == 'intClsName'">
                    <nice-all-type-dialog ref="niceAllTypeDialog" :checked-type="checkedSmallType"
                      @changeTypes="changeTypes">
                    </nice-all-type-dialog>
                  </div>
                  <div
                    v-else-if="column.prop == 'regNo' || column.prop=='brandDefinition' || column.prop == 'scope' || column.prop == 'remark'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyFilterIptPopoverWrapper">
                        <div class="diyFilterIptCon">
                          <el-input v-if="column.prop == 'regNo'" type="textarea" v-model="diyRegNoIpt"
                            class="diyFilterIpt diyRegNoIptSty" placeholder="请输入筛选内容，多项换行符分割" size="small"
                            :autosize="{ minRows: 4, maxRows: 4}"></el-input>
                          <el-input v-if="column.prop == 'scope'" v-model="diyScopeIpt" class="diyFilterIpt"
                            placeholder="请输入筛选内容" size="small"></el-input>
                          <el-input v-if="column.prop == 'remark'" v-model="diyRemarkIpt" class="diyFilterIpt"
                            placeholder="请输入筛选内容" size="small"></el-input>
                          <div v-if="column.prop == 'brandDefinition'" class="">
                            <div class="bdIptTypeWra">
                              <div v-for="(mul) in bdIptTypeOpts" :key="mul.dictValue" class="bdIptTypeItem"
                                :class="{ 'bdTypeAct': (mul.dictValue == bdIptType)}"
                                @click="changeBdIptType(mul.dictValue)">
                                {{mul.dictLabel}}</div>
                            </div>
                            <el-input v-if="bdIptType != '2'" v-model="diyBrandDefinitionIpt" class="diyFilterIpt"
                              placeholder="请输入包含关键词..." size="small"></el-input>
                            <el-input v-if="bdIptType != '1'" v-model="diyNoBrandDefinitionIpt" class="diyFilterIpt"
                              placeholder="请输入不含关键词..." size="small"></el-input>
                          </div>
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
                  <div v-else-if="column.prop == 'structName'" :title="column.label">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="brandStructOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in brandStructOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}</div>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'saleStatusName'">
                    <el-select v-model="column.curSelect" size="small" class="headerSelWra"
                      @change="changeHeaderSel($event,column)">
                      <el-option v-for="item in upOrDownOpts" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue">
                      </el-option>
                    </el-select>
                  </div>
                  <div v-else-if="column.prop == 'attrName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="attrNameOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in attrNameOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}</div>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'downReason'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="reasonDelistOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in reasonDelistOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}</div>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'tmName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyTmNamePopoverWrapper">
                        <div class="diyTmNameCon">
                          <div class="diyTit">中文字数</div>
                          <div class="diyTmNameList">
                            <span v-for="(numItem) in brandChineseNumOpts" :key="numItem.dictValue" class="numItem"
                              :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                              @click="toggleActive(numItem, 'bc')">
                              {{ numItem.dictLabel }}
                            </span>
                          </div>
                          <div class="diyNum">
                            <span class="diyNumText" style="color: #999;">自定义字数：</span>
                            <div class="diyNumInputWra">
                              <el-input v-model="bcNumMin" size="mini" class="diyNumInput" placeholder="最小"
                                onkeyup="value=value.replace(/\D/g,'')" @input="handleInputNum($event,'bc')"></el-input>
                              <span style="margin: 0 5px;"> - </span>
                              <el-input v-model="bcNumMax" size="mini" class="diyNumInput" placeholder="最大"
                                onkeyup="value=value.replace(/\D/g,'')" @input="handleInputNum($event,'bc')"></el-input>
                            </div>
                          </div>
                          <div class="diyTit">英文字数</div>
                          <div class="diyTmNameList">
                            <span v-for="(numItem) in brandEngNumOpts" :key="numItem.dictValue" class="numItem"
                              :class="{ 'bid-band_active': (numItem.active && numItem.active == true)}"
                              @click="toggleActive(numItem, 'be')">
                              {{ numItem.dictLabel }}
                            </span>
                          </div>
                          <div class="diyNum">
                            <span class="diyNumText" style="color: #999;">自定义字数：</span>
                            <div class="diyNumInputWra">
                              <el-input v-model="beNumMin" size="mini" class="diyNumInput" placeholder="最小"
                                onkeyup="value=value.replace(/\D/g,'')" @input="handleInputNum($event,'be')"></el-input>
                              <span style="margin: 0 5px;"> - </span>
                              <el-input v-model="beNumMax" size="mini" class="diyNumInput" placeholder="最大"
                                onkeyup="value=value.replace(/\D/g,'')" @input="handleInputNum($event,'be')"></el-input>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'sellPrice'" style="display: inline-block;">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diySellPricePopoverWrapper">
                        <div class="diySellPriceCon">
                          <div class="iptPrice">
                            <el-input class="iptWr" size="small" v-model="minPrice" placeholder="最小值"
                              onkeyup="value=value.replace(/\D/g,'')" @input="resetSelPrice()"></el-input>
                            <span class="sep">至</span>
                            <el-input class="iptWr" size="small" v-model="maxPrice" placeholder="最大值"
                              onkeyup="value=value.replace(/\D/g,'')" @input="resetSelPrice()"></el-input>
                          </div>
                          <div v-for="(priceVa) in sellPriceOpts" :key="priceVa.dictValue" class="priceDictLabel"
                            :class="{actPrice: curSelPriceVal == priceVa.dictValue}"
                            @click="changeSelPrice(priceVa.dictValue)">{{priceVa.dictLabel}}</div>
                        </div>
                        <div class="footer">
                          <span class="resetBtn" @click="resetDiySellPrice(column)">重置</span>
                          <span class="confirmBtn" @click="confirmDiySellPricePop(column)">确认</span>
                        </div>
                      </div>
                      <span slot="reference" class="colHeadPriceText" @click="showDiyFilterPop(column)">
                        {{ column.label }}
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'labelNames'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyLnPopoverWrapper" style="position: relative;">
                        <div class="lnWra">
                          <el-select v-model="selLnArr" size="small" class="lnIptWr" multiple collapse-tags filterable
                            popper-class="myOption" :popper-append-to-body="true" placeholder="标签关键字"
                            :filter-method="lnFilterMethod">
                            <el-option v-for="item in labelNameOpts" :key="item.dictValue" :label="item.dictLabel"
                              :value="item.dictValue" :title="item.dictLabel" class="historyConditionOpt"
                              style="width: 278px;">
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
                              <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)"
                                alt="" />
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
                        <img class="searIcon"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>

                  <div v-else-if="column.prop == 'statusName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="statusNameOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in statusNameOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}({{ mul.count }})</div>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'sellStatus'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="sellStatusOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in sellStatusOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}({{ mul.count }})</div>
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
                        <img class="searIcon" style="width: 10px;"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiaoxing.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else-if="column.prop == 'storeName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyMulPopoverWrapper">
                        <div v-if="storeNameOpts.length > 0" class="diyMulCon">
                          <div v-for="(mul) in storeNameOpts" :key="mul.dictValue" class="mulDictLabel"
                            :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                            {{mul.dictLabel}}({{ mul.count }})</div>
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
                        <img class="searIcon"
                          :src="column.showDiyFilter ? require('@/assets/images/trademarkWarehouse/icon-search-active.png') : require('@/assets/images/trademarkWarehouse/icon-search.png')"
                          alt="" />
                      </span>
                    </el-popover>
                  </div>
                  <div v-else style="display: inline-block;">{{ column.label }}</div>
                </template>

                <template slot-scope="scope">
                  <div v-if="column.prop == 'brandDrawImage' || column.prop == 'brandEffectImage'">
                    <span v-if="scope.row[column.prop]" class="imgItem" @click="showImg(scope.row[column.prop])">
                      <img
                        :src="scope.row[column.prop+'Thumbnail'].indexOf('.pdf') >-1 ? pdf : (scope.row[column.prop+'Thumbnail'].indexOf('http') > -1 ? scope.row[column.prop+'Thumbnail'] : toBaseUrl + scope.row[column.prop+'Thumbnail'])"
                        alt="" />
                    </span>
                    <span v-else>--</span>
                  </div>
                  <div class="mulEllipsis"
                    v-else-if="column.prop == 'brandDefinition' || column.prop == 'scope' || column.prop == 'goodCode' || column.prop == 'labelNames' || column.prop == 'attrName' || column.prop == 'storeName' || column.prop == 'remark' || column.prop == 'downReason'">
                    <el-tooltip class="item" popper-class="diyTooltip" effect="dark"
                      :content="scope.row[column.prop] || '--'" placement="top">
                      <span class="mulEllipsis">{{ scope.row[column.prop] || '--' }}</span>
                    </el-tooltip>
                  </div>
                  <div v-else-if="column.prop == 'regNo'" class="ellipsis">
                    <span v-if="scope.row.country == '中国'" style="cursor: pointer;text-decoration: underline;"
                      @click="goodsDetail(scope.row)">{{ scope.row[column.prop] || '--' }}</span>
                    <span v-else style="cursor: not-allowed;">{{ scope.row[column.prop] || '--' }}</span>
                  </div>
                  <div class="mulEllipsis" :title="scope.row[column.prop] / 100" v-else-if="column.prop == 'sellPrice'">
                    {{ scope.row[column.prop] ? scope.row[column.prop] / 100 : '--' }}
                  </div>
                  <div v-else class="ellipsis" :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}
                  </div>
                </template>
              </el-table-column>
            </template>


            <!-- 操作列 -->
            <el-table-column fixed="right" label="操作" width="60" align="center">
              <template slot-scope="scope">
                <!-- 详情按钮 -->
                <el-button v-if="pageType == '1'" style="width: unset;" size="small" type="text"
                  @click="goBrandInfo(scope.row)">分配</el-button>
                <el-button v-else style="width: unset;" size="small" type="text" @click="updateDesignInfo(scope.row)">上传
                </el-button>
              </template>
            </el-table-column>
          </el-table>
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
      </div>
    </div>
    <el-dialog :visible.sync="proposalDesignDialogShow" class="proposalDesignDialog confirmDialog" width="1000px"
      title="提案设计" top="50px" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <proposalDesignDialog :proposalDesignDialogObj="proposalDesignDialogObj" :pageType="pageType">
      </proposalDesignDialog>
    </el-dialog>
    <el-dialog :visible.sync="allocationDialogShow" class="allocationDialog" width="500px" title="分配设计" :show-close="true"
      :append-to-body="false" :close-on-click-modal="true">
      <allocationDialog ref="allocationDialog" @cancelDialog="allocationDialogShow = false" :allocationDialogArr="allocationDialogArr"></allocationDialog>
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
  import {
    intClsList,
    groupsData
  } from '@/utils/js/constant'
  import NiceAllTypeDialog from "./components/niceAllTypeDialog.vue";
  import proposalDesignDialog from './components/proposalDesignDialog.vue';
  import allocationDialog from './components/allocationDialog.vue';
  import GPagination from '@/components/g-pagination';
  import {
    sysDict,
    addRedisData,
    imgUpload
  } from '@/apis/common/common';

  import {
    mapState
  } from 'vuex';
  let CHECKED_CON_MAP = new Map();
  export default {
    name: '',
    components: {
      NiceAllTypeDialog,
      GPagination,
      proposalDesignDialog,
      allocationDialog,
    },
    props: {
      isPendingApproval: {
        type: Boolean,
        default: false
      },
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
        dateTypeOpts: [],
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

        tableData1: [],
        colData1: [{
          label: '提案编号',
          prop: 'regNo',
          width: "80",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '商标形式',
          prop: 'structName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '商标名称',
          prop: 'brandDrawImage',
          width: "130",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true
        }, {
          label: '商标类别',
          prop: 'intClsName',
          width: "100",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '所属端口',
          prop: 'structName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '创建时间',
          prop: 'brandDrawImage',
          width: "125",
          isFixed: false,
          sortable: 'custom',
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '所属部门',
          prop: 'structName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '设计师',
          prop: 'structName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '精品提案',
          prop: 'structName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '说明',
          prop: 'regNo',
          width: "80",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, ],
        bcNumMin: '',
        bcNumMax: '',
        beNumMin: '',
        beNumMax: '',
        /**
         * 效果图选项配置
         */
        isEffectPictureOpts: [{
            dictLabel: '全部',
            dictValue: null
          },
          {
            dictLabel: '有效果图',
            dictValue: 1
          },
          {
            dictLabel: '无效果图',
            dictValue: 0
          }
        ],

        /**
         * 同名商标类型选项
         */
        sameTmNameTypeOpts: [{
            dictLabel: '全部',
            dictValue: null
          },
          {
            dictLabel: '中文同名',
            dictValue: 1
          },
          {
            dictLabel: '英文同名',
            dictValue: 2
          }
        ],

        regYearOpts: [], // 注册年限选项

        /**
         * 备注选项
         */
        remarkOpts: [{
            dictLabel: '全部',
            dictValue: null
          },
          {
            dictLabel: '有备注',
            dictValue: 1
          },
          {
            dictLabel: '无备注',
            dictValue: 0
          }
        ],

        /**
         * 下架原因选项
         */
        reasonDelistOpts: [{
            dictLabel: '交易成功',
            dictValue: 1
          },
          {
            dictLabel: '官方核准转让',
            dictValue: 2
          },
          {
            dictLabel: '主体有风险',
            dictValue: 3
          },
          {
            dictLabel: '商标被异议',
            dictValue: 4
          },
          {
            dictLabel: '商标被撤三',
            dictValue: 5
          },
          {
            dictLabel: '其它',
            dictValue: 6
          },
        ],

        applicantTypeOpts: [], // 申请人类型选项

        /**
         * 弹窗显示控制
         */
        riskPopoverVisible: false, // 风险弹窗显示状态
        cgList: [], // 分类列表
        diyRegNoIpt: '', // 注册号输入

        /**
         * 品牌释义输入相关
         */
        bdIptType: '1', // 品牌释义输入类型(1:包含 2:不含 3:包含且不含)
        bdIptTypeOpts: [{
            dictValue: '1',
            dictLabel: '包含'
          },
          {
            dictValue: '2',
            dictLabel: '不含'
          },
          {
            dictValue: '3',
            dictLabel: '包含且不含'
          }
        ],
        diyBrandDefinitionIpt: '', // 品牌释义包含输入
        diyNoBrandDefinitionIpt: '', // 品牌释义不含输入
        diyScopeIpt: '', // 使用范围输入
        diyRemarkIpt: '', // 备注输入
        /**
         * 上下架状态选项
         */
        upOrDownOpts: [{
            dictValue: null,
            dictLabel: '挂售状态'
          },
          {
            dictValue: 1,
            dictLabel: '上架'
          },
          {
            dictValue: 0,
            dictLabel: '下架'
          }
        ],

        attrNameOpts: [], // 属性名称选项
        brandChineseNumOpts: [], // 中文字数选项
        brandEngNumOpts: [], // 英文字数选项

        /**
         * 销售价格相关
         */
        sellPriceOpts: [], // 销售价格选项
        minPrice: null, // 最低价格
        maxPrice: null, // 最高价格
        curSelPriceVal: null, // 当前选中的价格值

        /**
         * 标签相关
         */
        lnIptFilter: '', // 标签输入过滤
        labelNameOpts: [], // 标签名称选项
        dcLabelNameOpts: [], // 标签名称备份选项
        selLnArr: [], // 选中的标签数组
        selTmpList: [], // 临时选中列表

        /**
         * 状态相关选项
         */
        statusNameOpts: [], // 状态名称选项
        sellStatusOpts: [], // 销售状态选项
        storeNameOpts: [], // 仓库名称选项

        /**
         * 列表相关配置
         */
        colFilterVisible: false, // 列筛选显示状态
        colSelect1: [], // 选中的列
        colOptions1: [], // 列选项
        disabledColArr: ['商标名称', '申请号', '商标类别'], // 禁用选择的列

        /**
         * 批量操作相关
         */
        showBatchRemarkDiaVisible: false, // 批量备注对话框显示状态
        showBatchUDDiaVisible: false, // 批量上下架对话框显示状态
        status: null, // 状态
        showBatchAddLabelDiaVisible: false, // 批量添加标签对话框显示状态
        showBatchAttrDiaVisible: false, // 批量属性对话框显示状态
        batchType: '', // 批量操作类型

        /**
         * 保存条件相关
         */
        multipleSelection1: [],
        proposalDesignDialogShow: false,
        proposalDesignDialogObj: {},
        allocationDialogShow: false,
        allocationDialogArr: [],
        idStrList: [],
        intClsList: [],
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
          let dateTypeOpts = []
          if (newVal == '1') {
            dateTypeOpts = [{
              dictValue: 1,
              dictLabel: '创建时间'
            }, ]
          } else if (newVal == '2') {
            dateTypeOpts = [{
              dictValue: 1,
              dictLabel: '创建时间'
            }, {
              dictValue: 2,
              dictLabel: '分配时间'
            }, ]
          } else if (newVal == '3') {
            dateTypeOpts = [{
              dictValue: 1,
              dictLabel: '创建时间'
            }, {
              dictValue: 2,
              dictLabel: '分配时间'
            }, {
              dictValue: 3,
              dictLabel: '设计时间'
            }, ]
          } else if (newVal == '4') {
            dateTypeOpts = [{
              dictValue: 1,
              dictLabel: '创建时间'
            }, {
              dictValue: 2,
              dictLabel: '分配时间'
            }, {
              dictValue: 3,
              dictLabel: '设计时间'
            }, {
              dictValue: 4,
              dictLabel: '审核时间'
            }, ]
          }
          this.dateTypeOpts = [...dateTypeOpts]
        },
        deep: true,
        immediate: true,
      },
    },
    created() {},
    mounted() {
      this.getDepartmentList()
      this.querySearchCondition()
      this.getList()
    },
    methods: {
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
        this.$nextTick(() => {
          this.hideDiyFilterPop(column);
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
        this.tableData1 = [{
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2802；2804；2807；2808；2811",
            "idStr": "AYYEY",
            "intCls": 28,
            "intClsName": "28类 健身器材",
            "invalidDate": null,
            "labelIds": "J58",
            "labelNames": "游戏器具",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/84c6ee32/8298679e/3b83bb55/82d926e6/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76785478",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "玩具,滑水板,游泳池(娱乐用品),钓鱼钩,体育活动用球,玩具水枪,钓鱼竿,钓鱼线,钓鱼用具,手工逻辑游戏器具",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "龙王爷",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-12-03 11:16:21",
            "updateTime": "2025-03-18 10:28:23",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76785457/0/76785457.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 3,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1601；1606；1607；1609；1611；1614；1616；1617",
            "idStr": "v66Y0",
            "intCls": 16,
            "intClsName": "16类 办公用品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b5348b39/1761f2a3/f525243a/696b561a/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76785457",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "绘画材料,水彩画,图画,纸,绘画笔,绘画仪器,镶框或未镶框的绘画,文具,印刷出版物,包装用纸袋或塑料袋(信封、小袋)",
            "sellPrice": 888800,
            "sellStatus": "预留",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "绘画狮",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-10-16 18:12:37",
            "updateTime": "2024-10-16 18:12:36",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0201；0202；0203；0204；0205；0207",
            "idStr": "90016",
            "intCls": 2,
            "intClsName": "02类 颜料油漆",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/fb8be2f4/c984aba7/68b84d5a/bd8a23e1/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76785444",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "油漆,涂料(油漆),食用色素,天然树脂,防水粉(涂料),防水油漆,染料,防污涂料,打印机和复印机用已填充的墨盒,颜料",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "XIJUFIT 新居康",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-18 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-08-06",
            "announcementImgUrl": null,
            "announcementIssue": "1898",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2802；2803；2804；2805；2806；2807；2808；2809；2811",
            "idStr": "aKKyN",
            "intCls": 28,
            "intClsName": "28类 健身器材",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/8b15a62c/6dca7feb/e3d40475/29b68fd6/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76783549",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "玩具,游泳池(娱乐用品),锻炼身体器械,体育活动用球,体育活动器械,保护垫(运动服部件),桌游器具,棋,射箭用器具,钓鱼用具",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "华舟",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76783522/0/76783522.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 28,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "Mmmq9",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/5c83fb75/3f520394/97262951/e4816ffe/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76783522",
            "remark": "咨询",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 1888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "注册申请中",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "VOGFASTSIN 潮快线",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-10-16 18:12:37",
            "updateTime": "2024-10-16 18:12:36",
            "userId": "54686f4355574a4b4f3657744535594c592b4d7332413d3d"
          },
          {
            "announcementDate": "2024-05-27",
            "announcementImgUrl": null,
            "announcementIssue": "1889",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2001；2004；2005；2006；2012；2013；2014",
            "idStr": "jeeAK",
            "intCls": 20,
            "intClsName": "20类 家具",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/547fde6e/db078461/54e46731/5b3689bc/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76782330",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "竹木工艺品,软木工艺品,办公家具,沙发,画框,家具用非金属附件,抱枕,门用非金属附件,家具,床垫",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "匠迹",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76782318/0/76782318.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 1,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507",
            "idStr": "4RR6r",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "BgR",
            "labelNames": "超市",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e69e9a14/78eace28/86da0198/92ff275d/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76782318",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "为商品和服务的买卖双方提供在线市场,市场营销,为他人投放广告,为他人推销,货物展出,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据",
            "sellPrice": 888800,
            "sellStatus": "预留",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "亿直旺",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-09-27 14:01:53",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2401；2403；2405；2406；2407",
            "idStr": "qjjAN",
            "intCls": 24,
            "intClsName": "24类 布料床单",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/8b547abe/9b53fbb7/b3aa257e/f11ac39c/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76782019",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "门帘,布,桌布(非纸制),枕巾,被子,丝织、交织图画,床单(纺织品),毛毯,床上用毯,纺织品毛巾",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "SLEEP SKY",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76779695/0/76779695.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2101；2102；2103；2106；2107；2108；2114；2115",
            "idStr": "ZPPyx",
            "intCls": 21,
            "intClsName": "21类 厨房洁具",
            "invalidDate": null,
            "labelIds": "doA",
            "labelNames": "宠物器具",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/bd94b12d/57793ba7/f5055257/0bfead05/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76779695",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "日用瓷器(包括盆、碗、盘、壶、餐具、缸、坛、罐),家养宠物用笼子,刷子,宠物排泄用盒,灭蚊灯,除蚊器,电动牙刷,日用玻璃器皿(包括杯、盘、壶、缸),洗衣用晾衣架,日用搪瓷塑料器皿(包括盆、碗、盘、壶、杯)",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "灭盾",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-06-06",
            "announcementImgUrl": null,
            "announcementIssue": "1890",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2101；2102；2103；2104；2105；2106；2107；2108；2111；2112",
            "idStr": "zww4X",
            "intCls": 21,
            "intClsName": "21类 厨房洁具",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/6d8544f0/b8639c57/88d6f18e/e394bb76/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76779681",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "瓷、陶瓷、陶土、赤陶或玻璃制艺术品,陶瓷碗,家务手套,食物保温容器,家庭用陶瓷制品,宠物用刷,电动牙刷,日用玻璃器皿(包括杯、盘、壶、缸),茶具(餐具),存钱罐",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "裕陶",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-07 03:05:10",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-06-27",
            "announcementImgUrl": null,
            "announcementIssue": "1893",
            "appDate": "2024-02-04",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2901；2902；2904；2911；2912；2913",
            "idStr": "5vv0o",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/daf0e80b/e3dc26c3/4ac327ad/11898832/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76779244",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "膨化土豆片,加工过的坚果,坚果和种子制零食棒,豆腐制品,肉,以果蔬为主的零食小吃,食用鱼胶,干食用菌,水果蜜饯",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "幸之良品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-07-03 03:05:08",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76778381/0/76778381.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1801；1802；1804；1805；1806",
            "idStr": "rNNAd",
            "intCls": 18,
            "intClsName": "18类 皮革皮具",
            "invalidDate": null,
            "labelIds": "DXv",
            "labelNames": "伞杖",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/5b4067a1/d61ac243/572275a0/95206edc/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76778381",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "旅行包,伞套,宠物服装,女用阳伞,户外伞,包,半加工或未加工皮革,登山杖,手提包,伞",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "COOLVOG",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2401；2403；2405；2406；2407；2410",
            "idStr": "gYYAL",
            "intCls": 24,
            "intClsName": "24类 布料床单",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/a24b10b5/4c2c0a67/ca00bde9/b0d23c90/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76778378",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "布,桌布(非纸制),被子,丝织、交织图画,床单(纺织品),纺织品窗帘,纺织品制或塑料制旗帜,床上用毯,纺织品毛巾,婴儿用睡袋",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "完媄",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-18 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76777978/0/76777978.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3509",
            "idStr": "YNNyv",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e83a6a5d/3ce79cc9/631ebd0f/2b07ee9f/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76777978",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,通过网站提供商业信息,为商品和服务的买卖双方提供在线市场,市场营销,进出口代理,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),特许经营的商业管理,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "快康德 FASTFITDE",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-20",
            "announcementImgUrl": null,
            "announcementIssue": "1888",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4501；4502；4503；4505；4506",
            "idStr": "J77M0",
            "intCls": 45,
            "intClsName": "45类 社会服务",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/6be39405/b875b864/577ca482/706a845f/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76777960",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "替代性纠纷解决服务,诉讼服务,社交陪伴,计划和安排婚礼服务,消防,私人保镖,临时照看婴孩,家务服务,婚姻介绍,服装出租",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "好家惠",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507",
            "idStr": "EEEeZ",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b469d45f/ae4416e1/648ff33d/ddb35bae/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76777954",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "为商品和服务的买卖双方提供在线市场,市场营销,为他人投放广告,为他人推销,货物展出,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "万邻喜",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76773066/0/76773066.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2802；2803；2804；2805；2806；2807；2808；2809",
            "idStr": "2OOMg",
            "intCls": 28,
            "intClsName": "28类 健身器材",
            "invalidDate": null,
            "labelIds": "KKg",
            "labelNames": "棋牌",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/11dd7d72/4e56c52e/4e445e8b/b685aed9/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76773066",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "游泳池(娱乐用品),锻炼身体器械,体育活动用球,体育活动器械,全自动麻将桌,保护垫(运动服部件),棋,射箭用器具,麻将牌,玩具气球",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "雀享",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-04",
            "applicantId": "9979",
            "applicantName": "何昌福",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 7,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "Bgg85",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/542bf017/90ddfe96/874e12d8/7259c857/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76773062",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "慧领购 WITLEADGO",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-04-29 15:44:48",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-04",
            "applicantId": "9978",
            "applicantName": "白彩越",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 11,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76772659/0/76772659.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "Owwja",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/34985712/34e36e59/471e8fab/e946d450/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76772659",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "万林森 VANTREESEN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-04",
            "applicantId": "9977",
            "applicantName": "班承剑",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76770302/0/76770302.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3509",
            "idStr": "7RR68",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/efccdcd8/555e2757/0ab5d6e3/c59b683a/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76770302",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,通过网站提供商业信息,为商品和服务的买卖双方提供在线市场,市场营销,进出口代理,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),特许经营的商业管理,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "孚商",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3004；3006；3008；3009；3010；3016",
            "idStr": "lrry2",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/68b6716e/d15122f9/c9dbe5c9/74f4b5b9/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76761607",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "咖啡,面包,米,谷类制品,茶,糖果,以谷物为主的零食小吃,调味品,早餐谷类食品,面条",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "觅粮缘",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4401；4402；4404；4405",
            "idStr": "dKKA4",
            "intCls": 44,
            "intClsName": "44类 医疗园艺",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/16c920cd/b62e8d32/3cfb21fb/305b5eb6/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76761349",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "卫生设备出租,治疗服务,休养所,健康顾问服务,整形外科,园艺,化妆师服务,饮食营养指导,医疗保健,美容服务",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "汉逸",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-06-06",
            "announcementImgUrl": null,
            "announcementIssue": "1890",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3101；3102；3103；3104；3105；3106；3108",
            "idStr": "xPPjO",
            "intCls": 31,
            "intClsName": "31类 农林生鲜",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/ec28bc85/5c27104c/091f6804/5213b69c/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76759902",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "动物食品,植物,谷(谷类),新鲜桃,新鲜水果,活动物,树木,新鲜苹果,新鲜蔬菜,新鲜坚果",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "绿果猴",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-07 03:05:10",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-06-27",
            "announcementImgUrl": null,
            "announcementIssue": "1893",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3004；3005；3006；3007；3010",
            "idStr": "PEEqR",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/78ad2301/4fab44a1/938025f7/056f5ecc/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76759633",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "洋甘菊茶,咖啡,饺子,茶,以米为主的零食小吃,燕麦食品,绿茶,糖果,蜂蜜",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "一涧沁心",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-07-03 03:05:08",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76758317/0/76758317.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3003；3005；3006；3007；3008；3010；3016",
            "idStr": "Gxxq5",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "4Vl",
            "labelNames": "茶叶",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/22b6a157/8ccc2d78/ed4940b5/22e948d0/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76758317",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "咖啡,饺子,谷类制品,茶,以米为主的零食小吃,燕麦食品,调味品,蜂蜜,红茶,红糖",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "茗心意",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76758237/0/76758237.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3004；3005；3006；3007；3008；3010；3016",
            "idStr": "Xqqyw",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "4Vl",
            "labelNames": "茶叶",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/daf6b68f/9ef979a0/4800495a/af1be9ba/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76758237",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "咖啡,饺子,大麦茶,谷类制品,茶,以米为主的零食小吃,燕麦食品,糖果,调味品,蜂蜜",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "益森福",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76758186/0/76758186.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0901；0907；0908；0909；0910；0912；0913；0920；0921；0922",
            "idStr": "1DDME",
            "intCls": 9,
            "intClsName": "09类 科学仪器",
            "invalidDate": null,
            "labelIds": "9No",
            "labelNames": "电子产品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/52fa61e5/2c31afcb/7b2eff4b/5c2c76bc/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76758186",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "自拍杆(手持单脚架),测量器械和仪器,电源材料(电线、电缆),智能手机,耳机,插头、插座和其他接触器(电连接),电门铃,可下载的计算机应用软件,移动电源(可充电电池),眼镜",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "鹰顿",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76758181/0/76758181.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0601；0602；0603；0605；0607；0608；0609；0610；0612",
            "idStr": "0PPMZ",
            "intCls": 6,
            "intClsName": "06类 金属材料",
            "invalidDate": null,
            "labelIds": "Pmz",
            "labelNames": "五金器具",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/baa03fb0/f2dc95ef/77468f61/a618000a/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76758181",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "金属门,金属锁(非电),家具用金属附件,未加工或半加工普通金属,金属天花板,弹簧(金属制品),五金器具,金属管,普通金属扣(五金器具),金属绳索",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "鑫事顺",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76755000/0/76755000.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0901；0906；0907；0908；0909；0910；0913；0916；0919；0920",
            "idStr": "3BB60",
            "intCls": 9,
            "intClsName": "09类 科学仪器",
            "invalidDate": null,
            "labelIds": "NBJ",
            "labelNames": "安防设备",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/cb803088/8965aa3f/f6920068/466cda83/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76755000",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "电子防盗装置,交通信号灯(信号装置),监视器(计算机硬件),运载工具用测速仪,安全头盔,内部通信装置,配电箱,灭火器,照相机(摄影),摄像机",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "即盾",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2901；2902；2904；2905；2907；2911；2912",
            "idStr": "LxxNN",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/34d2d9d7/3a3dca0c/9b616082/baaf0718/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76754979",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "低脂牛奶,腌制蔬菜,加工过的坚果,肉,以果蔬为主的零食小吃,食用鱼胶,干食用菌,奶制品,水果蜜饯,酸奶",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "乐蒙鲜",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76754860/0/76754860.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2902；2904；2905；2908；2911；2912；2913",
            "idStr": "8bb6y",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "MOm",
            "labelNames": "豆腐制品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/4817173f/76e3fdbc/af946618/65982ada/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76754860",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "腌制蔬菜,豆油,烹制好的豆子,加工过的坚果,豆腐制品,以果蔬为主的零食小吃,食用鱼胶,腌豆,干食用菌,水果蜜饯",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "豆植然",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76754821/0/76754821.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302；4306",
            "idStr": "y114Z",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "Pyn",
            "labelNames": "咖啡店",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b5e1db4f/b1428b50/dd54bcc8/a742c82f/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76754821",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,烹饪设备出租,住所代理(旅馆、供膳寄宿处),餐厅,饭店,备办宴席,提供野营场地设施,外卖餐馆,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "漫时分",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76754605/0/76754605.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302",
            "idStr": "DMMnj",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "6x",
            "labelNames": "餐饮通用",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/0e95e596/4ad78dcc/c4d0c68b/8c5ca6de/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76754605",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,住所代理(旅馆、供膳寄宿处),自动餐厅,餐厅,饭店,备办宴席,提供野营场地设施,外卖餐馆,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "早拾光",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76752973/0/76752973.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3004；3006；3007；3008；3010；3016",
            "idStr": "ojjo8",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "BL9",
            "labelNames": "方便食品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b24b72d3/158b5763/d1a7ea51/5ba95e6c/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76752973",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "咖啡,谷类制品,茶,以米为主的零食小吃,燕麦食品,方便米饭,调味品,用作茶叶代用品的花或叶,甜食,茶饮料",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "宁逸",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76752864/0/76752864.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0601；0603；0605；0607；0608；0609；0610；0611；0613",
            "idStr": "nKKnB",
            "intCls": 6,
            "intClsName": "06类 金属材料",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/70538450/cc0c8642/77e9aab7/c266fa9a/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76752864",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "金属制窗锁,金属门把手,金属建筑材料,金属包装容器,金属支架,金属锁(非电),金属门铃(非电动),五金器具,保险柜,金属绳索",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "鹰顿",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76751075/0/76751075.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "RaawY",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/c8fe43b8/089e132f/367bf672/6d40476d/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76751075",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "尚顶佳 SUNTOPJIA",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0301；0302；0305；0306；0307",
            "idStr": "eee0y",
            "intCls": 3,
            "intClsName": "03类 日化用品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/3c9944ca/15559c99/d2f06386/b44cb848/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76750632",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "化妆品,香精油,洗面奶,润唇膏,香水,牙膏,皮肤保湿面膜,沐浴乳,洗手液,清洁制剂",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "玑如初",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-18 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76750267/0/76750267.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2902；2903；2904；2911；2912；2913",
            "idStr": "Kzz6d",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "OK0",
            "labelNames": "水产食品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/d8beebb1/bb473121/720f83e5/94a559d3/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76750267",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "水产罐头,鱼制食品,虾(非活),加工过的坚果,豆腐制品,以果蔬为主的零食小吃,食用鱼胶,干食用菌,鱼(非活),鱼肉干",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "海食乐",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76750223/0/76750223.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302；4306",
            "idStr": "V99yg",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "M8",
            "labelNames": "海鲜火锅",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/f4d5f02c/6d8876d2/d3916965/9214698f/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76750223",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,烹饪设备出租,住所代理(旅馆、供膳寄宿处),自动餐厅,餐厅,饭店,备办宴席,提供野营场地设施,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "舌尖鱼录",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76750220/0/76750220.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302",
            "idStr": "NaaqN",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "Xj4",
            "labelNames": "西式快餐",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/6074de41/9fe1b812/98ce805b/ab28944f/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76750220",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,住所代理(旅馆、供膳寄宿处),自动餐厅,餐厅,饭店,备办宴席,提供野营场地设施,可提供网络订餐的餐馆,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "HEYLUCKY",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76749832/0/76749832.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0901；0907；0908；0909；0910；0912；0913；0920；0921；0922",
            "idStr": "mzzN0",
            "intCls": 9,
            "intClsName": "09类 科学仪器",
            "invalidDate": null,
            "labelIds": "9No",
            "labelNames": "电子产品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/0c001f82/4c6a1131/4b28776f/691ece72/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76749832",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "电子防盗装置,电插头,自拍杆(手持单脚架),测量器械和仪器,电源材料(电线、电缆),智能手机,耳机,计算机硬件,移动电源(可充电电池),眼镜",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "幸视",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76749829/0/76749829.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0901；0907；0908；0909；0910；0912；0913；0920；0921；0922",
            "idStr": "6NN6B",
            "intCls": 9,
            "intClsName": "09类 科学仪器",
            "invalidDate": null,
            "labelIds": "9No",
            "labelNames": "电子产品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/296ae6e4/06a7a44c/9e37e689/b3ac6792/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76749829",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "电子防盗装置,自拍杆(手持单脚架),测量器械和仪器,电源材料(电线、电缆),智能手机,耳机,计算机硬件,电插座,移动电源(可充电电池),眼镜",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "音悦狮",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0501；0502；0503；0506",
            "idStr": "bbbyo",
            "intCls": 5,
            "intClsName": "05类 医药",
            "invalidDate": null,
            "labelIds": "0az,LK5,2a2",
            "labelNames": "药品,中药,卫生品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/d043350c/a33f8e0e/bbdf99ba/df6caa6e/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76749553",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "营养补充剂,净化剂,医用营养品,医用酒精,药枕,医用药物,细菌抑制剂,补药,牙科用药,胶丸",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "研康堂",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2025-03-18 10:41:03",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0501；0502；0506",
            "idStr": "www4G",
            "intCls": 5,
            "intClsName": "05类 医药",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/65fdaa9a/3ccae93c/bcec8704/249181c3/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76749550",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "营养补充剂,医用阴道清洗液,婴儿尿布,人用药,产包,减肥药,医用药物,卫生消毒剂,维生素制剂,卫生巾",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "菲女王",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2501；2502；2503；2504；2505；2507；2508；2509；2510；2511；2512",
            "idStr": "AYY0Y",
            "intCls": 25,
            "intClsName": "25类 服装鞋帽",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/19fede36/8708b4cb/624b1917/e9ff6645/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76749540",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "围巾,服装,T恤衫,手套(服装),腰带,婴儿全套衣,鞋,袜,帽,童装",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "SIFANSTAR 小凡星",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76747540/0/76747540.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302；4306",
            "idStr": "v66A0",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "Mye",
            "labelNames": "餐饮住宿",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/66b564a3/5d0e43dc/26f90580/a4ed535b/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76747540",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,烹饪设备出租,住所代理(旅馆、供膳寄宿处),自动餐厅,餐厅,饭店,备办宴席,提供野营场地设施,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "兴掌柜",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76747536/0/76747536.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302；4306",
            "idStr": "900y6",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "Pyn",
            "labelNames": "咖啡店",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/67df31a6/7e70f3a2/0fe716bf/2882ed58/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76747536",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,烹饪设备出租,住所代理(旅馆、供膳寄宿处),餐厅,饭店,备办宴席,提供野营场地设施,可提供网络订餐的餐馆,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "言岸",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9976",
            "applicantName": "葛荟俊",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76747185/0/76747185.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3001；3002；3004；3005；3006；3008；3010；3016",
            "idStr": "aKKAN",
            "intCls": 30,
            "intClsName": "30类 方便食品",
            "invalidDate": null,
            "labelIds": "4Vl",
            "labelNames": "茶叶",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/5dfd6754/26fe90f8/891576ac/dc7d62f5/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76747185",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "咖啡,铁观音茶,谷类制品,茶,以米为主的零食小吃,燕麦食品,糖果,调味品,蜂蜜,红茶",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "佰韵芳",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2901；2902；2903；2904；2905；2911；2912；2913",
            "idStr": "MmmP9",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b31b9c42/34962e44/d6336f8b/661a9e7d/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76747097",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "腌制蔬菜,加工过的坚果,豆腐制品,肉,以果蔬为主的零食小吃,食用鱼胶,干食用菌,蔬菜罐头,水果蜜饯,蔬菜色拉",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "绿当鲜",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0301；0302；0303；0305；0306；0307",
            "idStr": "jeeRK",
            "intCls": 3,
            "intClsName": "03类 日化用品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/d8dd481a/23121f0a/27643dff/1f9397aa/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76746407",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "化妆品,洗洁精,抛光制剂,香精油,牙膏,洗衣剂,洗衣液,干洗剂,肥皂,清洁制剂",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 10,
            "structName": "其他",
            "tmImage": "",
            "tmName": "F-MOON",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76746041/0/76746041.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1101；1104；1105；1106；1107；1109；1110；1111",
            "idStr": "4RRyr",
            "intCls": 11,
            "intClsName": "11类 灯具空调",
            "invalidDate": null,
            "labelIds": "NOR",
            "labelNames": "净化设备",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/68f20e89/4cc4ca4b/c6004afa/c34f385b/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76746041",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "热水袋,卫生器械和设备,水净化器,供水设备,电炊具,照明器械及装置,饮水机,冰箱,空气调节设备,灯",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "水邑",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3201；3202",
            "idStr": "qjjvN",
            "intCls": 32,
            "intClsName": "32类 啤酒饮料",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/cdbf52ad/6314e16f/878f1dcc/002300be/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76743248",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "富含蛋白质的运动饮料,啤酒,乳清饮料,植物饮料,无酒精的开胃酒,无酒精饮料,矿泉水(饮料),冰川水,果汁,水(饮料)",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "百穗川",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2501；2502；2503；2504；2505；2507；2508；2509；2510；2511；2513",
            "idStr": "ZPPVx",
            "intCls": 25,
            "intClsName": "25类 服装鞋帽",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/2ab9565b/f0fe428d/8ec022bd/8214d46c/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76743175",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "围巾,内衣,服装,手套(服装),鞋,袜,婚纱,帽,围裙,礼服",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "瑰人坊",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-02",
            "applicantId": "9975",
            "applicantName": "龚平",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2501；2502；2503；2504；2505；2507；2508；2509；2510；2511；2512",
            "idStr": "zwwaX",
            "intCls": 25,
            "intClsName": "25类 服装鞋帽",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/7af4e6a4/6fb86dec/47134051/4a9629b1/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76743167",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "围巾,服装,T恤衫,手套(服装),腰带,婴儿全套衣,鞋,袜,帽,童装",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "THREEZITU 三织兔",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9974",
            "applicantName": "李昌明",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76742828/0/76742828.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1101；1104；1105；1106；1108；1109；1110；1111",
            "idStr": "5vvyo",
            "intCls": 11,
            "intClsName": "11类 灯具空调",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/aee3be89/dadb2d9f/8d596e07/00867271/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76742828",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "空气净化器,卫生器械和设备,电暖器,电炊具,龙头,照明器械及装置,饮水机,冰箱,头发用电吹风机,灯",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "三豹",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-02",
            "applicantId": "9973",
            "applicantName": "班承师",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76742802/0/76742802.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2901；2902；2904；2905；2908；2911；2912；2913",
            "idStr": "rNNwd",
            "intCls": 29,
            "intClsName": "29类 食品",
            "invalidDate": null,
            "labelIds": "Emb",
            "labelNames": "菌制品",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/f11de1cd/00f9f45c/009c9e3c/7c5af6ea/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76742802",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "腌制蔬菜,干香菇,加工过的坚果,豆腐制品,肉,以果蔬为主的零食小吃,食用鱼胶,干食用菌,食用油,水果蜜饯",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "采菇仙",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "gYY9L",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/c0d1767f/a2ed4f10/44a5ec6a/3f085442/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76740504",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "XIUCARVAN 咻车匠",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3701；3704；3705；3706；3707；3708；3709；3711；3714；3716",
            "idStr": "YNNrv",
            "intCls": 37,
            "intClsName": "37类 建筑修理",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/556eb7f8/ab457f21/eb940b56/649b92c1/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76739935",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "加热设备安装和修理,清洗衣服,维修信息,室内装潢修理,照明设备的安装和修理,电器的安装和修理,钟表修理,运载工具清洁服务,汽车保养和修理,橡胶轮胎修补",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "房达人 ROOMDAMEN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-01",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "J77r0",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/a9b35ef1/f50f79b6/73a8a3c8/9f854b2a/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76736275",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "最U才",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76736268/0/76736268.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3702；3704；3705；3706；3707；3711；3715；3718",
            "idStr": "EEE1Z",
            "intCls": 37,
            "intClsName": "37类 建筑修理",
            "invalidDate": null,
            "labelIds": "00o",
            "labelNames": "建筑装饰",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/ca10eebf/69033438/f417b2aa/0dabc01a/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76736268",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "加热设备安装和修理,防盗报警系统的安装与修理,室内装潢修理,照明设备的安装和修理,电器的安装和修理,钟表修理,珠宝首饰修理,汽车保养和修理,建筑,家具修复",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "美装点",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-06-27",
            "announcementImgUrl": null,
            "announcementIssue": "1893",
            "appDate": "2024-02-01",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4105",
            "idStr": "2OOyg",
            "intCls": 41,
            "intClsName": "41类 教育娱乐",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/b66c5475/dc91e574/5fc5d457/a3fe8596/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76734607",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "健身服务,体育野营服务,健身俱乐部(健身和体能训练)",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "热豹",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-07-03 03:05:08",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-02-01",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4101；4102；4104；4105",
            "idStr": "Bgg75",
            "intCls": 41,
            "intClsName": "41类 教育娱乐",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/03292f2e/f64e1bb9/afc3d2d5/c3e43f39/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76734598",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "娱乐服务,摄影,游戏器具出租,游乐园服务,教育,体育野营服务,文字出版(广告宣传文本除外),在计算机网络上提供在线游戏,组织教育或娱乐竞赛,培训",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "最U才",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:07",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-27",
            "announcementImgUrl": null,
            "announcementIssue": "1889",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1901；1902；1904；1906；1907；1908；1909；1911；1912",
            "idStr": "Owwda",
            "intCls": 19,
            "intClsName": "19类 建筑材料",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/abac5cca/08bc675f/00d66429/b5b81e17/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76732267",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "非金属建筑材料,非金属门,建筑用玻璃,瓷砖,非金属耐火建筑材料,木地板,大理石,水泥,防水卷材,涂层(建筑材料)",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "森活树 SENHOTREE",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:31",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76731806/0/76731806.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3601；3602；3603；3604；3608；3609",
            "idStr": "7RRy8",
            "intCls": 36,
            "intClsName": "36类 金融物管",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/57de7058/ac2dec94/f3e0edce/9ee20a2d/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76731806",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "商品房销售,金融评估(保险、银行、不动产),典当,金融管理,保险经纪,艺术品估价,不动产出租,住所代理(公寓),不动产代理,信托",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "七欣",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76731790/0/76731790.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3701；3704；3705；3706；3707；3708；3709；3711；3714；3718",
            "idStr": "lrrb2",
            "intCls": 37,
            "intClsName": "37类 建筑修理",
            "invalidDate": null,
            "labelIds": "192",
            "labelNames": "汽修保养",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/946c10f3/6211aecd/cb728455/379ed29d/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76731790",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "加热设备安装和修理,维修信息,室内装潢修理,电器的安装和修理,运载工具保养服务,钟表修理,珠宝首饰修理,运载工具清洁服务,汽车保养和修理,橡胶轮胎修补",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "咻车匠 XIUCARVAN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-01",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76729933/0/76729933.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3201；3202",
            "idStr": "dKK84",
            "intCls": 32,
            "intClsName": "32类 啤酒饮料",
            "invalidDate": null,
            "labelIds": "oye",
            "labelNames": "功能饮料",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/4de420bf/747c1e53/c6927004/670f8486/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76729933",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "富含蛋白质的运动饮料,啤酒,植物饮料,米制饮料(非奶替代品),无酒精的开胃酒,无酒精饮料,矿泉水(饮料),果汁,茶味非酒精饮料,水(饮料)",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "植然好",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76729666/0/76729666.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3901；3905；3906；3910；3911",
            "idStr": "xPPVO",
            "intCls": 39,
            "intClsName": "39类 运输贮藏",
            "invalidDate": null,
            "labelIds": "d7m",
            "labelNames": "旅行社",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/acaa2689/b6c9591e/c71d4ac3/666e3d48/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76729666",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "快递服务(信件或商品),为旅行提供行车路线指引,旅行预订,货物贮存,旅行陪伴,物流运输,商品包装,鲜花递送,包裹投递,汽车出租",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "嘿游",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-01",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76728737/0/76728737.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302",
            "idStr": "PEElR",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "72",
            "labelNames": "湘菜",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e37883c6/3a537134/92afd39f/d01e6b94/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76728737",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "茶馆,咖啡馆,住所代理(旅馆、供膳寄宿处),自动餐厅,假日野营住宿服务,餐厅,饭店,备办宴席,提供野营场地设施,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "火色生湘",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-02-01",
            "applicantId": "9972",
            "applicantName": "甘金荣",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76727185/0/76727185.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 6,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3901；3905；3906；3910；3911",
            "idStr": "GxxJ5",
            "intCls": 39,
            "intClsName": "39类 运输贮藏",
            "invalidDate": null,
            "labelIds": "xLY",
            "labelNames": "物流运输",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/1879e3dd/0e62b8d1/84ec075b/99dc7c7d/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76727185",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "快递服务(信件或商品),旅行预订,货物贮存,旅行陪伴,物流运输,商品包装,鲜花递送,汽车出租,旅行座位预订,安排旅行",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "飞闪",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-02-01",
            "applicantId": "9971",
            "applicantName": "高廷会",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 17,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76724708/0/76724708.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 8,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4301；4302；4306",
            "idStr": "Xqqgw",
            "intCls": 43,
            "intClsName": "43类 餐饮住宿",
            "invalidDate": null,
            "labelIds": "7wN",
            "labelNames": "奶茶果汁",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/df392fb9/90743fd5/710abe3c/68a67b43/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76724708",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "果汁吧,茶馆,咖啡馆,烹饪设备出租,住所代理(旅馆、供膳寄宿处),餐厅,饭店,提供野营场地设施,外卖餐馆,酒吧服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "甜蜜港",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76721493/0/76721493.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3301",
            "idStr": "J77rz",
            "intCls": 33,
            "intClsName": "33类 酒",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/ddff43a2/cafcfae2/dd6f093e/f9dde78f/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76721493",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "清酒(日本米酒),烈酒,鸡尾酒,开胃酒,白酒,酒精饮料(啤酒除外),果酒(含酒精),黄酒,葡萄酒,威士忌",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "尊菲尼",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0301；0302；0306",
            "idStr": "EEE19",
            "intCls": 3,
            "intClsName": "03类 日化用品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/a3598d3e/eb2e45a7/5bcb52f7/5dd9a660/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76717646",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "化妆品,美容面膜,口红,洗面奶,香水,沐浴乳,香皂,沐浴露,洗衣液,清洁制剂",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "勿语优品 NOYUUPIN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-01-31",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76717576/0/76717576.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4101；4102；4104；4105",
            "idStr": "2OOyw",
            "intCls": 41,
            "intClsName": "41类 教育娱乐",
            "invalidDate": null,
            "labelIds": "JYr",
            "labelNames": "教育培训",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/48cb9fc1/70511f7c/699ed110/66df0355/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76717576",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "娱乐服务,摄影,游戏器具出租,游乐园服务,教育,体育野营服务,文字出版(广告宣传文本除外),在计算机网络上提供在线游戏,语言培训,组织教育或娱乐竞赛",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "言创",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76714507/0/76714507.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4101；4102；4104；4105",
            "idStr": "Bgg78",
            "intCls": 41,
            "intClsName": "41类 教育娱乐",
            "invalidDate": null,
            "labelIds": "JYr",
            "labelNames": "教育培训",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/68e7382e/4f0aa1dd/70b501fe/9deee715/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76714507",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "娱乐服务,摄影,游戏器具出租,游乐园服务,教育,体育野营服务,文字出版(广告宣传文本除外),在计算机网络上提供在线游戏,组织教育或娱乐竞赛,培训",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "慧有思 HUIYOTHINK",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3301",
            "idStr": "Owwdd",
            "intCls": 33,
            "intClsName": "33类 酒",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/97956be1/ecdd3564/2c002a4d/6f7bbc6f/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76714146",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "清酒(日本米酒),烈酒,鸡尾酒,开胃酒,白酒,酒精饮料(啤酒除外),果酒(含酒精),黄酒,葡萄酒,威士忌",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "西域玖仙",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-07-20 03:05:37",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-20",
            "announcementImgUrl": null,
            "announcementIssue": "1888",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2101；2102；2103；2104；2105；2106；2107；2108；2111",
            "idStr": "7RRyn",
            "intCls": 21,
            "intClsName": "21类 厨房洁具",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e33d2eb9/c6224811/a95c4ef6/9df6e48f/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76712767",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "厨房用具,日用瓷器(包括盆、碗、盘、壶、餐具、缸、坛、罐),水晶工艺品,刷子,食物保温容器,电动牙刷,日用玻璃器皿(包括杯、盘、壶、缸),洗衣用晾衣架,茶具(餐具),日用搪瓷塑料器皿(包括盆、碗、盘、壶、杯)",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "NOYUUPIN 勿语优品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-07-06",
            "announcementImgUrl": null,
            "announcementIssue": "1894",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1101；1104；1105；1106；1108；1109；1110",
            "idStr": "lrrbB",
            "intCls": 11,
            "intClsName": "11类 灯具空调",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/9ce175a5/cb6df3cf/e86e6265/8aed961f/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76712752",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "卫生器械和设备,电炊具,龙头,照明器械及装置,饮水机,冰箱,头发用电吹风机,空气调节设备,灯",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "NOYUUPIN 勿语优品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-07-11 03:06:04",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2001；2004；2005；2006；2012；2013；2014",
            "idStr": "dKK81",
            "intCls": 20,
            "intClsName": "20类 家具",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/2b420e26/966ae24b/dcf0091b/6bf67616/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76711172",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "竹木工艺品,软木工艺品,垫枕,办公家具,沙发,画框,家具门,门用非金属附件,家具,茶几",
            "sellPrice": 2000000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "勿语优品  NOYUUPIN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76711080/0/76711080.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3301",
            "idStr": "xPPV6",
            "intCls": 33,
            "intClsName": "33类 酒",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/8fc90ef3/b9a95d3f/b4501e8e/1a5618a1/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76711080",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "清酒(日本米酒),烈酒,鸡尾酒,开胃酒,白酒,酒精饮料(啤酒除外),果酒(含酒精),黄酒,葡萄酒,威士忌",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "酩盏",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76709505/0/76709505.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2501；2502；2503；2504；2505；2507；2508；2509；2510；2511；2512；2513",
            "idStr": "PEElY",
            "intCls": 25,
            "intClsName": "25类 服装鞋帽",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/2fc3dd63/05df8832/0cfb3b22/f8bd958d/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76709505",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "围巾,内衣,服装,手套(服装),腰带,鞋,袜,婚纱,帽,童装",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "NOYUUPIN 勿语优品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76708150/0/76708150.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3201；3202",
            "idStr": "GxxJB",
            "intCls": 32,
            "intClsName": "32类 啤酒饮料",
            "invalidDate": null,
            "labelIds": "oye",
            "labelNames": "功能饮料",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/5b0e4b33/57f38b9f/e4f9a4cb/8364c12c/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76708150",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "富含蛋白质的运动饮料,啤酒,植物饮料,米制饮料(非奶替代品),无酒精的开胃酒,无酒精饮料,矿泉水(饮料),果汁,茶味非酒精饮料,水(饮料)",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "艾养乐",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76706465/0/76706465.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3301",
            "idStr": "Xqqg5",
            "intCls": 33,
            "intClsName": "33类 酒",
            "invalidDate": null,
            "labelIds": "0L7",
            "labelNames": "白酒",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/47c09f6b/e5b847fc/8294757f/71cba84a/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76706465",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "清酒(日本米酒),烈酒,鸡尾酒,开胃酒,白酒,酒精饮料(啤酒除外),果酒(含酒精),黄酒,葡萄酒,威士忌",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "华汀",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-01-31",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4101；4102；4104；4105",
            "idStr": "1DDyN",
            "intCls": 41,
            "intClsName": "41类 教育娱乐",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/a0c98384/742fedfe/9f4164ca/e7a0b190/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76706159",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "娱乐服务,摄影,游戏器具出租,游乐园服务,教育,体育野营服务,文字出版(广告宣传文本除外),在计算机网络上提供在线游戏,组织教育或娱乐竞赛,培训",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "ALLUCK",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-01-31",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76704803/0/76704803.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "0PPya",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/72192219/8df76346/bb098e85/5d84bb8a/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76704803",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "猎佳网",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3301",
            "idStr": "3BB3v",
            "intCls": 33,
            "intClsName": "33类 酒",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/232a5110/663bc54c/398da10f/61418540/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76703459",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "清酒(日本米酒),烈酒,鸡尾酒,开胃酒,白酒,酒精饮料(啤酒除外),果酒(含酒精),黄酒,葡萄酒,威士忌",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "君酩志",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-01-31",
            "applicantId": "9970",
            "applicantName": "符老康",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 15,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 5,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3201；3202",
            "idStr": "LxxGM",
            "intCls": 32,
            "intClsName": "32类 啤酒饮料",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/f266f896/88caf1dd/121bd7e9/5e223c69/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76702103",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "富含蛋白质的运动饮料,格瓦斯(无酒精饮料),啤酒,植物饮料,无酒精的开胃酒,无酒精饮料,果汁,汽水,茶味非酒精饮料,水(饮料)",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "ICESQIN 冰钦",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-20",
            "announcementImgUrl": null,
            "announcementIssue": "1884",
            "appDate": "2024-01-31",
            "applicantId": "9969",
            "applicantName": "顾爱民",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 8,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76700252/0/76700252.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 7,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "8bbyM",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "aVO",
            "labelNames": "广告销售",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/61f932ca/04f52db4/6e9d03c0/61f7a64a/logo.jpg",
            "regDate": "2024-07-21",
            "regImgUrl": null,
            "regIssue": "1896",
            "regNo": "76700252",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "民趣 MENGSJOY",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76699280/0/76699280.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2401；2403；2405；2406；2407",
            "idStr": "y11AK",
            "intCls": 24,
            "intClsName": "24类 布料床单",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/93161827/ed823054/a4e21a86/344d53e0/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76699280",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "门帘,布,桌布(非纸制),枕巾,被子,丝织、交织图画,床单(纺织品),毛毯,床上用毯,纺织品毛巾",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "NOYUUPIN 勿语优品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-04-27",
            "announcementImgUrl": null,
            "announcementIssue": "1885",
            "appDate": "2024-01-31",
            "applicantId": "9968",
            "applicantName": "金仙",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 12,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76699265/0/76699265.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 3,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1601；1603；1605；1606；1607；1609；1611；1614",
            "idStr": "DMMBM",
            "intCls": 16,
            "intClsName": "16类 办公用品",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/977049ec/8e878444/0e5af3d4/57ecd0c4/logo.jpg",
            "regDate": "2024-07-28",
            "regImgUrl": null,
            "regIssue": "1897",
            "regNo": "76699265",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "钢笔,保鲜膜,办公文具,图画,纸,纸巾,学校用品(文具),印刷出版物,包装用纸袋或塑料袋(信封、小袋),笔记本",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "NOYUUPIN 勿语优品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2801；2802；2803；2804；2805；2806；2807；2808；2809；2811",
            "idStr": "ojjLK",
            "intCls": 28,
            "intClsName": "28类 健身器材",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/5ad587f8/72efde82/a060093a/182afe2c/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76697044",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "游泳池(娱乐用品),锻炼身体器械,体育活动用球,体育活动器械,保护垫(运动服部件),游戏机,棋,射箭用器具,钓鱼用具,玩具气球",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "吾婴良品 WOBABYPLUS",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-20",
            "announcementImgUrl": null,
            "announcementIssue": "1888",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2001；2002；2003；2004；2006；2012；2013；2014",
            "idStr": "nKKZl",
            "intCls": 20,
            "intClsName": "20类 家具",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e7ef8541/aa8c2c27/fb703c95/2f503177/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76697032",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "婴儿床,工作台,婴儿用高椅,木、蜡、石膏或塑料制艺术品,家具用非金属附件,门用非金属附件,家具,非金属箱,镜子(玻璃镜),软垫",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "吾婴良品 WOBABYPLUS",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4401；4402；4403；4404；4405",
            "idStr": "Raad5",
            "intCls": 44,
            "intClsName": "44类 医疗园艺",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/c4e7d534/5ed1ca7a/f97cf987/4e867754/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76685053",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "卫生设备出租,治疗服务,宠物清洁,休养所,健康顾问服务,整形外科,园艺,化妆师服务,饮食营养指导,美容服务",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "孕专佳",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-18 03:05:05",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "4401；4402；4404；4405",
            "idStr": "eee27",
            "intCls": 44,
            "intClsName": "44类 医疗园艺",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/32f4e54e/393f9b8c/55354c68/bcaefedb/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76681958",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "修指甲,卫生设备出租,治疗服务,理发,整形外科,园艺,化妆师服务,文身,职业健康咨询,美容服务",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "EGIRLYAN",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-06",
            "announcementImgUrl": null,
            "announcementIssue": "1886",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "KzzwG",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/7ef7247e/53fa8f90/f50eb0dd/7de86e51/logo.jpg",
            "regDate": "2024-08-07",
            "regImgUrl": null,
            "regIssue": "1898",
            "regNo": "76681952",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "EGIRLYAN 伊人妍",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-20",
            "announcementImgUrl": null,
            "announcementIssue": "1888",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1001；1002；1003；1004；1005；1006；1008",
            "idStr": "V99B2",
            "intCls": 10,
            "intClsName": "10类 医疗器械",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/8aec12dd/3424bfa1/1d9ad072/b9d8c33b/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76679598",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "理疗设备,婴儿用安抚奶嘴,分娩褥垫,医疗器械和仪器,避孕套,电动牙科设备,奶瓶,吸奶器,奶瓶用奶嘴,孕妇托腹带",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "WOBABYPLUS 吾婴良品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": null,
            "announcementImgUrl": null,
            "announcementIssue": "",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "3501；3502；3503；3504；3506；3507；3509",
            "idStr": "NaaXe",
            "intCls": 35,
            "intClsName": "35类 广告销售",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/f76ed9c6/b6acc3ed/7f24d885/aa5f77e5/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76679594",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "广告,为商品和服务的买卖双方提供在线市场,市场营销,为他人推销,人员招收,为他人采购(为其他企业购买商品或服务),会计,特许经营的商业管理,在计算机数据库中更新和维护数据,药品零售或批发服务",
            "sellPrice": 1500000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "驳回待复审",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 1,
            "structName": "中文",
            "tmImage": "",
            "tmName": "孕专佳",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-05-13",
            "announcementImgUrl": null,
            "announcementIssue": "1887",
            "appDate": "2024-01-30",
            "applicantId": "9967",
            "applicantName": "伍娟",
            "attrId": "EN",
            "attrName": "优选",
            "brandApplicantNum": 14,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 2,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "2401；2403；2405；2406；2407；2410",
            "idStr": "mzzZa",
            "intCls": 24,
            "intClsName": "24类 布料床单",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/eb36f56f/ebe1e2ae/b97017f3/3b318f83/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76678606",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "布,桌布(非纸制),被子,丝织、交织图画,床单(纺织品),纺织品窗帘,纺织品制或塑料制旗帜,床上用毯,纺织品毛巾,婴儿用睡袋",
            "sellPrice": 1200000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "WOBABYPLUS 吾婴良品",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-06-05 03:05:30",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-13",
            "announcementImgUrl": null,
            "announcementIssue": "1883",
            "appDate": "2024-01-22",
            "applicantId": "9966",
            "applicantName": "方富立",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76541970/0/76541970.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "0901；0907；0908；0909；0910；0913；0920；0921；0922",
            "idStr": "6NNnD",
            "intCls": 9,
            "intClsName": "09类 科学仪器",
            "invalidDate": null,
            "labelIds": "6Vj",
            "labelNames": "汽车电子",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/15bd40d0/9b2d444f/c7ed359a/9288e368/logo.jpg",
            "regDate": "2024-07-14",
            "regImgUrl": null,
            "regIssue": "1895",
            "regNo": "76541970",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "电子防盗装置,数字投影仪,电池,测量器械和仪器,电容器,耳机,内部通信装置,汽车导航装置,计算机硬件,眼镜",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 3,
            "structName": "中英文",
            "tmImage": "",
            "tmName": "优先行 YORSINGO",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          },
          {
            "announcementDate": "2024-08-06",
            "announcementImgUrl": null,
            "announcementIssue": "1898",
            "appDate": "2024-01-22",
            "applicantId": "9966",
            "applicantName": "方富立",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": null,
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1101；1104；1105；1106；1108；1109；1110；1111",
            "idStr": "bbb7g",
            "intCls": 11,
            "intClsName": "11类 灯具空调",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/36883d89/c1a1c60e/08571ddf/d2048c2f/logo.jpg",
            "regDate": null,
            "regImgUrl": null,
            "regIssue": "",
            "regNo": "76541944",
            "remark": "",
            "saleStatus": 0,
            "saleStatusName": "下架",
            "scope": "头发用吹风机,热水袋,卫生器械和设备,电炊具,龙头,照明器械及装置,饮水机,冰箱,空气调节设备,灯",
            "sellPrice": 880000,
            "sellStatus": "待售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "初审公告",
            "storeId": "Pj",
            "storeName": "天哲",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "IFGO",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": null,
            "updateTime": "2024-08-07 03:05:06",
            "userId": "527a7561466a344348722b7276565a416537426941413d3d"
          },
          {
            "announcementDate": "2024-04-13",
            "announcementImgUrl": null,
            "announcementIssue": "1883",
            "appDate": "2024-01-22",
            "applicantId": "9966",
            "applicantName": "方富立",
            "attrId": "Pj",
            "attrName": "超值",
            "brandApplicantNum": 16,
            "brandDefinition": "0",
            "brandDrawImage": "https://other.quandashi.com/zhongyuan/logo_effect/76541702/0/76541702.jpg",
            "brandEffectImage": null,
            "brandIncreaseNum": 0,
            "brandRegNum": 4,
            "brandTransferNum": 0,
            "consultNum": 0,
            "country": "中国",
            "createTime": "2024-03-29 16:26:47",
            "downDate": "2024-04-29 15:44:38",
            "downReason": "",
            "downRemark": "",
            "drawImageOriginal": null,
            "effectImageOriginal": null,
            "encryptionKey": null,
            "flowList": null,
            "goodCode": "1101；1104；1105；1106；1108；1109；1110；1111",
            "idStr": "wwwZ2",
            "intCls": 11,
            "intClsName": "11类 灯具空调",
            "invalidDate": null,
            "labelIds": "",
            "labelNames": "",
            "logoOriginalUrl": "https://tm-logo.quandashi.com/logo/e7053fa6/ca0bc95a/6ebc9f21/e2e7848b/logo.jpg",
            "regDate": "2024-07-14",
            "regImgUrl": null,
            "regIssue": "1895",
            "regNo": "76541702",
            "remark": "",
            "saleStatus": 1,
            "saleStatusName": "上架",
            "scope": "头发用吹风机,热水袋,卫生器械和设备,电炊具,龙头,照明器械及装置,饮水机,冰箱,空气调节设备,灯",
            "sellPrice": 888800,
            "sellStatus": "在售",
            "sellerNum": 0,
            "sellerRegNo": "",
            "source": "ZC",
            "statusName": "已注册",
            "storeId": "rK",
            "storeName": "环标",
            "struct": 2,
            "structName": "英文",
            "tmImage": "",
            "tmName": "OHDO",
            "tradeChannel": "",
            "tradeDate": null,
            "tradePerson": "",
            "tradePrice": 0,
            "tradeStatus": "",
            "transferNum": 0,
            "transferRegNo": "",
            "upDate": "2024-08-06 14:17:39",
            "updateTime": "2024-08-06 14:17:41",
            "userId": "4351567473664a39455a3358766359744955447478673d3d"
          }
        ]
        that.tableData1.forEach(item => {
          item.brandDrawImageThumbnail = item.brandDrawImage ? item.brandDrawImage +
            '?x-oss-process=image/resize,w_100' : item.brandDrawImage;
          item.brandEffectImageThumbnail = item.brandEffectImage ? item.brandEffectImage +
            '?x-oss-process=image/resize,w_100' : item.brandEffectImage;
        })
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
      handleSortChange(column) {
        if (column.order === 'descending') {
          this.fieldSort = column.prop; //  当前排序的字段
          this.sort = 1; // 降序
        } else {
          this.fieldSort = column.prop
          this.sort = 0; // 升序
        }
        this.homePagination.pageNo = 1;
        this.getList()
      },
      setCurSelectNull() {
        this.colData1.forEach(col => {
          this.$set(col, 'curSelect', null);
        })
      },
      showDiyFilterPop(column) {
        // this.colData1.forEach(item=>{
        //   this.$set(item, 'showDiyFilter', false)
        // })
        // this.$set(column, 'showDiyFilter', true)

        var that = this;
        // 遍历colData1数组
        that.colData1.forEach(item => {
          // 如果column.prop等于item.prop，则将item的showDiyFilter属性设置为true
          if (column.prop == item.prop) {
            that.$set(item, 'showDiyFilter', true)
          } else {
            // 否则，将item的showDiyFilter属性设置为false
            that.$set(item, 'showDiyFilter', false)
            // that.$refs['diyPopover' + item.prop] && that.$refs['diyPopover' + item.prop].length > 0 && that.$refs['diyPopover' + item.prop][0].doClose();
            // 如果diyPopover存在且长度大于0，则调用doClose方法关闭
            that.$refs['diyPopover' + item.prop] && that.$refs['diyPopover' + item.prop].length > 0 && that.$refs[
              'diyPopover' + item.prop].forEach(ppp => {
              ppp.doClose();
            });
          }
        })
        // 如果column.prop等于labelNames，则调用getBaseLabelListFn方法
        if (column.prop == 'labelNames') {
          that.getBaseLabelListFn();
        }
        // 在nextTick中，将column的showDiyFilter属性设置为true
        that.$nextTick(() => {
          that.$set(column, 'showDiyFilter', true)
        })
      },
      changeTypes(payload) {
        this.chosenGroupIds = []
        this.checkedSmallType = payload
        if (this.checkedConditionArr.length > 0) {
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != '45types');
        }
        let intCls = [],
          terms = [];
        this.checkedSmallType.forEach(item => {
          if (item.length > 3) {
            this.chosenGroupIds.push(item.substring(0, 2))
            let obj = {
              dictLabel: item.substring(0, 2) + ' ' + item,
              dictValue: item,
              active: true
            }
            this.setSearchCondition('45types', obj, true, 0, 1);
            terms.push(item);
          } else {
            let onj2 = {
              dictLabel: this.cgList.filter(cg => cg.dictValue == Number(item))[0].dictLabel,
              dictValue: Number(item),
              active: true
            };
            this.chosenGroupIds.push(onj2.dictValue)
            this.setSearchCondition('45types', onj2, true, 0, 1);
            intCls.push(Number(item));
          }
        })
        this.checkedConditionObj.intCls = intCls;
        this.checkedConditionObj.terms = terms;
        this.$nextTick(() => {
          this.getBaseLabelListFn();
          this.homePagination.pageNo = 1;
          this.getList();
          this.getWarehouseFieldCountFn();
        })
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
      hideDiyFilterPop(column) {
        this.$set(column, 'showDiyFilter', false)
        // this.$refs['diyPopover' + column.prop][0].doClose();
        this.$refs['diyPopover' + column.prop] && this.$refs['diyPopover' + column.prop].forEach(item => {
          item.doClose();
        })
      },
      querySearchCondition() {
        this.regYearOpts = [];
        this.applicantTypeOpts = [];
        this.brandStructOpts = [];
        let promiseArr = [
          sysDict({
            dictType: "BRAND_REG_YEAR_TYPE"
          }), // 注册年限
          sysDict({
            dictType: "APPLICANT_PERSON_TYPE"
          }), // 主体类型
          sysDict({
            dictType: "BRAND_STRUCT"
          }), // 商标结构
          sysDict({
            dictType: "BRAND_CHINESE_NUMBER_TYPE"
          }), // 中文字数
          sysDict({
            dictType: "BRAND_ENGLISH_NUMBER_TYPE"
          }), // 英文字数
          sysDict({
            dictType: "BRAND_SELL_PRICE_TYPE"
          }), // 销售价格
          sysDict({
            dictType: "BRAND_CLASS"
          }), // 45大类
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
            this.regYearOpts.unshift({
              dictValue: null,
              dictLabel: '全部'
            });
            this.applicantTypeOpts.unshift({
              dictValue: null,
              dictLabel: '全部'
            });
            // this.brandStructOpts.unshift({ dictValue: null, dictLabel: '商标形式' });
          }
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },
      clearSelection() {
        this.multipleSelection1 = [];
        this.idStrList = [];
        this.intClsList = [];
        this.$refs.tableDataRef1.clearSelection();
      },
      handlePaginationChange(params) {
        this.homePagination = params;
        this.getList();
      },
      setTableHeight(type) {
        console.log("🚀 ~ setTableHeight ~ type:", type)
        let tableDom = this.$refs.tableContent;
        if (tableDom) {
          if (type == 'default') {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 530px)';
            } else {
              tableDom.style.height = 'calc(100vh - 300px)';
            }
          } else if (type == 'init') {
            tableDom.style.height = 'calc(100vh - 360px)';
          } else {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 360px)';
            } else {
              tableDom.style.height = 'calc(100vh - 370px)';
            }
          }
        }
      },
      toggleActive(item, type) {
        this.$set(item, 'active', !item.active);
        if (type == 'bc') {
          this.bcNumMin = '';
          this.bcNumMax = '';
        }
        if (type == 'be') {
          this.beNumMin = '';
          this.beNumMax = '';
        }
      },
      confirmDiyFilterPop(column) {
        if (column.prop == 'regNo') {
          let len = this.diyRegNoIpt.split('\n').length;
          if (len > 1000) {
            this.$message.warning('最多可输入1000个申请号');
            return;
          }
        }
        this.setHeaderIpt(column);
        this.hideDiyFilterPop(column);
      },
      setHeaderIpt(column) {
        if (column.prop == 'regNo') {
          this.checkedConditionObj.regNos = this.diyRegNoIpt.split('\n').join(',') || null;
          if (this.diyRegNoIpt) {
            let vagueArr = this.diyRegNoIpt.split('\n') || [];
            let obj = {
              dictLabel: vagueArr.length > 2 ? "申请号:" + vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr
                .length + '件' : "申请号:" + this.diyRegNoIpt,
              dictValue: this.diyRegNoIpt
            }
            this.setSearchCondition('regNo', obj);
          } else {
            this.handleCloseCon('regNo');
          }
        } else if (column.prop == 'brandDefinition') {
          // this.checkedConditionObj.brandDefinition = this.diyBrandDefinitionIpt || null;
          // if(this.diyBrandDefinitionIpt){
          //   let obj = {dictLabel: `品牌释义: ${this.diyBrandDefinitionIpt}`, dictValue: this.diyBrandDefinitionIpt}
          //   this.setSearchCondition('brandDefinition', obj);
          // } else {
          //   this.handleCloseCon('brandDefinition');
          // }

          if (this.diyBrandDefinitionIpt || this.diyNoBrandDefinitionIpt) {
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
            let str = ''
            if (this.bdIptType == 3) {
              str = '品牌释义包含: ' + this.diyBrandDefinitionIpt + ' 且 不包含: ' + this.diyNoBrandDefinitionIpt;
            } else if (this.bdIptType == 1) {
              str = '品牌释义' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' +
                this.diyBrandDefinitionIpt;
            } else if (this.bdIptType == 2) {
              str = '品牌释义' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' +
                this.diyNoBrandDefinitionIpt;
            }
            let obj = {
              dictLabel: str,
              dictValue: this.bdIptType + ';' + this.vague
            };
            this.setSearchCondition('brandDefinition', obj);
          } else {
            this.checkedConditionObj.brandDefinition = null;
            this.checkedConditionObj.noHasBrandDefinition = null;

            this.handleCloseCon('brandDefinition');
          }
        } else if (column.prop == 'scope') {
          this.checkedConditionObj.scope = this.diyScopeIpt || null;
          if (this.diyScopeIpt) {
            let obj = {
              dictLabel: `适用范围: ${this.diyScopeIpt}`,
              dictValue: this.diyScopeIpt
            }
            this.setSearchCondition('scope', obj);
          } else {
            this.handleCloseCon('scope');
          }
        } else if (column.prop == 'remark') {
          this.checkedConditionObj.remark = this.diyRemarkIpt || null;
          if (this.diyRemarkIpt) {
            let obj = {
              dictLabel: `备注: ${this.diyRemarkIpt}`,
              dictValue: this.diyRemarkIpt
            }
            this.setSearchCondition('remark', obj);
          } else {
            this.handleCloseCon('remark');
          }
        }
      },
      addDesign() {
        this.proposalDesignDialogShow = true
      },
      updateDesignInfo(row) {
        this.proposalDesignDialogObj = row
        this.proposalDesignDialogShow = true
      },
      goBrandInfo(row) {
        if(this.$refs.allocationDialog){
          this.$refs.allocationDialog.initData()
        }
        this.allocationDialogShow = true
        this.allocationDialogArr = [row.idStr]
      },
      batchAllocation() {
        if (this.idStrList.length == 0) {
          this.$message.warning('请选择要分配的数据')
          return
        }
        if(this.$refs.allocationDialog){
          this.$refs.allocationDialog.initData()
        }
        this.allocationDialogShow = true
        this.allocationDialogArr = this.idStrList
      },
    }
  };
</script>


<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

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

  #designTable {
    height: calc(100vh - 380px);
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

  ::v-deep .noNice {
    color: #999;
    position: relative;
    top: -2px;
  }

  ::v-deep .hasNice {
    color: #FF7200;
    background: rgba(255, 114, 0, 0.1);
  }

  .bottom-section {
    box-sizing: border-box;
    padding: 13px;
    background-color: #f5f5f5;

    .right-btn {
      text-align: right;
      display: flex;
      justify-content: flex-end;
      align-items: center;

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

  .confirmDialog {
    ::v-deep .el-dialog__header {
      padding: 0;
      height: 0;
    }

    ::v-deep .el-dialog__body {
      padding: 40px 20px 20px !important;
    }
  }
</style>