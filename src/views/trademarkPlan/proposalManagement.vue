<template>
  <div v-loading="homeLoading" class="planningDirection">
    <el-menu :default-active="activeTab" class="el-menu-demo" mode="horizontal" @select="changeTab">
      <el-menu-item :index="tab.value" v-for="(tab, index) in proposalTabs" :key="index">{{ tab.name }}</el-menu-item>
    </el-menu>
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
            <el-popover ref="datePopover" placement="bottom-start" width="200" content="" :visible.sync="datePopoverVisible"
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
              <span class="label">品牌释义</span>
              <el-select v-model="checkedConditionObj.meaningTypeFlag" @change="changeCondition('meaningTypeFlag')" placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in meaningTypeOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <div class="prependSelect">
              <span class="label">说明</span>
              <el-select v-model="checkedConditionObj.describeFlag" @change="changeCondition('describeFlag')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in describeOpts" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </div>

            <el-popover
              ref="designerPopover"
              placement="bottom"
              width="200"
              content=""
              :visible.sync="designerPopoverVisible"
              @show="showDesignerPopoverVisible"
              @hide="hideDesignerPopoverVisible"
              v-if="activeTab!=5 && activeTab!=10"
              >
              <div class="popoverWrapper">
                <el-input v-model="designerIpt" placeholder="请输入关键词检索" size="mini" class="designerIpt" @input="handleSearch"></el-input>
                <div class="designerListWra">
                  <div v-for="item in filteredDesignerList" :key="item.dictValue" class="designerItem" :class="{ 'desSelected': isSelected(item) }" @click="toggleSelect(item)">
                    <span>{{ item.dictLabel }}</span>
                    <i class="el-icon-check checkedIcon" v-if="isSelected(item)"></i>
                  </div>
                </div>

                <div class="footer">
                  <span class="resetBtn" @click="resetDesigner()">重置</span>
                  <span class="confirmBtn" @click="confirmDesigner()">确认</span>
                </div>
              </div>
              <span slot="reference" class="popoverText" @click="designerPopoverVisible = true ">策划师 <img :src="designerPopoverVisible ? require('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png') : require('@/assets/images/trademarkWarehouse/icon-sanjiao.png')" style="width: 10px;" alt="" /></span>
            </el-popover>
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

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_permission') && (activeTab == 20)" size="small"
            class="plainBtn" @click="showSetDataDia()">设置数据权限</el-button>
          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_premium') && (activeTab == 15 || activeTab == 20)" size="small"
            class="plainBtn" @click="showSetJPDia()">设置精品提案</el-button>
          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_export')" size="small"
            class="plainBtn" @click="showBatchExportDia()">批量导出</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_primary') && (activeTab == 5)" size="small"
            class="plainBtn" @click="showBatchAuditDia()">批量初选</el-button>
          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_final') && (activeTab == 10)" size="small"
            class="plainBtn" @click="showBatchAuditDia()">批量终选</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_submit') && (activeTab == 1)" size="small"
            class="plainBtn" @click="showBatchSubmitDia()">批量提交选名</el-button>
          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_complete') && (activeTab == 15)" size="small"
            class="plainBtn" @click="showBatchSubmitDia()">批量完成</el-button>

          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_add') && (activeTab != 90)" size="small"
            class="plainBtn" @click="showBatchUpload()">批量新增提案</el-button>
          <el-button v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_add') && (activeTab != 90)" size="small"
            class="mainBtn" @click="showEdit()">新增提案</el-button>
          <el-button v-if="(activeTab == 90)" size="small"
            class="mainBtn" @click="showCopyDia()">批量复制提案</el-button>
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
                  v-else-if="column.prop == 'proposalNo' || column.prop == 'brandMeaning' || column.prop == 'planningDirectionName' || column.prop == 'description' || column.prop == 'brandNameEn' || column.prop == 'cancelReason'">
                  <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                    :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyFilterIptPopoverWrapper">
                      <div class="diyFilterIptCon">
                        <el-input v-if="column.prop == 'proposalNo'" type="textarea" v-model="diyProposalNoIpt" class="diyFilterIpt diyRegNoIptSty" placeholder="输入编号，多个用逗号或回车分隔，单次支持50个编号同时检索..." size="small" :autosize="{ minRows: 4, maxRows: 4}"></el-input>

                        <div v-if="column.prop == 'brandMeaning'" class="">
                          <div class="bdIptTypeWra">
                            <div v-for="(mul) in bdIptTypeOpts" :key="mul.dictValue" class="bdIptTypeItem"
                              :class="{ 'bdTypeAct': (mul.dictValue == bdIptType)}" @click="changeBdIptType(mul.dictValue,'bdIpt')">{{mul.dictLabel}}</div>
                          </div>
                          <el-input v-if="bdIptType != '2'" v-model="diyBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入包含关键词..." size="small"></el-input>
                          <el-input v-if="bdIptType != '1'" v-model="diyNoBrandDefinitionIpt" class="diyFilterIpt" placeholder="请输入不含关键词..." size="small"></el-input>
                        </div>

                        <div v-if="column.prop == 'brandNameEn'" class="">
                          <div class="bdIptTypeWra">
                            <div v-for="(mul) in bnEnTypeOpts" :key="mul.dictValue" class="bdIptTypeItem"
                              :class="{ 'bdTypeAct': (mul.dictValue == bnEnType)}" @click="changeBdIptType(mul.dictValue,'bnEn')">{{mul.dictLabel}}</div>
                          </div>
                          <el-input v-if="bnEnType != '2'" v-model="diyBrandNameEnIpt" class="diyFilterIpt" placeholder="请输入包含关键词..." size="small"></el-input>
                          <el-input v-if="bnEnType != '1'" v-model="diyNoBrandNameEnIpt" class="diyFilterIpt" placeholder="请输入不含关键词..." size="small"></el-input>
                        </div>

                        <el-input v-if="column.prop == 'planningDirectionName'" v-model="diyProposalDirectionIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>

                        <el-input v-if="column.prop == 'description'" v-model="diyDescribeIpt" class="diyFilterIpt"
                          placeholder="请输入筛选内容" size="small"></el-input>

                        <el-input v-if="column.prop == 'cancelReason'" v-model="diyCancelReasonIpt" class="diyFilterIpt"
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
                <div v-else-if="column.prop == 'structName'" :title="column.label">
                  <el-popover
                    :ref="'diyPopover' + column.prop"
                    placement="bottom"
                    width="200"
                    key="structName"
                    :visible.sync="column.showDiyFilter"
                    @show="() => showDiyFilterPop(column)"
                    @hide="() => hideDiyFilterPop(column)">
                    <div class="diyMulPopoverWrapper">
                      <div v-if="brandStructOpts.length > 0" class="diyMulCon">
                        <div v-for="(mul,idx) in brandStructOpts" :key="mul.dictValue" class="mulDictLabel"
                        :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul,idx)">{{mul.dictLabel}}</div>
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
                <div v-else-if="column.prop == 'departmentName'">
                  <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                    <el-option
                      v-for="item in departList"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    >
                    </el-option>
                  </el-select>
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
                <div v-else-if="column.prop == 'boutiqueStatusName'">
                  <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                    <el-option
                      v-for="item in boutiqueStatusOpts"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    >
                    </el-option>
                  </el-select>
                </div>
                <div v-else-if="column.prop == 'auditReasonDesc'">
                  <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                    <el-option
                      v-for="item in auditReasonOpts"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    >
                    </el-option>
                  </el-select>
                </div>
                <div v-else-if="column.prop == 'planningStatusName'">
                  <el-select v-model="column.curSelect" size="small" class="headerSelWra" @change="changeHeaderSel($event,column)">
                    <el-option
                      v-for="item in planningStatusNameOpts"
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

          <el-table-column label="操作" width="130" align="center" fixed="right">
            <template slot-scope="scope">
              <span class="normalPlainBtn" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_update') && (activeTab != 90 && scope.row.planningStatus != 90 || activeTab == 999 && scope.row.planningStatus != 90)" @click="showEdit(scope.row.idStr)">编辑</span>
              <span class="defaultPlainBtn" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_submit') && (activeTab == 1 || scope.row.planningStatus == 1)" @click="showBatchSubmitDia(scope.row)">提交</span>
              <span class="defaultPlainBtn" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_primary') && (activeTab == 5 || scope.row.planningStatus == 5)" @click="showBatchAuditDia(scope.row)">初选</span>
              <span class="defaultPlainBtn" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_final') && (activeTab == 10 || scope.row.planningStatus == 10)" @click="showBatchAuditDia(scope.row)">终选</span>
              <span class="defaultPlainBtn" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_proposal_complete') && (activeTab == 15 || scope.row.planningStatus == 15)" @click="showBatchSubmitDia(scope.row)">完成</span>
              <span class="defaultPlainBtn" v-if="activeTab == 15 || scope.row.planningStatus == 15" @click="showBatchCancelDia(scope.row)">取消</span>
              <span class="defaultPlainBtn" v-if="activeTab == 1 || scope.row.planningStatus == 1" @click="showDeleteDia(scope.row)">删除</span>
              <span class="defaultPlainBtn" v-if="activeTab == 90 || scope.row.planningStatus == 90" @click="showCopyDia(scope.row)">复制提案</span>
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

    <el-dialog :visible.sync="deleteDiaVisible" top="30vh" width="380px" center :show-close="false" :append-to-body="true" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除确认</div>
          <div class="text">提案删除后不可恢复，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="closeDialog()">取 消</div>
        <div class="btn" @click="deleteProposalById()">确 认</div>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="copyDiaVisible" top="30vh" width="380px" center :show-close="false" :append-to-body="true" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">提案复制提醒</div>
          <div class="text">亲~复制已取消提案，将复制该提案全部内容，并自动创建一个新的提案编号放入待完善环节，确认复制？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="closeDialog()">取 消</div>
        <div class="btn" @click="copyProposalById()">确 认</div>
      </div>
    </el-dialog>

    <batchSetJPDia :show-visible="showSetJPDiaVisible" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batchSetJPDia>
    <batchSubmitDia :show-visible="showBatchSubmitDiaVisible" :active-tab="curStatus" :id-str-list="batchSubmitIdList" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batchSubmitDia>
    <batchAuditDia :show-visible="showBatchAuditDiaVisible" :active-tab="curStatus" :id-str-list="batchAuditIdList" :checked-info-list="batchInfoList" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batchAuditDia>
    <batchCancelDia :show-visible="showBatchCancelDiaVisible" :active-tab="curStatus" :id-str-list="batchCancelIdList" :checked-info-list="batchCancelInfoList" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></batchCancelDia>
    <proposalEditDia :show-visible="showProposalEditVisible" :edit-proposal-id="editProposalId" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></proposalEditDia>
    <batch-upload-dia :show-visible="showBatchUploadDiaVisible" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList" @openImportHistoryListDia="openImportHistoryListDia"></batch-upload-dia>
    <import-history-list-dia :dia-visible="importHistoryListVisible" @closeImpHisDialog="closeImpHisDialog"></import-history-list-dia>
    <setDataPermissionDia :show-visible="showSetDataDiaVisible" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></setDataPermissionDia>

  </div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';
import NiceTypeDialog from "./components/niceTypeDialog.vue";
import batchSetJPDia from './components/proposalManagement/batchSetJPDia.vue';
import batchSubmitDia from "./components/proposalManagement/batchSubmitDia.vue";
import batchAuditDia from "./components/proposalManagement/batchAuditDia.vue";
import proposalEditDia from "./components/proposalManagement/proposalEditDia.vue";
import batchCancelDia from "./components/proposalManagement/batchCancelDia.vue";
import batchUploadDia from "./components/proposalManagement/batchUploadDia.vue";
import importHistoryListDia from "./components/proposalManagement/importHistoryListDia.vue";
import setDataPermissionDia from "./components/proposalManagement/setDataPermissionDia.vue";

import { mapState } from 'vuex';
import { sysDict } from '@/apis/common/common';
import { getWarehousePageList, getBaseLabelList, getBaseAttrList } from '@/apis/trademarkWarehouse/trademarkWarehouse';
import { getProposalPage, getBelongPortList, exportProposal, getDataPermissionUserList, getDeptByDataPermission,batchCancel, copyProposal, deleteProposal  } from "@/apis/trademarkPlan/trademarkPlan";
let CHECKED_CON_MAP = new Map();
export default {
  name: '',
  components: {
    GPagination,
    NiceTypeDialog,
    batchSetJPDia,
    batchSubmitDia,
    batchAuditDia,
    proposalEditDia,
    batchCancelDia,
    batchUploadDia,
    importHistoryListDia,
    setDataPermissionDia,
  },
  data() {
    return {
      proposalTabs: [{ name: '草稿箱', value: '1' }, { name: '全部', value: '999' }, { name: '待初选', value: '5' }, { name: '待终选', value: '10' }, { name: '待完善', value: '15' }, { name: '已完成', value: '20' }, { name: '回收站', value: '0' }, { name: '已取消', value: '90' }],
      activeTab: null,

      iptType: '1',
      iptTypeOptions: [{ dictValue: '1', dictLabel: '商标名包含' }, { dictValue: '2', dictLabel: '商标名不含' }, { dictValue: '3', dictLabel: '商标名包含且不含' }],
      vague: '',
      vagueA: '',
      vagueB: '',

      chosenGroupIds: [],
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
        hasBrandName: '',
        noHasBrandName: '',

        createTimeStart: null,
        createTimeEnd: null,
        proposalTimeStart: null,
        proposalTimeEnd: null,
        primarySelectionTimeStart: null,
        primarySelectionTimeEnd: null,
        finalSelectionTimeStart: null,
        finalSelectionTimeEnd: null,
        completionTimeStart: null,
        completionTimeEnd: null,

        meaningTypeFlag: null,
        describeFlag: null,
        createUser: '',

        proposalNo: '',
        struct: [],

        relateAttrId: [],

        hasBrandMeaning: null,
        noHasBrandMeaning: null,

        hasBrandNameEn: null,
        noHasBrandNameEn: null,

        labelList: null,

        departmentId: null,

        belongPort: null,

        boutiqueStatus: null,
        auditReason: null,

        intClsList: [],
        proposalDirection: null,

        description: null,
        cancelReason: null,

        planningStatus1: null,
      },

      fieldSort: null,
      sort: null,

      meaningTypeOpts: [
        { dictLabel: '全部', dictValue: null },
        { dictLabel: '有释义', dictValue: 1 },
        { dictLabel: '无释义', dictValue: 0 }
      ],
      describeOpts: [
        { dictLabel: '全部', dictValue: null },
        { dictLabel: '有说明', dictValue: 1 },
        { dictLabel: '无说明', dictValue: 0 }
      ],
      designerList: [],
      filteredDesignerList: [],
      designerIpt: '',
      selectedDesigners: [],


      datePopoverVisible: false,
      pickerOptions: this.pickerOptions,
      dateType: '1',
      dateTypeOpts: [],
      dateRange: null,

      designerPopoverVisible: false,

      cgList: [],
      checkedSmallType: [],

      diyProposalNoIpt: '',

      bdIptType: '1',
      bdIptTypeOpts: [{ dictValue: '1', dictLabel: '包含' }, { dictValue: '2', dictLabel: '不含' }, { dictValue: '3', dictLabel: '包含且不含' }],
      diyBrandDefinitionIpt: '',
      diyNoBrandDefinitionIpt: '',

      brandStructOpts: [],
      attrNameOpts: [],

      labelNameOpts: [],
      dcLabelNameOpts: [],
      selLnArr: [],
      selTmpList: [],
      getBaseLabelListFnThrot: false,

      selBelongPortArr: [],
      selBelongPortTmpList: [],

      departList: [],
      belongPortList: [],
      belongPortListOld:[],
      boutiqueStatusOpts: [
        { dictLabel: '精品提案', dictValue: null },
        { dictLabel: '是', dictValue: 1 },
        { dictLabel: '否', dictValue: 0 }
      ],
      auditReasonOpts: [
        { dictLabel: '未通过原因', dictValue: null },
        { dictLabel: '字词搭配过于繁琐/复杂 ', dictValue: '1' },
        { dictLabel: '读音不够顺口', dictValue: '2' },
        { dictLabel: '含义冗杂/不明确/难以理解', dictValue: '3' },
        { dictLabel: '跟品类/行业贴合度不高', dictValue: '4' },
        { dictLabel: '过于拼凑/臆造', dictValue: '5' },
        { dictLabel: '缺乏创意/亮点', dictValue: '6' },
        { dictLabel: '含有高风险字词', dictValue: '7' },
        { dictLabel: '整体显著性不强', dictValue: '8' },
        { dictLabel: '类型/字眼同质化',dictValue: '9' },
        { dictLabel: '其它', dictValue: '99' }
      ],
      planningStatusNameOpts: [
        { dictLabel: '当前状态', dictValue: null },
        { dictLabel: '草稿箱', dictValue: '1' },
        { dictLabel: '待初选', dictValue: '5' },
        { dictLabel: '待终选', dictValue: '10' },
        { dictLabel: '待完善', dictValue: '15' },
        { dictLabel: '已完成', dictValue: '20' },
        { dictLabel: '回收站', dictValue: '0' },
        { dictLabel: '已取消', dictValue: '90' },
      ],


      diyProposalDirectionIpt: '',
      diyBrandNameEnIpt: '',
      diyNoBrandNameEnIpt: '',
      bnEnType: '1',
      bnEnTypeOpts: [{ dictValue: '1', dictLabel: '包含' }, { dictValue: '2', dictLabel: '不含' }, { dictValue: '3', dictLabel: '包含且不含' }],

      diyDescribeIpt: '',
      diyCancelReasonIpt: '',

      commonColumns: [
        { label: '提案编号', prop: 'proposalNo', width: "120", isFixed: true, sortable: false, align: 'left', show: true, showDiyFilter: false },
        { label: '商标名称中文', prop: 'brandName', width: "120", isFixed: true, sortable: false, align: 'left', show: false },
        { label: '商标形式', prop: 'structName', width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '商标名英文/拼音', prop: 'brandNameEn', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '品牌释义', prop: 'brandMeaning', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '商标类别', prop: 'intClsName', width: "100", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '所属标签', prop: 'labelNames', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '提案部门', prop: 'departmentName', curSelect: null, width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '策划师', prop: 'createUserName', width: "120", isFixed: false, sortable: false, align: 'left', show: false },
        { label: '提案方向', prop: 'planningDirectionName', width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        { label: '所属端口', prop: 'belongPort', curSelect: null, width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },

        // {label: '商标属性',prop: 'attrName', width: "105",isFixed:false,sortable: false, align:'left',show: false, showDiyFilter: false},
      ],
      specialColumns: {
        1: [
          { label: '创建时间', prop: 'createTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        999: [
          { label: '当前状态', prop: 'planningStatusName', curSelect: null, width: "120", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
          { label: '创建时间', prop: 'createTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        5: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        10: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        15: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '精品提案', prop: 'boutiqueStatusName', curSelect: null, width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        20: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '精品提案', prop: 'boutiqueStatusName', curSelect: null, width: "105", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        0: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '未通过原因', prop: 'auditReasonDesc', curSelect: null, width: "155", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
        90: [
          { label: '提案时间', prop: 'proposalTime', width: "100", isFixed: false, sortable: 'custom', align: 'left', show: false },
          { label: '取消原因', prop: 'cancelReason', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
          { label: '说明', prop: 'description', width: "180", isFixed: false, sortable: false, align: 'left', show: false, showDiyFilter: false },
        ],
      },
      colData1: [],
      tableData1: [],
      multipleSelection1: [],
      colSelect1: [],
      colOptions1: [],
      disabledColArr: ['产品/服务', '商标类别'], // 禁用选择的列

      idStrList: [],
      checkedInfoList: [],

      screenWidth: '',
      screenHeight: '',
      labelNameOptsSave: [],

      showSetDataDiaVisible: false,
      showSetJPDiaVisible: false,

      curStatus: null,
      showBatchSubmitDiaVisible: false,
      batchSubmitIdList: [],

      showBatchAuditDiaVisible: false,
      batchAuditIdList: [],
      batchInfoList: [],

      batchCancelInfoList: [],
      batchCancelIdList: [],
      showBatchCancelDiaVisible: false,

      showProposalEditVisible: false,
      editProposalId: '',

      deleteProposalId: '',
      deleteDiaVisible: false,
      copyDiaVisible: false,
      batchCopyIdList: [],

      showBatchUploadDiaVisible: false,
      importHistoryListVisible: false,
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
  },
  created() {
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

    this.querySearchCondition();
    this.changeTab('1')
    this.getDeptList();
    this.getBaseLabelListFn();
    this.getPlannerList();

    this.getBaseAttrListFn();
    this.$nextTick(() => {
      this.setTableHeight('default');
    })
  },

  methods: {
    changeTab(tab) {
      if (this.activeTab == tab) return;
      this.activeTab = tab;
      this.checkedConditionObj.planningStatus1 = null;
      this.initDateTypeOpts();
      this.handleTableHead1();
      this.deletedAllSearchCondition(1);
      this.clearSelection();
      setTimeout(() => {
        this.getBelongPortList();
        this.homePagination.pageNo = 1;
        this.getList();
      }, 200);
    },
    async getDeptList() {
      this.departList = []
      let res = await getDeptByDataPermission({menuCode: 'brand_plan'});
      if(res.code == '00000'){
        let data = res.data || [];
        data.forEach(item => {
          this.departList.push({
            dictLabel: item.name,
            dictValue: item.idStr
          })
        })
      }
      this.departList.unshift({ dictValue: null, dictLabel: '提案部门' })
    },
    async getBelongPortList() {
      this.belongPortList = []
      let res = await getBelongPortList({planningStatus: this.activeTab})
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
    async getPlannerList() {
      this.designerList = [];
      this.filteredDesignerList = [...this.designerList];
      let res = await getDataPermissionUserList({menuCode: 'brand_plan'});
      let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
      arr.forEach(item => {
        this.designerList.push({dictLabel: item.name, dictValue: item.userIdStr})
      })
      this.filteredDesignerList = [...this.designerList];
    },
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
      this.colData1 = [
        ...this.commonColumns,
        ...this.specialColumns[this.activeTab]
      ];
      console.log(this.colData1, this.activeTab);
      _this.colSelect1 = [];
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
      if(this.activeTab == 5 || this.activeTab == 10) {
        this.colData1.map(item=>item.label == '策划师' && (item.show = false))
        newArr = newArr.filter(item=>item != '策划师')
      }
      this.colOptions1 = newArr;
      this.$nextTick(() => {
        this.$refs.tableDataRef1.doLayout();
      });
    },
    initDateTypeOpts() {
      this.dateType = '1';
      this.dateTypeOpts = [];
      if (this.activeTab == 1 || this.activeTab == 999) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '创建时间' }];
      } else if (this.activeTab == 5 || this.activeTab == 90) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '提案时间' }];
      } else if (this.activeTab == 10) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '提案时间' }, { dictValue: '2', dictLabel: '初选时间' }];
      } else if (this.activeTab == 15) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '提案时间' }, { dictValue: '2', dictLabel: '初选时间' }, { dictValue: '3', dictLabel: '终选时间' }];
      } else if (this.activeTab == 20) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '提案时间' }, { dictValue: '2', dictLabel: '初选时间' }, { dictValue: '3', dictLabel: '终选时间' }, { dictValue: '4', dictLabel: '完成时间' }, { dictValue: '5', dictLabel: '创建时间' }];
      } else if (this.activeTab == 0) {
        this.dateTypeOpts = [{ dictValue: '1', dictLabel: '提案时间' }];
      }
    },
    setTableHeight(type) {
      let tableDom = this.$refs.tableContent;
      if (tableDom) {
        if (type == 'default') {
          if (this.screenWidth >= 1575) {
            tableDom.style.height = 'calc(100vh - 340px)'; // 原298,减少一行 36px
          } else {
            tableDom.style.height = 'calc(100vh - 346px)';
          }
        } else if (type == 'init') {
          tableDom.style.height = 'calc(100vh - 250px)'; // 原210
        } else {
          if (this.screenWidth >= 1575) {
            tableDom.style.height = 'calc(100vh - 408px)'; // 原368
          } else {
            tableDom.style.height = 'calc(100vh - 410px)'; // 原370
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
      this.checkedInfoList = [];
      this.multipleSelection1.forEach(item => {
        this.idStrList.push(item.idStr);
        this.checkedInfoList.push(item.brandName);
      })
    },
    clearSelection() {
      this.multipleSelection1 = [];
      this.idStrList = [];
      this.checkedInfoList = [];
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
        planningStatus: this.activeTab,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize,
        userIdStr: that.warehouseLoginInfoOffice.userId
      }
      getProposalPage(params).then(res => {
        that.homeLoading = false;
        if (res.code == '00000') {
          that.tableData1 = res.data.records || [];
          that.homePagination.total = res.data.total;
          this.tableData1.forEach(item=>{
            item.structName = that.brandStructOpts.filter(item1 => item1.dictValue == item.struct)[0].dictLabel || '',
            // item.intClsName = item.intClsList.join('/') + ' 类',
            item.boutiqueStatusName = item.boutiqueStatus == 1 ? '是' : '否',
            item.auditReasonDesc = item.auditReason && item.auditReason == 99 ? item.auditReasonDescribe : that.auditReasonOpts.filter(item1 => item1.dictValue == item.auditReason)[0]?.dictLabel || ''
            let intClsNameArr = [];
            item.intClsList.forEach(int => {
              intClsNameArr.push(String(int).padStart(2, '0'))
            })
            item.intClsName = intClsNameArr.join('/') + ' 类';
          })
        }
      })
    },
    getIntClsName(intCls){
      if (!this.cgList?.length) return '';

      // 处理单个值
      if (typeof intCls === 'number' || typeof intCls === 'string') {
        const item = this.cgList.find(item => item.dictValue == intCls);
        return item?.dictLabel || '';
      }

      // 处理数组
      if (Array.isArray(intCls)) {
        const labels = [...new Set(intCls)]
          .map(val => this.cgList.find(item => item.dictValue == val)?.dictLabel)
          .filter(Boolean);
        return labels.join('、');
      }

      return '';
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
              that.attrNameOpts.push({
                dictLabel: item.name,
                dictValue: item.idStr
              })
            })
          }
        })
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
        this.checkedConditionObj.labelList = null;
      }
    },
    querySearchCondition() {
      this.brandStructOpts = [];
      let promiseArr = [
        sysDict({ dictType: "BRAND_CLASS" }), // 45大类
        sysDict({ dictType: "BRAND_STRUCT" }), // 商标结构
      ];
      Promise.all(promiseArr).then((res) => {
        if (res.length == 2) {
          this.cgList = res[0].data;
          this.brandStructOpts = res[1].data;
          // this.brandStructOpts.forEach(item => { item.active = false; })
        }
      }, (err) => {
        console.log('筛选条件查询失败');
      });
    },
    handleSelIpt() {
      if (this.vague || this.vagueA || this.vagueB) {
        this.vague = this.vague.replace(/，/g, ',');
        this.vagueA = this.vagueA.replace(/，/g, ',');
        this.vagueB = this.vagueB.replace(/，/g, ',');
        if (this.iptType == 1) {
          this.checkedConditionObj.hasBrandName = this.vague;
          this.checkedConditionObj.noHasBrandName = null;
        } else if (this.iptType == 2) {
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = this.vague;
        } else if (this.iptType == 3) {
          this.checkedConditionObj.hasBrandName = this.vagueA;
          this.checkedConditionObj.noHasBrandName = this.vagueB;
        } else if (this.iptType == 4) {
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
        }
        let str = ''
        if (this.iptType == 3) {
          str = '商标名称包含: ' + this.vagueA + ' 且 不包含: ' + this.vagueB;
        } else {
          let vagueArr = this.vague.split(',');
          let vagueStr = vagueArr.length > 2 ? vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr.length + '件' : vagueArr.join(',');
          str = this.iptTypeOptions.filter(ele => ele.dictValue == this.iptType)[0].dictLabel + ': ' + vagueStr;
        }
        let obj = { dictLabel: str, dictValue: this.iptType + ';' + this.vague };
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
        } else if (lType == 'structName' || lType == 'attrName') {
          this.$nextTick(() => {
            this.homePagination.pageNo = 1;
            this.getList()
          })
        }
      } else if (lType == 'structName' || lType == 'attrName' || lType == 'belongPort') {
        this.$nextTick(() => {
          this.homePagination.pageNo = 1;
          this.getList()
        })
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

      if (type == 'meaningTypeFlag') {
        this.checkedConditionObj.meaningTypeFlag = null;
        this.meaningTypeOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
      }
      if (type == 'describeFlag') {
        this.checkedConditionObj.describeFlag = null
        this.describeOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
      }

      if (type == 'dateRange') {
        this.dateType = '1';
        this.dateRange = null;

        this.checkedConditionObj.createTimeStart = null;
        this.checkedConditionObj.createTimeEnd = null;
        this.checkedConditionObj.proposalTimeStart = null;
        this.checkedConditionObj.proposalTimeEnd = null;
        this.checkedConditionObj.primarySelectionTimeStart = null;
        this.checkedConditionObj.primarySelectionTimeEnd = null;
        this.checkedConditionObj.finalSelectionTimeStart = null;
        this.checkedConditionObj.finalSelectionTimeEnd = null;
        this.checkedConditionObj.completionTimeStart = null;
        this.checkedConditionObj.completionTimeEnd = null;

      }
      if (type == 'proposalNo') {
        this.diyProposalNoIpt = null;
        this.checkedConditionObj.proposalNo = null;
      }

      if (type == 'brandMeaning') {
        this.diyBrandDefinitionIpt = null;
        this.diyNoBrandDefinitionIpt = null;
        this.checkedConditionObj.hasBrandMeaning = null;
        this.checkedConditionObj.noHasBrandMeaning = null;
      }

      if (type == 'brandNameEn') {
        this.diyBrandNameEnIpt = null;
        this.diyNoBrandNameEnIpt = null;
        this.checkedConditionObj.hasBrandNameEn = null;
        this.checkedConditionObj.noHasBrandNameEn = null;
      }

      if (type == 'structName') {
        this.checkedConditionObj.struct = [];
        this.brandStructOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
      }

      if(type=='attrName'){
          this.checkedConditionObj.relateAttrId = [];
          this.attrNameOpts.forEach(item=>{
            this.$set(item,'active',false);
          })
        }

      if (type == 'labelNames') {
        this.selLnArr = this.selLnArr.filter(item => item != curItem.dictValue);
        this.checkedConditionObj.labelList = this.selLnArr;
      }

      if (type == 'departmentName') {
        this.checkedConditionObj.departmentId = null;
        this.colData1.forEach(col => {
          if (col.prop == type) {
            this.$set(col, 'curSelect', null);
          }
        })
      }
      if (type == 'belongPort') {
        this.selBelongPortArr = null;
        this.checkedConditionObj.belongPort = this.selBelongPortArr;
        this.belongPortList.forEach(item => {
          this.$set(item, 'active', false);
        })
      }
      if (type == 'boutiqueStatusName') {
        this.checkedConditionObj.boutiqueStatus = null;
        this.colData1.forEach(col => {
          if (col.prop == type) {
            this.$set(col, 'curSelect', null);
          }
        })
      }
      if (type == 'auditReasonDesc') {
        this.checkedConditionObj.auditReason = null;
        this.colData1.forEach(col => {
          if (col.prop == type) {
            this.$set(col, 'curSelect', null);
          }
        })
      }
      if (type == 'planningStatusName') {
        this.checkedConditionObj.planningStatus1 = null;
        this.colData1.forEach(col => {
          if (col.prop == type) {
            this.$set(col, 'curSelect', null);
          }
        })
      }

      if (type == 'planningDirectionName') {
        this.diyProposalDirectionIpt = null;
        this.checkedConditionObj.proposalDirection = null;
      }

      if (type == 'description') {
        this.diyDescribeIpt = null;
        this.checkedConditionObj.description = null;
      }
      if (type == 'cancelReason') {
        this.diyCancelReasonIpt = null;
        this.checkedConditionObj.cancelReason = null;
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
        this.getBaseLabelListFn();
      }


      if (type == 'createUser') {
        this.checkedConditionObj.createUser = '';
        this.selectedDesigners = [];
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

      this.vague = "";
      this.vagueA = "";
      this.vagueB = "";
      this.iptType = '1';
      this.checkedConditionObj.hasBrandName = null;
      this.checkedConditionObj.noHasBrandName = null;

      this.dateType = '1';
      this.dateRange = null;
      this.checkedConditionObj.createTimeStart = null;
      this.checkedConditionObj.createTimeEnd = null;
      this.checkedConditionObj.proposalTimeStart = null;
      this.checkedConditionObj.proposalTimeEnd = null;
      this.checkedConditionObj.primarySelectionTimeStart = null;
      this.checkedConditionObj.primarySelectionTimeEnd = null;
      this.checkedConditionObj.finalSelectionTimeStart = null;
      this.checkedConditionObj.finalSelectionTimeEnd = null;
      this.checkedConditionObj.completionTimeStart = null;
      this.checkedConditionObj.completionTimeEnd = null;

      this.checkedConditionObj.meaningTypeFlag = null;
      this.meaningTypeOpts.forEach(item => {
        this.$set(item, 'active', false);
      })
      this.checkedConditionObj.describeFlag = null
      this.describeOpts.forEach(item => {
        this.$set(item, 'active', false);
      })

      this.checkedConditionObj.createUser = '';
      this.selectedDesigners = [];

      this.diyProposalNoIpt = null;
      this.checkedConditionObj.proposalNo = null;
      this.checkedConditionObj.struct = [];
      this.brandStructOpts && this.brandStructOpts.forEach(item => {
        this.$set(item, 'active', false);
      })

      this.checkedConditionObj.relateAttrId = [];
      this.attrNameOpts && this.attrNameOpts.forEach(item=>{
        this.$set(item,'active',false);
      })

      this.bdIptType = '1';
      this.diyBrandDefinitionIpt = null;
      this.diyNoBrandDefinitionIpt = null;
      this.checkedConditionObj.hasBrandMeaning = null;
      this.checkedConditionObj.noHasBrandMeaning = null;

      this.selLnArr = [];
      this.selBelongPortArr =[];

      this.checkedConditionObj.labelList = null;
      this.labelNameOpts.forEach(item => {
        this.$set(item, 'active', false);
      })

      this.checkedConditionObj.departmentId = null;
      this.colData1.forEach(col => {
        this.$set(col, 'curSelect', null);
      })
      this.checkedConditionObj.belongPort = null;
      this.belongPortList.forEach(item => {
        this.$set(item, 'active', false);
      })
      this.checkedConditionObj.boutiqueStatus = null;
      this.checkedConditionObj.auditReason = null;
      this.checkedConditionObj.planningStatus1 = null;
      this.colData1.forEach(col => {
        this.$set(col, 'curSelect', null);
      })


      this.diyProposalDirectionIpt = null;
      this.checkedConditionObj.proposalDirection = null;

      this.diyDescribeIpt = null;
      this.checkedConditionObj.description = null;

      this.diyCancelReasonIpt = null;
      this.checkedConditionObj.cancelReason = null;

      this.bnEnType = '1';
      this.diyBrandNameEnIpt = null;
      this.diyNoBrandNameEnIpt = null;
      this.checkedConditionObj.hasBrandNameEn = null;
      this.checkedConditionObj.noHasBrandNameEn = null;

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
        this.getBaseLabelListFn();
        this.homePagination.pageNo = 1;
        this.getList();
      })
    },
    changeCondition(type) {
      if (type == 'describeFlag') {
        let str = this.describeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.describeFlag)[0].dictLabel;
        if (this.checkedConditionObj.describeFlag !== null) {
          let obj = { dictLabel: str, dictValue: this.checkedConditionObj.describeFlag };
          this.setSearchCondition(type, obj);
        } else {
          this.handleCloseCon('describeFlag');
        }
      } else if (type == 'meaningTypeFlag') {
        let str = this.meaningTypeOpts.filter(ele => ele.dictValue == this.checkedConditionObj.meaningTypeFlag)[0].dictLabel;
        if (this.checkedConditionObj.meaningTypeFlag !== null) {
          let obj = { dictLabel: str, dictValue: this.checkedConditionObj.meaningTypeFlag };
          this.setSearchCondition(type, obj);
        } else {
          this.handleCloseCon('meaningTypeFlag');
        }
      }
    },

    showDesignerPopoverVisible() {
      this.designerPopoverVisible = true;
    },
    hideDesignerPopoverVisible() {
      this.designerPopoverVisible = false;
    },
    // 模糊搜索
    handleSearch() {
      if (!this.designerIpt) {
        this.filteredDesignerList = [...this.designerList];
        return;
      }

      const designerIpt = this.designerIpt.toLowerCase();
      this.filteredDesignerList = this.designerList.filter(item => {
        return item.dictLabel.toLowerCase().includes(designerIpt);
      });
    },

    // 切换选择状态
    toggleSelect(item) {
      const index = this.selectedDesigners.findIndex(selected => selected.dictValue === item.dictValue);

      if (index > -1) {
        this.selectedDesigners.splice(index, 1);
      } else {
        this.selectedDesigners.push(item);
      }

    },
    // 判断是否已选中
    isSelected(item) {
      return this.selectedDesigners.some(selected => selected.dictValue === item.dictValue);
    },
    resetDesigner() {
      this.selectedDesigners = [];
    },
    confirmDesigner() {
      this.checkedConditionObj.createUser = this.selectedDesigners.length > 0 ? this.selectedDesigners.map(item => item.dictValue).join(',') : null;
      let designerName = this.selectedDesigners.map(item => item.dictLabel).join('、');
      if (this.checkedConditionObj.createUser !== null) {
        let obj = { dictLabel: `策划师: ${designerName}`, dictValue: this.checkedConditionObj.createUser };
        this.setSearchCondition('createUser', obj);
      } else {
        this.handleCloseCon('createUser');
      }
      this.datePopoverVisible = false;
      this.$refs['datePopover'].doClose();

      this.designerPopoverVisible = false;
      this.$refs['designerPopover'].doClose();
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
      this.checkedConditionObj.createTimeStart = null;
      this.checkedConditionObj.createTimeEnd = null;
      this.checkedConditionObj.proposalTimeStart = null;
      this.checkedConditionObj.proposalTimeEnd = null;
      this.checkedConditionObj.primarySelectionTimeStart = null;
      this.checkedConditionObj.primarySelectionTimeEnd = null;
      this.checkedConditionObj.finalSelectionTimeStart = null;
      this.checkedConditionObj.finalSelectionTimeEnd = null;
      this.checkedConditionObj.completionTimeStart = null;
      this.checkedConditionObj.completionTimeEnd = null;
      if (this.dateRange) {
        if (this.activeTab == 1 || this.activeTab == 999) {
          this.checkedConditionObj.createTimeStart = this.dateRange[0];
          this.checkedConditionObj.createTimeEnd = this.dateRange[1];
          let obj = { dictLabel: `创建时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
          this.setSearchCondition('dateRange', obj);
        } else if (this.activeTab == 5 || this.activeTab == 0 || this.activeTab == 90) {
          this.checkedConditionObj.proposalTimeStart = this.dateRange[0];
          this.checkedConditionObj.proposalTimeEnd = this.dateRange[1];
          let obj = { dictLabel: `提案时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
          this.setSearchCondition('dateRange', obj);
        } else if (this.activeTab == 10) {
          if (this.dateType == '1') {
            this.checkedConditionObj.proposalTimeStart = this.dateRange[0];
            this.checkedConditionObj.proposalTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `提案时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '2') {
            this.checkedConditionObj.primarySelectionTimeStart = this.dateRange[0];
            this.checkedConditionObj.primarySelectionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `初选时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          }
        } else if (this.activeTab == 15) {
          if (this.dateType == '1') {
            this.checkedConditionObj.proposalTimeStart = this.dateRange[0];
            this.checkedConditionObj.proposalTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `提案时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '2') {
            this.checkedConditionObj.primarySelectionTimeStart = this.dateRange[0];
            this.checkedConditionObj.primarySelectionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `初选时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '3') {
            this.checkedConditionObj.finalSelectionTimeStart = this.dateRange[0];
            this.checkedConditionObj.finalSelectionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `终选时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          }
        } else if (this.activeTab == 20) {
          if (this.dateType == '1') {
            this.checkedConditionObj.proposalTimeStart = this.dateRange[0];
            this.checkedConditionObj.proposalTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `提案时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '2') {
            this.checkedConditionObj.primarySelectionTimeStart = this.dateRange[0];
            this.checkedConditionObj.primarySelectionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `初选时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '3') {
            this.checkedConditionObj.finalSelectionTimeStart = this.dateRange[0];
            this.checkedConditionObj.finalSelectionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `终选时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '4') {
            this.checkedConditionObj.completionTimeStart = this.dateRange[0];
            this.checkedConditionObj.completionTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `完成时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          } else if (this.dateType == '5') {
            this.checkedConditionObj.createTimeStart = this.dateRange[0];
            this.checkedConditionObj.createTimeEnd = this.dateRange[1];
            let obj = { dictLabel: `创建时间: ${this.dateRange[0]} 至 ${this.dateRange[1]}`, dictValue: `${this.dateType};${this.dateRange}` }
            this.setSearchCondition('dateRange', obj);
          }
        }
      } else {
        this.handleCloseCon('dateRange');
      }
      this.datePopoverVisible = false;
      this.$refs['datePopover'].doClose();

      this.designerPopoverVisible = false;
      this.$refs['designerPopover'].doClose();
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
    confirmDiyMulPop(column) {
      if (column.prop == 'structName') {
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
          let obj = { dictLabel: `商标形式: ${arr2.join('、')}`, dictValue: arr1.join('、') }
          this.setSearchCondition('structName', obj, false, 1);
        } else {
          this.handleCloseCon('structName', 1);
        }

      } else if(column.prop == 'attrName'){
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
        }
      this.$nextTick(() => {
        this.hideDiyFilterPop(column);
      })
    },
    changeHeaderSel(evt, column) {
      if (column.prop == 'departmentName') {
        this.checkedConditionObj.departmentId = evt;
        if (evt == null) {
          this.handleCloseCon('departmentName');
        } else {
          let str = this.departList.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          let obj = { dictLabel: `提案部门: ${str}`, dictValue: column.curSelect }
          this.setSearchCondition('departmentName', obj);
        }
      } else if (column.prop == 'boutiqueStatusName') {
        this.checkedConditionObj.boutiqueStatus = evt;
        if (evt == null) {
          this.handleCloseCon('boutiqueStatusName');
        } else {
          let str = this.boutiqueStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          let obj = { dictLabel: `精品提案: ${str}`, dictValue: column.curSelect }
          this.setSearchCondition('boutiqueStatusName', obj);
        }
      } else if (column.prop == 'auditReasonDesc') {
        this.checkedConditionObj.auditReason = evt;
        if (evt == null) {
          this.handleCloseCon('auditReasonDesc');
        } else {
          let str = this.auditReasonOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          let obj = { dictLabel: `未通过原因: ${str}`, dictValue: column.curSelect }
          this.setSearchCondition('auditReasonDesc', obj);
        }
      } else if (column.prop == 'planningStatusName') {
        this.checkedConditionObj.planningStatus1 = evt;
        if (evt == null) {
          this.handleCloseCon('planningStatusName');
        } else {
          let str = this.planningStatusNameOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
          let obj = { dictLabel: `当前状态: ${str}`, dictValue: column.curSelect }
          this.setSearchCondition('planningStatusName', obj);
        }
      }


    },
    toggleActive(item) {
      this.$set(item, 'active', !item.active);
      this.$forceUpdate()
    },
    changeBdIptType(dictValue,type) {
      if(type == 'bdIpt'){
        this.bdIptType = dictValue;
      } else {
        this.bnEnType = dictValue;
      }
    },
    resetDiyFilterPop(column) {
      if (column.prop == 'proposalNo') {
        this.diyProposalNoIpt = '';
      } else if (column.prop == 'brandMeaning') {
        this.bdIptType = '1';
        this.diyBrandDefinitionIpt = '';
        this.diyNoBrandDefinitionIpt = '';
      } else if (column.prop == 'planningDirectionName') {
        this.diyProposalDirectionIpt = '';
      } else if (column.prop == 'description') {
        this.diyDescribeIpt = '';
      }  else if (column.prop == 'cancelReason') {
        this.diyCancelReasonIpt = '';
      } else if (column.prop == 'brandNameEn') {
        this.bnEnType = '1';
        this.diyBrandNameEnIpt = '';
        this.diyNoBrandDefinitionIpt = '';
      }
    },
    confirmDiyFilterPop(column) {
      this.setHeaderIpt(column);
      this.hideDiyFilterPop(column);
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
    delPortItem(item, index) {
      this.selBelongPortTmpList.splice(index, 1);
      this.selBelongPortArr.splice(this.selBelongPortArr.indexOf(item.dictValue), 1);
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

    setHeaderIpt(column) {
      if (column.prop == 'proposalNo') {
        this.checkedConditionObj.proposalNo = this.diyProposalNoIpt.split(/[\n,，]+/).join(',') || null;
        if (this.diyProposalNoIpt) {
          let obj = { dictLabel: `提案编号: ${this.diyProposalNoIpt}`, dictValue: this.diyProposalNoIpt }
          this.setSearchCondition('proposalNo', obj);
        } else {
          this.handleCloseCon('proposalNo');
        }
      } else if (column.prop == 'brandMeaning') {
        if (this.diyBrandDefinitionIpt || this.diyNoBrandDefinitionIpt) {
          if (this.bdIptType == 1) {
            this.checkedConditionObj.hasBrandMeaning = this.diyBrandDefinitionIpt;
            this.checkedConditionObj.noHasBrandMeaning = null;
          } else if (this.bdIptType == 2) {
            this.checkedConditionObj.hasBrandMeaning = null;
            this.checkedConditionObj.noHasBrandMeaning = this.diyNoBrandDefinitionIpt;
          } else if (this.bdIptType == 3) {
            this.checkedConditionObj.hasBrandMeaning = this.diyBrandDefinitionIpt;
            this.checkedConditionObj.noHasBrandMeaning = this.diyNoBrandDefinitionIpt;
          }
          let str = ''
          if (this.bdIptType == 3) {
            str = '品牌释义包含: ' + this.diyBrandDefinitionIpt + ' 且 不包含: ' + this.diyNoBrandDefinitionIpt;
          } else if (this.bdIptType == 1) {
            str = '品牌释义' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' + this.diyBrandDefinitionIpt;
          } else if (this.bdIptType == 2) {
            str = '品牌释义' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bdIptType)[0].dictLabel + ': ' + this.diyNoBrandDefinitionIpt;
          }
          let obj = { dictLabel: str, dictValue: this.bdIptType + ';' + this.vague };
          this.setSearchCondition('brandMeaning', obj);
        } else {
          this.checkedConditionObj.hasBrandMeaning = null;
          this.checkedConditionObj.noHasBrandMeaning = null;

          this.handleCloseCon('brandMeaning');
        }
      } else if (column.prop == 'brandNameEn') {
        if (this.diyBrandNameEnIpt || this.diyNoBrandNameEnIpt) {
          if (this.bnEnType == 1) {
            this.checkedConditionObj.hasBrandNameEn = this.diyBrandNameEnIpt;
            this.checkedConditionObj.noHasBrandNameEn = null;
          } else if (this.bnEnType == 2) {
            this.checkedConditionObj.hasBrandNameEn = null;
            this.checkedConditionObj.noHasBrandNameEn = this.diyNoBrandNameEnIpt;
          } else if (this.bnEnType == 3) {
            this.checkedConditionObj.hasBrandNameEn = this.diyBrandNameEnIpt;
            this.checkedConditionObj.noHasBrandNameEn = this.diyNoBrandNameEnIpt;
          }
          let str = ''
          if (this.bnEnType == 3) {
            str = '商标名英文/拼音包含: ' + this.diyBrandNameEnIpt + ' 且 不包含: ' + this.diyNoBrandNameEnIpt;
          } else if (this.bnEnType == 1) {
            str = '商标名英文/拼音' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bnEnType)[0].dictLabel + ': ' + this.diyBrandNameEnIpt;
          } else if (this.bnEnType == 2) {
            str = '商标名英文/拼音' + this.bdIptTypeOpts.filter(ele => ele.dictValue == this.bnEnType)[0].dictLabel + ': ' + this.diyNoBrandNameEnIpt;
          }
          let obj = { dictLabel: str, dictValue: this.bnEnType + ';' + this.vague };
          this.setSearchCondition('brandNameEn', obj);
        } else {
          this.checkedConditionObj.hasBrandNameEn = null;
          this.checkedConditionObj.noHasBrandNameEn = null;

          this.handleCloseCon('brandNameEn');
        }
      } else if (column.prop == 'planningDirectionName') {
        this.checkedConditionObj.proposalDirection = this.diyProposalDirectionIpt || null;
        if (this.diyProposalDirectionIpt) {
          let obj = { dictLabel: `提案方向: ${this.diyProposalDirectionIpt}`, dictValue: this.diyProposalDirectionIpt }
          this.setSearchCondition('planningDirectionName', obj);
        } else {
          this.handleCloseCon('planningDirectionName');
        }
      } else if (column.prop == 'description') {
        this.checkedConditionObj.description = this.diyDescribeIpt || null;
        if (this.diyDescribeIpt) {
          let obj = { dictLabel: `说明: ${this.diyDescribeIpt}`, dictValue: this.diyDescribeIpt }
          this.setSearchCondition('description', obj);
        } else {
          this.handleCloseCon('description');
        }
      } else if (column.prop == 'cancelReason') {
        this.checkedConditionObj.cancelReason = this.diyCancelReasonIpt || null;
        if (this.diyCancelReasonIpt) {
          let obj = { dictLabel: `取消原因: ${this.diyCancelReasonIpt}`, dictValue: this.diyCancelReasonIpt }
          this.setSearchCondition('cancelReason', obj);
        } else {
          this.handleCloseCon('cancelReason');
        }
      }
    },

    refreshWarehouseList(isRefresh=1) {
      console.log('isRefresh',isRefresh)
      isRefresh==1 && this.clearSelection();
      this.homePagination.pageNo = 1;
      this.getBelongPortList();
      this.getList();
    },
    closeDialog(payload) {
      this.curStatus = null;
      this.showSetDataDiaVisible = false;
      this.showSetJPDiaVisible = false;
      this.showBatchSubmitDiaVisible = false;
      this.showBatchAuditDiaVisible = false;
      this.showProposalEditVisible = false;
      this.batchSubmitIdList = [];
      this.batchAuditIdList = [];
      this.batchInfoList = [];
      this.batchCancelIdList = [];
      this.batchCancelInfoList = [];
      this.showBatchCancelDiaVisible = false;
      this.editProposalId = '';

      this.deleteProposalId = '';
      this.deleteDiaVisible = false;
      this.copyDiaVisible = false;
      this.batchCopyIdList = [];

      this.showBatchUploadDiaVisible = false;
      if (payload == 'refresh') {
        this.homePagination.pageNo = 1;
        this.getList();
      }
    },
    async deleteProposalById(){
      this.homeLoading = true;
      await deleteProposal({
        idStr: this.deleteProposalId
      }).then(res => {
        this.homeLoading = false;
        if (res.code === '00000') {
          this.$message.success("删除成功");
          this.closeDialog();
          this.refreshWarehouseList();
        }
      })
    },
    async copyProposalById(){
      this.homeLoading = true;
      await copyProposal({
        idStr: this.batchCopyIdList.join(',')
      }).then(res => {
        this.homeLoading = false;
        if (res.code === '00000') {
          this.$message.success("复制成功");
          this.closeDialog();
          this.refreshWarehouseList();
        }
      })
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
      exportProposal({ idStrList: this.idStrList }).then(res => {
        this.homeLoading = false;
        if (res.code == '00000') {
          if (res.data) {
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
            that.$nextTick(() => {
              this.$message.success('导出成功，请查看浏览器下载内容');
            })
          }
        }
      })
    },

    showSetDataDia(){
      this.showSetDataDiaVisible = true;
    },
    showSetJPDia() {
      this.showSetJPDiaVisible = true;
    },
    showBatchSubmitDia(row = null) {
      if (!row && (this.idStrList.length == 0 || this.multipleSelection1.length == 0)) {
        this.$message.warning('请选择要操作的数据');
        return;
      }
      if (this.multipleSelection1.length > 100) {
        this.$message.warning('单次最多选择100条数据');
        return;
      }
      this.curStatus = this.activeTab+'';
      this.batchSubmitIdList = [];
      if (row) {
        this.curStatus = row.planningStatus+'';
        this.batchSubmitIdList.push(row.idStr);
      } else if (this.idStrList.length > 0 || this.multipleSelection1.length > 0) {
        this.batchSubmitIdList = this.idStrList;
      }
      this.showBatchSubmitDiaVisible = true;
    },
    showBatchAuditDia(row = null) {
      if (!row && (this.idStrList.length == 0 || this.multipleSelection1.length == 0)) {
        this.$message.warning('请选择要操作的数据');
        return;
      }
      if (this.multipleSelection1.length > 100) {
        this.$message.warning('单次最多选择100条数据');
        return;
      }
      this.batchAuditIdList = [];
      this.batchInfoList = [];
      this.curStatus = this.activeTab+'';
      if (row) {
        this.curStatus = row.planningStatus+'';
        this.batchAuditIdList.push(row.idStr);
        this.batchInfoList.push(row.brandName);
      } else if (this.idStrList.length > 0 || this.multipleSelection1.length > 0) {
        this.batchAuditIdList = this.idStrList;
        this.batchInfoList = this.checkedInfoList;
      }
      this.showBatchAuditDiaVisible = true;
    },
    showBatchCancelDia(row=null){
      if (!row && (this.idStrList.length == 0 || this.multipleSelection1.length == 0)) {
        this.$message.warning('请选择要操作的数据');
        return;
      }
      this.batchCancelInfoList = [];
      this.batchCancelIdList = [];
      this.curStatus = this.activeTab+'';
      if (row) {
        this.curStatus = row.planningStatus+'';
        this.batchCancelIdList.push(row.idStr);
        this.batchCancelInfoList.push(row.brandName);
      } else if (this.idStrList.length > 0 || this.multipleSelection1.length > 0) {
        this.batchCancelIdList = this.idStrList;
        this.batchCancelInfoList = this.checkedInfoList;
      }
      this.showBatchCancelDiaVisible = true;
    },
    showEdit(id = null) {
      this.showProposalEditVisible = true;
      this.editProposalId = id;
    },
    showDeleteDia(row){
      this.deleteProposalId = row.idStr;
      this.deleteDiaVisible = true;
    },
    showCopyDia(row=null){
      if (!row && (this.idStrList.length == 0 || this.multipleSelection1.length == 0)) {
        this.$message.warning('请选择要操作的数据');
        return;
      }
      if (this.multipleSelection1.length > 100) {
        this.$message.warning('单次最多选择100条数据');
        return;
      }
      this.batchCopyIdList = [];
      if (row) {
        this.batchCopyIdList.push(row.idStr);
      } else if (this.idStrList.length > 0 || this.multipleSelection1.length > 0) {
        this.batchCopyIdList = this.idStrList;
      }
      this.copyDiaVisible = true;
    },
    showBatchUpload(){
      this.showBatchUploadDiaVisible = true;
    },
    openImportHistoryListDia(){
      this.showBatchUploadDiaVisible = false
      this.importHistoryListVisible = true
    },
    closeImpHisDialog(){
      this.importHistoryListVisible = false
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
  .el-menu-demo {
    padding: 0 10px;
    box-sizing: border-box;
  }

  .el-menu-demo,
  .el-menu-item {
    height: 42px;
    line-height: 42px;
  }

  .design-content {
    height: calc(100vh - 160px);
  }

  ::v-deep .el-menu-demo {
    height: unset;
    line-height: unset;
    padding: 10px 40px 0;


    .el-menu-item {
      width: 76px;
      height: 28px;
      line-height: 28px;
      background: #F5F5F5;
      border-radius: 1px;
      font-size: 12px;
      color: #666666;
      transition: none;
    }

    .is-active {
      background: rgba(255, 114, 0, 0.1);
      border: 1px solid #FF7200;
      color: #FF7200;
    }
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
        .cell{
          min-height: 29px;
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
        .el-select-dropdown__item{
          max-width: 280px !important; /* 设置最大宽度 */
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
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
        display: inline-block;
        line-height: 22px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #ff7200;
        text-align: left;
        font-style: normal;
        text-decoration-line: underline;
        cursor: pointer;
        margin-right: 10px;
      }

      .defaultPlainBtn {
        display: inline-block;
        line-height: 22px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        text-align: left;
        font-style: normal;
        text-decoration-line: underline;
        cursor: pointer;
        margin-right: 10px;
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
.confirmDialog{
  ::v-deep .el-dialog__header{
    padding: 0 !important;
    height: 0 !important;
  }
}
</style>
<style lang="scss">
.myOption .el-select-dropdown__wrap {
  background-color: #fff !important;
  max-height: 196px !important;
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

  .designerListWra {
    max-height: 220px;
    overflow: auto;
    padding: 0 15px;
    box-sizing: border-box;
    line-height: 36px;
    cursor: pointer;
    margin: 10px 0;
    .designerItem {
      position: relative;
      &:hover {
        color: #ff7200;
      }
      .checkedIcon {
        position: absolute;
        right: 0;
        top: 4px;
      }
    }
    .desSelected {
      color: #ff7200;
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