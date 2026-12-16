<template>
  <div id="designTable" v-loading="homeLoading">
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
              <!-- <span>...</span>
              <span v-if="checkedConditionArr.length" class="checked-group-del"
                @click="deletedAllSearchCondition">全部清除</span> -->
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

            <!-- 说明 -->
            <div class="prependSelect">
              <span class="label">说明</span>
              <el-select v-model="checkedConditionObj.describeFlag" @change="changeCondition('describeFlag')"
                placeholder="请选择" size="small" class="selectWra">
                <el-option v-for="item in description" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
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
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_allocation')">批量分配
          </el-button>
          <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_add')"
            @click="addDesign()">新增设计
          </el-button>
        </div>
        <div class="right-btn" v-if="pageType == '2'">
          <el-button type="primary" class="plainBtn" @click="exportDesign(5)"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_export')">批量导出
          </el-button>
          <el-button type="primary" class="plainBtn" @click="batchAllocation()"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_allocation')">批量分配
          </el-button>
          <el-button type="primary" @click="batchUpload()"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_upload')">批量上传
          </el-button>
        </div>
        <div class="right-btn" v-if="pageType == '4'">
          <el-button type="primary" class="plainBtn" @click="showUpdPropBoutDialog"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_premium')">设置精品设计
          </el-button>
          <el-button type="primary" class="plainBtn" @click="exportDesign(15)"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_export')">批量导出
          </el-button>
          <el-button type="primary" @click="batchUpload()"
            v-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_upload')">批量上传
          </el-button>
        </div>

        <div id="designTable" class="table-content" ref="tableContent">
          <el-table :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row
            row-key="idStr" @selection-change="handleSelectionChange1" @sort-change="handleSortChange">
            <!-- 选择列 -->
            <el-table-column type="selection" width="50" align="center" fixed :reserve-selection="true"></el-table-column>
            <!-- 动态列渲染 -->
            <template v-for="(column) in colData1">
              <el-table-column v-if="column && column.show" :fixed="column.isFixed" :label="column.label"
                :key="column.label" :prop="column.prop" :sortable="column.sortable" :align="column.align"
                :min-width="column.width">
                <template #header>
                  <div v-if="column.prop == 'intClsList'">
                    <nice-all-type-dialog ref="niceAllTypeDialog" :checked-type="checkedSmallType"
                      @changeTypes="changeTypes">
                    </nice-all-type-dialog>
                  </div>
                  <div
                    v-else-if="column.prop == 'proposalNo' || column.prop == 'labelIds' || column.prop == 'description'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyFilterIptPopoverWrapper">
                        <div class="diyFilterIptCon">
                          <el-input v-if="column.prop == 'proposalNo'" type="textarea" v-model="proposalNoVal"
                            class="diyFilterIpt diyRegNoIptSty" placeholder="输入编号，多个用逗号或回车分隔，单次支持50个编号同时检索...."
                            size="small" :autosize="{ minRows: 4, maxRows: 4}"></el-input>
                          <el-input v-if="column.prop == 'labelIds'" v-model="labelIdsVal"
                            class="diyFilterIpt diyRegNoIptSty" placeholder="请输入...." size="small"
                            :autosize="{ minRows: 4, maxRows: 4}"></el-input>
                          <el-input v-if="column.prop == 'description'" v-model="descriptionVal"
                            class="diyFilterIpt diyRegNoIptSty" placeholder="请输入...." size="small"
                            :autosize="{ minRows: 4, maxRows: 4}"></el-input>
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
                              <img src="@/assets/images/trademarkWarehouse/icon-del.png"
                                @click="labelDelLnItem(sel,index)" alt="" />
                            </span>
                          </div>
                        </div>
                        <div class="footer labelNamesFooter">
                          <span>
                            <span class="resetBtn" @click="labelResetDiyLn(column)">重置</span>
                            <span class="confirmBtn" @click="labelConfirmDiyLnPop(column)">确认</span>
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
                  <div v-else-if="column.prop == 'struct'" :title="column.label">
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
                  <div
                    v-else-if="column.prop == 'belongPort' || column.prop == 'designBoutique' || column.prop == 'boutiqueStatus' || column.prop == 'imageStatus'">
                    <!-- <el-select v-if="column.prop == 'belongPort'" v-model="column.curSelect" size="small"
                      class="headerSelWra" @change="changeHeaderSel($event,column)">
                      <el-option v-for="item in belongPortOpts" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue">
                      </el-option>
                    </el-select> -->
                    <el-popover v-if="column.prop == 'belongPort'" :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyLnPopoverWrapper" style="position: relative;">
                        <div class="lnWra">
                          <el-select v-model="selBelongPortArr" size="small" class="lnIptWr" multiple collapse-tags filterable
                          popper-class="myOption" :popper-append-to-body="true" placeholder="请输入所属端口关键字..."
                            :filter-method="belongPorFilterMethod">
                            <el-option v-for="item in belongPortOpts" :key="item.dictValue"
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
                    <el-select v-if="column.prop == 'designBoutique'" v-model="column.curSelect" size="small"
                      class="headerSelWra" @change="changeHeaderSel($event,column)">
                      <el-option v-for="item in boutiqueStatusOpts" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue">
                      </el-option>
                    </el-select>
                    <el-select v-if="column.prop == 'boutiqueStatus'" v-model="column.curSelect" size="small"
                      class="headerSelWra" @change="changeHeaderSel($event,column)">
                      <el-option v-for="item in boutiqueStatusOptstian" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue">
                      </el-option>
                    </el-select>
                    <el-select v-if="column.prop == 'imageStatus'" v-model="column.curSelect" size="small"
                      class="headerSelWra" @change="changeHeaderSel($event,column)">
                      <el-option v-for="item in imageStatusOptstian" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue">
                      </el-option>
                    </el-select>
                  </div>
                  <div v-else-if="column.prop == 'designerName' || column.prop == 'createUserName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyLnPopoverWrapper" style="position: relative;">
                        <div class="lnWra">
                          <el-select v-model="designerStrselLnArr" size="small" class="lnIptWr" multiple collapse-tags
                            filterable popper-class="myOption" :popper-append-to-body="true" :placeholder="DSLAPlaceholder"
                            :filter-method="designerStrlnFilterMethod">
                            <el-option v-for="item in designerStrlabelNameOpts" :key="item.dictValue"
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
                            <span v-for="(sel,index) in designerStrselTmpList" :key="sel.dictValue" class="selLnItem">
                              <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                              <img src="@/assets/images/trademarkWarehouse/icon-del.png" @click="delLnItem(sel,index)"
                                alt="" />
                            </span>
                          </div>
                        </div>
                        <div class="footer labelNamesFooter">
                          <span>
                            <span class="resetBtn" @click="designerResetDiyLn(column)">重置</span>
                            <span class="confirmBtn" @click="designerConfirmDiyLnPop(column)">确认</span>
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
                  <div v-else-if="column.prop == 'departmentName' || column.prop == 'proposalDepartmentName'">
                    <el-popover :ref="'diyPopover' + column.prop" placement="bottom" width="200"
                      :visible.sync="column.showDiyFilter" @show="() => showDiyFilterPop(column)"
                      @hide="() => hideDiyFilterPop(column)">
                      <div class="diyLnPopoverWrapper" style="position: relative;">
                        <div class="lnWra">
                          <el-select v-model="departmentStrselLnArr" size="small" class="lnIptWr" multiple collapse-tags
                            filterable popper-class="myOption" :popper-append-to-body="true" placeholder="部门关键字"
                            :filter-method="departmentNameStrlnFilterMethod">
                            <el-option v-for="item in departmentNameOpts" :key="item.dictValue" :label="item.dictLabel"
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
                            <span v-for="(sel,index) in departmentStrselTmpList" :key="sel.dictValue" class="selLnItem">
                              <span class="itm" :title="sel.dictLabel">{{sel.dictLabel}}</span>
                              <img src="@/assets/images/trademarkWarehouse/icon-del.png"
                                @click="departmentdelLnItem(sel,index)" alt="" />
                            </span>
                          </div>
                        </div>
                        <div class="footer labelNamesFooter">
                          <span>
                            <span class="resetBtn" @click="departmentResetDiyLn(column)">重置</span>
                            <span class="confirmBtn" @click="departmentConfirmDiyLnPop(column)">确认</span>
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
                  <div class="ellipsis" v-if="column.prop == 'designBoutique'" :title="scope.row[column.prop]?'是':'否'">
                    {{ scope.row[column.prop]?'是':'否' }}</div>
                  <div class="ellipsis" v-else-if="column.prop == 'boutiqueStatus'"
                    :title="scope.row[column.prop]?'是':'否'">
                    {{ scope.row[column.prop]?'是':'否' }}</div>
                  <div class="ellipsis" v-else-if="column.prop == 'imageStatus'"
                    :title="scope.row[column.prop]?'是':'否'">
                    {{ scope.row[column.prop]?'是':'否' }}</div>
                  <div class="ellipsis" v-else-if="column.prop == 'intClsList'"
                    :title="scope.row[column.prop]?scope.row[column.prop].join('/'):''">
                    {{ scope.row[column.prop]?scope.row[column.prop].join('/'):'' }}</div>
                  <div class="ellipsis" v-else-if="column.prop == 'struct'"
                    :title="brandStructOptsMap[scope.row[column.prop]]">{{ brandStructOptsMap[scope.row[column.prop]] }}
                  </div>
                  <div class="ellipsis" v-else-if="column.prop == 'brandName'"
                    :title="scope.row.brandName+scope.row.brandNameEn">{{ scope.row.brandName }}{{ scope.row.brandNameEn }}
                  </div>
                  <!-- <div class="ellipsis" v-else-if="column.prop == 'brandName' && pageType!=1"
                    :title="scope.row.brandName">{{ scope.row.brandName }}
                  </div> -->
                  <div class="ellipsis" v-else :title="scope.row[column.prop]">{{ scope.row[column.prop] || '--' }}
                  </div>
                </template>
              </el-table-column>
            </template>


            <!-- 操作列 -->
            <el-table-column fixed="right" label="操作" width="60" align="center">
              <template slot-scope="scope">
                <!-- 详情按钮 -->
                <el-button
                  v-if="pageType == '1' && rolePermissionList.some(obj => obj.code == 'brand_design_manage_allocation')"
                  style="width: unset;" size="small" type="text" @click="goBrandInfo(scope.row)">分配</el-button>
                <el-button v-else-if="rolePermissionList.some(obj => obj.code == 'brand_design_manage_upload')"
                  style="width: unset;" size="small" type="text" @click="updateDesignInfo(scope.row)">上传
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
    <el-dialog :visible.sync="proposalDesignDialogShow" class="proposalDesignDialog" width="1000px" title="提案设计"
      top="36px" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <proposalDesignDialog ref="proposalDesignDialog" v-if="proposalDesignDialogShow"
        :proposal-design-dialog-obj="proposalDesignDialogObj" :brand-struct-opts-map="brandStructOptsMap" :page-type="pageType"
        @cancelDialog="cancelDialog" @submited="submited">
      </proposalDesignDialog>
    </el-dialog>
    <el-dialog :visible.sync="allocationDialogShow" class="allocationDialog" width="500px" title="分配设计"
      :show-close="true" :append-to-body="false" :close-on-click-modal="true" top="30vh">
      <allocationDialog ref="allocationDialog" @cancelDialog="cancelDialog" @submited="submitedNoDelSearchCon"
        :allocation-dialog-arr="allocationDialogArr"
        :designer-strlabel-name-opts-allocation="designerStrlabelNameOptsAllocation"></allocationDialog>
    </el-dialog>
    <el-dialog :visible.sync="batchUploadDialogShow" class="batchUploadDialog" width="520px" title="批量上传图片"
      :show-close="true" :append-to-body="false" :close-on-click-modal="false" top="22vh">
      <batchUploadDialog ref="batchUploadDialog" @cancelDialog="cancelDialog" @submited="submited"
        :batch-upload-dialog-show="batchUploadDialogShow"></batchUploadDialog>
    </el-dialog>
    <el-dialog :visible.sync="updPropBoutDialogShow" class="updPropBoutDialog" width="520px" title="设置精品设计"
      :show-close="true" :append-to-body="false" :close-on-click-modal="true" top="28vh">
      <div class="updateDesignBoutique">
        <div class="UPBLeft">
          <div class="setBoutique" @click="updPropBoutFlag=1" :class="updPropBoutFlag==1 ? 'active' : ''">
            <span class="UPBLImg"></span>
            设为精品
          </div>
          <div class="unsetBoutique" @click="updPropBoutFlag=0" :class="updPropBoutFlag==0 ? 'active' : ''">
            <span class="UPBLImg"></span>
            取消精品
          </div>
        </div>
        <div class="UPBRight">
          <el-input class="updPropBoutVal" v-model="updPropBoutVal" type="textarea" rows="10"
            placeholder="请输入提案编号，多个用逗号或回车分隔，单次支持50个编号"></el-input>
        </div>
      </div>
      <div class="btn-wrapper">
        <div style="line-height: 30px;box-sizing: border-box;" class="btn cancel"
          @click="updPropBoutDialogShow = false">取 消</div>
        <div style="line-height: 32px;box-sizing: border-box;" class="btn" @click="updateDesignBoutique()">确认设置</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getBaseLabelList,
    getConditionList,
    saveCondition,
    batchRemove,
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import NiceAllTypeDialog from "./components/niceAllTypeDialog.vue";
  import proposalDesignDialog from './components/proposalDesignDialog.vue';
  import allocationDialog from './components/allocationDialog.vue';
  import batchUploadDialog from './components/batchUploadDialog.vue';
  import GPagination from '@/components/g-pagination';
  import {
    sysDict,
    getDeptByDataPermission
  } from '@/apis/common/common';
  import {
    getDesignPage,
    updateDesignBoutique,
    exportDesign,
    getBelongPortList,
  } from '@/apis/proposal/proposal';
  import {
    getDataPermissionUserList
  } from '@/apis/trademarkSales/consultMag';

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
      batchUploadDialog,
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
          hasBrandName: null,
          noHasBrandName: null,
          premiumProposal: null,
          createTimeStart: null,
          createTimeEnd: null,
          assignTimeStart: null,
          assignTimeEnd: null,
          designTimeStart: null,
          designTimeEnd: null,
          designAuditTimeStart: null,
          designAuditTimeEnd: null,
          struct: [],
          labelList: null,
          intCls: [],
          belongDepartmentIds: [],
          describeFlag: null,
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
        dateTypeOpts: [],
        dateRange: [],
        pickerOptions: {},
        selectedHistoryConditionSearch: '',
        historyConditionOptions: [],
        selectedHistoryCondition: null,
        selectedHistoryConditionName: null,
        filterState: false,
        visible: false,
        checkedSmallType: [],
        homeLoading: false,
        showSaveConditionDiaVisible: false,
        conditionName: '',
        homePagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        brandStructOpts: [],
        departmentNameOpts: [],
        departmentNameOptsOld: [],
        tableData1: [],
        colData1: [],
        colData: [{
          label: '提案编号',
          prop: 'proposalNo',
          width: "100",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '商标形式',
          prop: 'struct',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '商标名称',
          prop: 'brandName',
          width: "130",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true
        }, {
          label: '商标类别',
          prop: 'intClsList',
          width: "100",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '标签',
          prop: 'labelNames',
          width: "100",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '所属端口',
          prop: 'belongPort',
          width: "105",
          isFixed: false,
          curSelect: null,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '创建时间',
          prop: 'designCreateTime',
          width: "125",
          isFixed: false,
          sortable: 'custom',
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '所属部门',
          prop: 'departmentName',
          curSelect: null,
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '设计师',
          prop: 'designerName',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '精品设计',
          curSelect: null,
          prop: 'designBoutique',
          width: "105",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, {
          label: '说明',
          prop: 'description',
          width: "80",
          isFixed: false,
          sortable: false,
          align: 'left',
          show: true,
          showDiyFilter: false
        }, ],
        proposalNoVal: '',
        labelIdsVal: '',
        descriptionVal: '',
        labelNamesVal: '',
        describeFlag: '',
        bcNumMin: '',
        bcNumMax: '',
        beNumMin: '',
        beNumMax: '',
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
        designerStrlnIptFilter: '',
        designerStrselLnArr: [],
        departmentStrselLnArr: [],
        designerStrselTmpList: [],
        departmentStrselTmpList: [],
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
        batchUploadDialogShow: false,
        idStrList: [],
        intClsList: [],
        description: [{
            dictValue: null,
            dictLabel: '全部'
          }, {
            dictValue: 1,
            dictLabel: '有说明'
          },
          {
            dictValue: 0,
            dictLabel: '无说明'
          }
        ],
        imageStatusOptstian: [{
            dictValue: null,
            dictLabel: '图样完成'
          }, {
            dictValue: 1,
            dictLabel: '是'
          },
          {
            dictValue: 0,
            dictLabel: '否'
          }
        ],
        boutiqueStatusOptstian: [{
            dictValue: null,
            dictLabel: '精品提案'
          }, {
            dictValue: 1,
            dictLabel: '是'
          },
          {
            dictValue: 0,
            dictLabel: '否'
          }
        ],
        belongPortOpts: [],
        boutiqueStatusOpts: [{
            dictValue: null,
            dictLabel: '精品设计'
          }, {
            dictValue: 1,
            dictLabel: '是'
          },
          {
            dictValue: 0,
            dictLabel: '否'
          }
        ],
        deleteFilterObj: null,
        removeTagFlag: false,
        updPropBoutDialogShow: false,
        updPropBoutVal: '',
        updPropBoutFlag: 1,
        brandStructOptsMap: {},
        departmentArr: [],
        departmentMap: {},
        chosenGroupIds: [],
        designerStrlabelNameOpts: [{
          dictValue: 'all',
          dictLabel: '全部人员'
        }],
        designerStrlabelNameOptsAllocation: [],
        designerStrlabelNameOptsOld: [],
        selBelongPortTmpList: [],
        belongPortListOld:[],
        selBelongPortArr: [],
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
          this.colData1 = JSON.parse(JSON.stringify(this.colData))
          this.getConditionListFn()
          this.getBelongPortList()
          let dateTypeOpts = []
          this.DSLAPlaceholder = '设计师关键字'
          if (newVal == '1') {
            this.DSLAPlaceholder = '策划师关键字'
            dateTypeOpts = [{
              dictValue: '1',
              dictLabel: '创建时间'
            }, ]
            this.colData1[7].label = '提案部门'
            this.colData1[7].prop = 'proposalDepartmentName'
            this.colData1[8].label = '策划师'
            this.colData1[8].prop = 'createUserName'
            this.colData1.splice(6, 1, {
              label: '创建时间',
              prop: 'designCreateTime',
              width: "125",
              isFixed: false,
              sortable: 'custom',
              align: 'left',
              show: true,
              showDiyFilter: false
            })
            this.colData1.splice(9, 0, {
              label: '精品提案',
              curSelect: null,
              prop: 'boutiqueStatus',
              width: "105",
              isFixed: false,
              sortable: false,
              align: 'left',
              show: true,
              showDiyFilter: false
            })
          } else if (newVal == '2') {
            dateTypeOpts = [{
              dictValue: '1',
              dictLabel: '创建时间'
            }, {
              dictValue: '2',
              dictLabel: '分配时间'
            }, ]
            this.colData1.splice(6, 1, {
              label: '分配时间',
              prop: 'assignTime',
              width: "125",
              isFixed: false,
              sortable: 'custom',
              align: 'left',
              show: true,
              showDiyFilter: false
            })
            this.colData1.splice(9, 0, {
              label: '精品提案',
              curSelect: null,
              prop: 'boutiqueStatus',
              width: "105",
              isFixed: false,
              sortable: false,
              align: 'left',
              show: true,
              showDiyFilter: false
            })
          } else if (newVal == '3') {
            dateTypeOpts = [{
              dictValue: '1',
              dictLabel: '创建时间'
            }, {
              dictValue: '2',
              dictLabel: '分配时间'
            }, {
              dictValue: '3',
              dictLabel: '设计时间'
            }, ]
          } else if (newVal == '4') {
            dateTypeOpts = [{
              dictValue: '1',
              dictLabel: '创建时间'
            }, {
              dictValue: '2',
              dictLabel: '分配时间'
            }, {
              dictValue: '3',
              dictLabel: '设计时间'
            }, {
              dictValue: '4',
              dictLabel: '审核时间'
            }, ]
            this.colData1.splice(6, 1, {
              label: '审核时间',
              prop: 'designAuditTime',
              width: "125",
              isFixed: false,
              sortable: 'custom',
              align: 'left',
              show: true,
              showDiyFilter: false
            })
            this.colData1.splice(9, 0, {
              label: '图样完成',
              curSelect: null,
              prop: 'imageStatus',
              width: "105",
              isFixed: false,
              sortable: false,
              align: 'left',
              show: true,
              showDiyFilter: false
            })
            this.colData1.splice(9, 0, {
              label: '精品提案',
              curSelect: null,
              prop: 'boutiqueStatus',
              width: "105",
              isFixed: false,
              sortable: false,
              align: 'left',
              show: true,
              showDiyFilter: false
            })
          }
          this.dateTypeOpts = [...dateTypeOpts]
          this.getList()
        },
        deep: true,
        immediate: true,
      },
      designerStrselLnArr: {
        handler(newVal, oldVal) {
          let designerName = [];
          this.designerStrselTmpList = [];
          if (newVal.length > 0) {
            newVal.forEach(item => {
              this.designerStrlabelNameOpts.forEach(element => {
                if (item === element.dictValue) {
                  designerName.push(element)
                }
              });
            })
            this.designerStrselTmpList = designerName;
            this.$forceUpdate();
          }
        },
        deep: true
      },
      departmentStrselLnArr: {
        handler(newVal, oldVal) {
          let departmentStr = [];
          this.departmentStrselTmpList = [];
          if (newVal.length > 0) {
            newVal.forEach(item => {
              this.departmentNameOpts.forEach(element => {
                if (item === element.dictValue) {
                  departmentStr.push(element)
                }
              });
            })
            this.departmentStrselTmpList = departmentStr;
            this.$forceUpdate();
          }
        },
        deep: true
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
              this.belongPortOpts.forEach(element => {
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
    },
    created() {},
    mounted() {
      this.getDeptByDataPermission()
      this.getConditionListFn()
      this.querySearchCondition()
      this.getBaseLabelListFn();
      this.getBelongPortList()
      this.getdepartmentListPro()
      this.getdepartmentListProAll()
    },
    methods: {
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
            dictValue: 'all',
            dictLabel: '全部人员'
          })
          this.designerStrlabelNameOpts = arr2;
          this.designerStrlabelNameOptsOld = [...arr2]
        })
      },
      async getBelongPortList() {
        let designStatusMap = {
          '1': '1',
          '2': '5',
          '4': '15'
        }
        await getBelongPortList({
          designStatus: designStatusMap[this.pageType]
        }).then(res => {
          if (res.code == '00000') {
            res.data.forEach(element => {
              element['dictValue'] = element.belongPort
              element['dictLabel'] = element.belongPort
            });
            this.belongPortOpts = res.data
            this.belongPortOpts.unshift({
              dictValue: null,
              dictLabel: '所属端口'
            })
            this.belongPortListOld = this.belongPortOpts
          }
        })
      },
      getBaseLabelListFn() {
        var that = this;
        that.labelNameOpts = [];
        let params = {
          pageNo: 1,
          pageSize: 999,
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
        } else { //最后一个大类清空后，删除所有标签
          let checkedConditionArr = [];
          this.checkedConditionArr.forEach(element => {
            if (element.type != "labelNames") {
              checkedConditionArr.push(element);
            }
          })
          this.checkedConditionArr = checkedConditionArr;
          this.checkedConditionObj.labelList = [];
        }
      },
      async getDeptByDataPermission() {
        await getDeptByDataPermission({
          menuCode: 'brand_design',
        }).then(res => {
          if (res.code == '00000') {
            this.departmentNameOpts = []
            this.departmentNameOptsOld = []
            res.data.forEach(element => {
              this.departmentNameOpts.push({
                dictValue: element.idStr,
                dictLabel: element.name
              })
              this.$set(this.departmentMap, element.idStr, element.name)
            });
            this.departmentNameOpts.unshift({
              dictValue: null,
              dictLabel: '提案部门'
            })
            this.departmentNameOptsOld = [...this.departmentNameOpts]
          }
        })
      },
      setSearchContentHeight(height) {
        let searchDom = this.$refs.searchContent;
        if (searchDom) {
          searchDom.style.height = height ? `${height}px` : 'auto';
        }
      },
      confirmDate() {
        // 日期筛选
        this.checkedConditionObj.createTimeStart = null;
        this.checkedConditionObj.createTimeEnd = null;
        this.checkedConditionObj.assignTimeStart = null;
        this.checkedConditionObj.assignTimeEnd = null;
        this.checkedConditionObj.designTimeStart = null;
        this.checkedConditionObj.designTimeEnd = null;
        this.checkedConditionObj.designAuditTimeStart = null;
        this.checkedConditionObj.designAuditTimeEnd = null;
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
          } else if (this.dateType == '4') {
            this.checkedConditionObj.designAuditTimeStart = this.dateRange[0];
            this.checkedConditionObj.designAuditTimeEnd = this.dateRange[1];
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
            if (isQueryCount != 1) {}
            this.getList()
          }
        })
      },
      deletedAllSearchCondition(clearHis) {
        this.chosenGroupIds = []
        this.checkedConditionArr = [];
        this.selectedHistoryConditionName = "";
        this.selectedHistoryCondition = '';
        this.selectedHistoryConditionSearch = "";
        this.historyConditionOptions = this.dcHistoryConditionOptions;

        this.vague = "";
        this.vagueA = "";
        this.vagueB = "";
        this.iptType = '1';
        this.checkedSmallType = [];
        this.dcLabelNameOpts = [];
        this.$refs.niceAllTypeDialog && this.$refs.niceAllTypeDialog.length > 0 && this.$refs.niceAllTypeDialog[0]
          .resetChecked();
        this.dateType = '1';
        this.dateRange = null;
        this.diyRegNoIpt = null;
        this.bdIptType = '1';
        this.diyBrandDefinitionIpt = null;
        this.diyNoBrandDefinitionIpt = null;
        this.diyScopeIpt = null;
        this.diyRemarkIpt = null;
        this.checkedConditionObj = {
          intClsList: [],
          hasBrandName: null,
          noHasBrandName: null,
          premiumProposal: null,
          createTimeStart: null,
          createTimeEnd: null,
          assignTimeStart: null,
          assignTimeEnd: null,
          designTimeStart: null,
          designTimeEnd: null,
          designAuditTimeStart: null,
          designAuditTimeEnd: null,
          struct: [],
          labelList: null,
          intCls: [],
          belongDepartmentIds: [],
          describeFlag: null,
        }
        this.brandStructOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
        this.belongPortOpts.forEach(item => {
          this.$set(item, 'active', false);
        })
        this.departmentNameOpts.forEach(item => {
          this.$set(item, 'active', false);
        })

        this.colData1.forEach(col => {
          this.$set(col, 'curSelect', null);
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
        this.designerStrlnIptFilter = '';
        this.selLnArr = [];
        this.designerStrselLnArr = [];
        this.departmentStrselLnArr = [];

        this.homePagination = {
            pageSize: 100,
            pageNo: 1,
            total: 0
          },

          this.$nextTick(() => {
            if (clearHis != 1) {
              this.getList();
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
        }
        //精品设计
        if (type == 'designBoutique') {
          this.checkedConditionObj.designBoutique = null;
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        //图样完成
        if (type == 'imageStatus') {
          this.checkedConditionObj.imageStatus = null;
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        //精品提案
        if (type == 'boutiqueStatus') {
          this.checkedConditionObj.boutiqueStatus = null;
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        // 说明
        if (type == 'description') {
          this.checkedConditionObj.description = null;
        }
        if (type == 'proposalNo') {
          this.checkedConditionObj.proposalNo = null;
        }
        if (type == 'labelNames') {
          this.selLnArr = this.selLnArr.filter(item => item != curItem.dictValue);
          this.checkedConditionObj.labelList = this.selLnArr;
        }
        if (type == 'describeFlag') {
          this.checkedConditionObj.describeFlag = null;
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
          this.checkedConditionObj.designAuditTimeStart = null;
          this.checkedConditionObj.designAuditTimeEnd = null;
        }

        if (type == 'struct') {
          this.checkedConditionObj.struct = [];
          this.brandStructOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
        }
        if (type == 'departmentName') {
          this.checkedConditionObj.departmentId = null;
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        if(type == 'proposalDepartmentName') {
          this.checkedConditionObj.proposalDepartmentId = null;
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        if (type == 'belongPort') {
          this.checkedConditionObj.belongPort = null;
          this.belongPortOpts.forEach(item => {
            this.$set(item, 'active', false);
          })
          this.colData1.forEach(col => {
            if (col.prop == type) {
              this.$set(col, 'curSelect', null);
            }
          })
        }
        if (type == 'designerName') {
          this.designerStrselLnArr = [];
          this.checkedConditionObj.designer = null;
        }
        if (type == 'createUserName') {
          this.designerStrselLnArr = [];
          this.checkedConditionObj.createUser = null;
        }
        if (type == 'departmentName') {
          this.departmentStrselLnArr = [];
          this.checkedConditionObj.departmentId = null;
        }
        if(type == 'proposalDepartmentName'){
          this.departmentStrselLnArr = [];
          this.checkedConditionObj.proposalDepartmentId = null;
        }
        if (type == '45types') {
          let intCls = []
          let index = 0
          this.dcLabelNameOpts = [];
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
            if (item.length > 3) {} else {
              let onj2 = {
                dictLabel: this.cgList.filter(cg => cg.dictValue == Number(item))[0].dictLabel,
                dictValue: Number(item),
                active: true
              };
              intCls.push(Number(item));
            }
          })
          this.checkedConditionObj.intClsList = intCls;
          this.getBaseLabelListFn();
        }
        this.$nextTick(() => {
          this.homePagination.pageNo = 1;
          this.getList()
        })
      },
      confirmDiyMulPop(column) {
        if (column.prop == 'struct') {
          let arr1 = [];
          let arr2 = [];
          if (this.checkedConditionArr.length > 0) {
            this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'struct');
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
            this.setSearchCondition('struct', obj, false, 1);
          } else {
            this.handleCloseCon('struct', 1);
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
          } else if (lType == 'struct' ||
            lType == 'description') {
            this.$nextTick(() => {
              this.homePagination.pageNo = 1;
              this.getList()
            })
          }
        } else {
          this.getList()
        }
      },
      changeCondition(type) {
        // 说明
        if (type == 'describeFlag') {
          let str = this.description.filter(ele => ele.dictValue == this.checkedConditionObj
            .describeFlag)[0].dictLabel;
          if (this.checkedConditionObj.describeFlag !== null) {
            let obj = {
              dictLabel: str,
              dictValue: this.checkedConditionObj.describeFlag
            };
            this.setSearchCondition(type, obj);
          } else {
            this.handleCloseCon('describeFlag');
          }
        }
        if (type == 'premiumProposal') {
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
        }
      },
      handleSelIpt() {
        // 输入框搜索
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
          }
          let str = ''
          if (this.iptType == 3) {
            str = '商标名称包含: ' + this.vagueA + ' 且 不包含: ' + this.vagueB;
          } else {
            let vagueArr = this.vague.split(',');
            let vagueStr = vagueArr.length > 2 ? vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr.length + '件' :
              vagueArr.join(',');
            str = this.iptTypeOptions.filter(ele => ele.dictValue == this.iptType)[0].dictLabel + ': ' + vagueStr;
          }
          let obj = {
            dictLabel: str,
            dictValue: this.iptType + ';' + this.vague
          };
          this.setSearchCondition('containVague', obj);
        } else {
          this.checkedConditionObj.hasBrandName = null;
          this.checkedConditionObj.noHasBrandName = null;
          this.handleCloseCon('containVague');
        }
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


        let arr4 = [];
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
            } else if (this.iptType == 2) {
              this.checkedConditionObj.hasBrandName = null;
              this.checkedConditionObj.noHasBrandName = this.vague;
            } else if (this.iptType == 3) {
              this.checkedConditionObj.hasBrandName = this.vagueA;
              this.checkedConditionObj.noHasBrandName = this.vagueB;
            }
          } else if (item.type == 'description') {
            this.checkedConditionObj.description = item.dictValue;
          } else if (item.type == 'labelNames') {
            this.checkedConditionObj.labelNamesVal = item.dictValue;
          } else if (item.type == 'describeFlag') {
            this.checkedConditionObj.describeFlag = item.dictValue;
          } else if (item.type == 'proposalNo') {
            let proposalNo = item.dictValue.replace(/，/g, ',');
            this.checkedConditionObj.proposalNo = proposalNo;
          } else if (item.type == 'labelIds') {
            this.checkedConditionObj.labelIds = item.dictValue;
          } else if (item.type == 'belongPort') {
            this.checkedConditionObj.belongPort = item.dictValue;
          } else if (item.type == 'designerName') {
            this.checkedConditionObj.designer = item.dictValue.join(',');
          } else if (item.type == 'createUserName') {
            this.checkedConditionObj.createUser = item.dictValue.join(',');
          } else if (item.type == 'departmentName') {
            this.checkedConditionObj.departmentId = item.dictValue.join(',');
          } else if (item.type == 'proposalDepartmentName') {
            this.checkedConditionObj.proposalDepartmentId = item.dictValue.join(',');
          } else if (item.type == 'designBoutique') {
            this.checkedConditionObj.designBoutique = item.dictValue;
          } else if (item.type == 'imageStatus') {
            this.checkedConditionObj.imageStatus = item.dictValue;
          } else if (item.type == 'boutiqueStatus') {
            this.checkedConditionObj.boutiqueStatus = item.dictValue;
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
            } else if (this.dateType == '4') {
              this.checkedConditionObj.designAuditTimeStart = this.dateRange[0];
              this.checkedConditionObj.designAuditTimeEnd = this.dateRange[1];
            }
          } else if (item.type == 'struct') {
            this.checkedConditionObj.struct = item.dictValue.split('、');
            for (let i = 0; i < this.brandStructOpts.length; i++) {
              if (item.dictValue.indexOf(this.brandStructOpts[i].dictValue) > -1) {
                this.$set(this.brandStructOpts[i], 'active', true);
              }
            }
            // } else if (item.type == 'departmentName') {
            //   this.checkedConditionObj.departmentId = item.dictValue;
            //   for (let i = 0; i < this.departmentNameOpts.length; i++) {
            //     if (item.dictValue.indexOf(this.departmentNameOpts[i].dictValue) > -1) {
            //       this.$set(this.departmentNameOpts[i], 'active', true);
            //     }
            //   }
            //   for (let index = 0; index < this.colData1.length; index++) {
            //     if (this.colData1[index].prop == 'departmentName') {
            //       this.$set(this.colData1[index], 'curSelect', item.dictValue);
            //     }
            //   }
          } else if (item.type == '45types') {
            arr4.push(item.dictValue + '');
          }
        })
        Object.assign(that.checkedConditionArr, data);

        that.$nextTick(() => {
          let intCls = []
          that.checkedSmallType = arr4;
          that.checkedSmallType.forEach(item => {
            if (item.length > 3) {} else {
              intCls.push(Number(item));
            }
          })
          that.checkedConditionObj.intClsList = intCls;

          that.homePagination.pageNo = 1;
          that.getList();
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
      async getList() {
        var that = this;
        that.homeLoading = true; // 设置加载状态
        let designStatusMap = {
          '1': '1',
          '2': '5',
          '4': '15'
        }
        this.tableData1 = [] // 清空表格数据
        let proposalNo = that.checkedConditionObj.proposalNo ? that.checkedConditionObj.proposalNo.replace(/，/g,
          ',') : '';
        let params = {
          ...that.checkedConditionObj, // 合并筛选条件
          fieldSort: that.fieldSort, // 排序字段
          sort: that.sort, // 排序方式
          pageNo: this.homePagination.pageNo, // 当前页码
          pageSize: this.homePagination.pageSize, // 每页条数
          userIdStr: that.warehouseLoginInfoOffice.userId, // 用户ID
          designStatus: designStatusMap[this.pageType],
          proposalNo: proposalNo,
          designer: that.checkedConditionObj.designer == 'all' ? null : that.checkedConditionObj.designer,
          createUser: that.checkedConditionObj.createUser == 'all' ? null : that.checkedConditionObj.createUser,
        }
        if (that.pageType == '1') {
          params.proposalDepartmentId = params.proposalDepartmentId;
          params.createUser = params.createUser;
          delete params.departmentId;
          delete params.designer;
        } else {
          params.departmentId = params.departmentId;
          params.designer = params.designer;
          delete params.proposalDepartmentId;
          delete params.createUser;
        }
        await getDesignPage(params).then(res => {
          that.homeLoading = false;
          if (res.code == '00000') {
            that.tableData1 = res.data.records || [];
            that.tableData1.forEach(elem => {
              if (elem.intClsList && elem.intClsList.length > 0) {
                elem.intClsList = elem.intClsList.map(item => {
                  return item < 10 ? '0' + item : item;
                })
              }
            });
            that.homePagination.total = res.data.total;
          }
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
        let propMap = {
          'designCreateTime': 'designCreateTime',
          'assignTime': 'assignTime',
          'designAuditTime': 'designAuditTime',
        }
        this.fieldSort = propMap[column.prop]; //  当前排序的字段
        if (column.order === 'descending') {
          this.sort = 1; // 降序
        } else {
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
        let intCls = []
        this.checkedSmallType.forEach(item => {
          if (item.length > 3) {
            this.chosenGroupIds.push(item.substring(0, 2))
            let obj = {
              dictLabel: item.substring(0, 2) + ' ' + item,
              dictValue: item,
              active: true
            }
            this.setSearchCondition('45types', obj, true, 0, 1);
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
        this.checkedConditionObj.intClsList = intCls;
        this.$nextTick(() => {
          this.getBaseLabelListFn();
          this.homePagination.pageNo = 1;
          this.getList();
        })
      },
      designerStrlnFilterMethod(query) {
        if (query) { //query存在
          this.designerStrlabelNameOpts = this.designerStrlabelNameOptsOld.filter((item) => {
            if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
              return true
            }
          })
        } else {
          this.designerStrlabelNameOpts = this.designerStrlabelNameOptsOld;
        }
      },
      departmentNameStrlnFilterMethod(query) {
        if (query) { //query存在
          this.departmentNameOpts = this.departmentNameOptsOld.filter((item) => {
            if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
              return true
            }
          })
        } else {
          this.departmentNameOpts = this.departmentNameOptsOld;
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
      hideDiyFilterPop(column) {
        this.$set(column, 'showDiyFilter', false)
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
          this.brandStructOpts.forEach(item => {
            this.$set(this.brandStructOptsMap, item.dictValue, item.dictLabel);
          })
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
        let tableDom = this.$refs.tableContent;
        if (tableDom) {
          if (type == 'default') {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 530px)';
            } else {
              tableDom.style.height = 'calc(100vh - 282px)';
            }
          } else if (type == 'init') {
            tableDom.style.height = 'calc(100vh - 368px)';
          } else {
            if (this.screenWidth >= 1575) {
              tableDom.style.height = 'calc(100vh - 368px)';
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
      resetDiyFilterPop(column) {
        if (column.prop == 'proposalNo') {
          this.proposalNoVal = '';
        }
        if (column.prop == 'description') {
          this.handleCloseCon('proposalNo');
          this.descriptionVal = '';
        }
      },
      confirmDiyFilterPop(column) {
        if (column.prop == 'proposalNo') {
          let len = this.proposalNoVal.split('\n').length;
          if (len > 50) {
            this.$message.warning('最多可输入50个申请号');
            return;
          }
          this.setHeaderIpt(column);
        }
        if (column.prop == 'description') {
          if (this.descriptionVal) {
            this.checkedConditionObj.description = this.descriptionVal;
            let obj = {
              dictLabel: '说明：' + this.descriptionVal,
              dictValue: this.descriptionVal
            };
            this.setSearchCondition('description', obj);
          } else {
            this.handleCloseCon('description');
          }
        }
        this.hideDiyFilterPop(column);
      },
      setHeaderIpt(column) {
        this.checkedConditionObj.proposalNo = this.proposalNoVal.split('\n').join(',') || null;
        if (this.proposalNoVal) {
          let vagueArr = this.proposalNoVal.split(/[\n,，]+/).filter(item => item.trim() !== "") || [];
          let obj = {
            dictLabel: vagueArr.length > 2 ? "提案编号:" + vagueArr[0] + ',' + vagueArr[1] + '...' + '共' + vagueArr
              .length + '件' : "提案编号:" + this.proposalNoVal,
            dictValue: this.proposalNoVal
          }
          this.setSearchCondition('proposalNo', obj);
        } else {
          this.handleCloseCon('proposalNo');
        }
      },
      addDesign() {
        this.proposalDesignDialogShow = true
        this.$refs.proposalDesignDialog && this.$refs.proposalDesignDialog.getDesignById()
      },
      updateDesignInfo(row) {
        this.proposalDesignDialogObj = row
        this.proposalDesignDialogShow = true
      },
      goBrandInfo(row) {
        if (this.$refs.allocationDialog) {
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
        if (this.$refs.allocationDialog) {
          this.$refs.allocationDialog.initData()
        }
        this.allocationDialogShow = true
        this.allocationDialogArr = this.idStrList
      },
      changeHeaderSel(evt, column) {
        if (column.prop == 'belongPort') {
          this.checkedConditionObj.belongPort = column.curSelect;
          if (evt == null) {
            this.handleCloseCon('belongPort');
          } else {
            let str = this.belongPortOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {
              dictLabel: `所属端口: ${str}`,
              dictValue: column.curSelect
            }
            this.setSearchCondition('belongPort', obj);
          }
        } else if (column.prop == 'designBoutique') {
          this.checkedConditionObj.designBoutique = evt;
          if (evt == null) {
            this.handleCloseCon('designBoutique');
          } else {
            let str = this.boutiqueStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {
              dictLabel: `精品设计: ${str}`,
              dictValue: column.curSelect
            }
            this.setSearchCondition('designBoutique', obj);
          }
        } else if (column.prop == 'imageStatus') {
          this.checkedConditionObj.imageStatus = evt;
          if (evt == null) {
            this.handleCloseCon('imageStatus');
          } else {
            let str = this.boutiqueStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {
              dictLabel: `图样完成: ${str}`,
              dictValue: column.curSelect
            }
            this.setSearchCondition('imageStatus', obj);
          }
        } else if (column.prop == 'boutiqueStatus') {
          this.checkedConditionObj.boutiqueStatus = evt;
          if (evt == null) {
            this.handleCloseCon('boutiqueStatus');
          } else {
            let str = this.boutiqueStatusOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
            let obj = {
              dictLabel: `精品提案: ${str}`,
              dictValue: column.curSelect
            }
            this.setSearchCondition('boutiqueStatus', obj);
          }
        }
        //  else if (column.prop == 'departmentName') {
        //   this.checkedConditionObj.departmentId = column.curSelect;
        //   if (evt == null) {
        //     this.handleCloseCon('departmentName');
        //   } else {
        //     let str = this.departmentNameOpts.filter(ele => ele.dictValue == column.curSelect)[0].dictLabel;
        //     let obj = {
        //       dictLabel: `提案部门: ${str}`,
        //       dictValue: column.curSelect
        //     }
        //     this.setSearchCondition('departmentName', obj);
        //   }
        // }
      },
      designerConfirmDiyLnPop(column) {
        let dn = this.pageType == 1 ? 'createUserName' : 'designerName'
        let dnId = this.pageType == 1 ? 'createUser' : 'designer'
        if (this.designerStrselLnArr.length == 0) {
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != dn);
          this.checkedConditionObj[dnId] = null
          this.handleCloseCon(dn)
        } else {
          let designerName = [];
          this.designerStrselTmpList.forEach(item => {
            designerName.push(item.dictLabel)
          })
          let desNameLabel = ''
          if(this.pageType == 1){
            desNameLabel = '策划师: '
          }else{
            desNameLabel = '设计师: '
          }
          let obj = {
            dictLabel: `${desNameLabel + designerName.join(',')}`,
            dictValue: this.designerStrselLnArr
          }
          this.setSearchCondition(dn, obj);
          this.checkedConditionObj[dnId] = this.designerStrselLnArr.join(',')
        }
        this.hideDiyFilterPop(column);
      },
      departmentConfirmDiyLnPop(column) {
        let dn = this.pageType == 1 ? 'proposalDepartmentName' : 'departmentName'
        let dnId = this.pageType == 1 ? 'proposalDepartmentId' : 'departmentId'
        if (this.departmentStrselLnArr.length == 0) {
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != dn);
          this.checkedConditionObj[dnId] = null
          this.handleCloseCon(dn)
        } else {
          let departmentName = [];
          this.departmentStrselTmpList.forEach(item => {
            departmentName.push(item.dictLabel)
          })
          let obj = {
            dictLabel: `提案部门: ${departmentName.join(',')}`,
            dictValue: this.departmentStrselLnArr
          }
          this.setSearchCondition(dn, obj);
          this.checkedConditionObj[dnId] = this.departmentStrselLnArr.join(',')
        }
        this.hideDiyFilterPop(column);
      },
      labelConfirmDiyLnPop(column) {
        if (this.checkedConditionArr.length > 0) {
          this.checkedConditionArr = this.checkedConditionArr.filter(ele => ele.type != 'labelNames');
          this.checkedConditionObj.labelNames = []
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
      delLnItem(item, index) {
        this.designerStrselTmpList.splice(index, 1);
        this.designerStrselLnArr.splice(this.designerStrselLnArr.indexOf(item.dictValue), 1);
      },
      departmentdelLnItem(item, index) {
        this.departmentStrselTmpList.splice(index, 1);
        this.departmentStrselLnArr.splice(this.departmentStrselLnArr.indexOf(item.dictValue), 1);
      },
      labelDelLnItem(item, index) {
        this.selTmpList.splice(index, 1);
        this.selLnArr.splice(this.selLnArr.indexOf(item.dictValue), 1);
      },
      labelResetDiyLn() {
        this.selTmpList = []
        this.selLnArr = []
      },
      designerResetDiyLn() {
        this.designerStrselLnArr = [];
      },
      departmentResetDiyLn() {
        this.departmentStrselLnArr = [];
      },
      batchUpload() {
        this.batchUploadDialogShow = true;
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
      showUpdPropBoutDialog() {
        this.updPropBoutDialogShow = true
      },
      async updateDesignBoutique() {
        if (this.updPropBoutVal.length == 0) {
          this.$message.warning('请输入提案编号');
          return
        }
        let proposalNoArr = this.updPropBoutVal.split(/[\n,，]+/).filter(item => item.trim() !== "") || [];
        if (proposalNoArr.length > 50) {
          this.$message.warning('最多可输入50个申请号');
          return
        }
        let params = {
          proposalNo: proposalNoArr.join(','),
          boutiqueStatus: String(this.updPropBoutFlag),
        }
        await updateDesignBoutique(params).then(res => {
          if (res.code == '00000') {
            this.$message.success('操作成功');
            this.updPropBoutDialogShow = false
            this.updPropBoutVal = ''
            this.getList();
          }
        })
      },
      clearMultipleSelection() {
        this.$refs.tableDataRef1.clearSelection();
        this.idStrList = [];
        this.intClsList = [];
      },
      async exportDesign(designStatus) {
        if (this.idStrList.length == 0) {
          this.$message.warning('请选择要操作的数据');
          return
        }
        if (this.idStrList.length > 100) {
          this.$message.warning('最多可导出100条数据');
          return
        }
        let params = {
          idStrList: this.idStrList,
          designStatus: designStatus
        }
        await exportDesign(params).then(res => {
          if (res.code == '00000') {
            // 后端可能直接返回完整地址，只有相对路径才拼前缀
            let fileUrl = res.data.fileUrl.indexOf('http') > -1
              ? res.data.fileUrl
              : 'https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/' + res.data.fileUrl
            window.open(fileUrl, '_blank');
            this.$message.success('导出成功');
          }
        })
      },
      cancelDialog() {
        this.proposalDesignDialogShow = false
        this.allocationDialogShow = false
        this.batchUploadDialogShow = false
        // this.getList()
      },
      submited() {
        this.proposalDesignDialogShow = false //  新增、详情
        this.allocationDialogShow = false // 分配
        this.batchUploadDialogShow = false // 批量上传
        this.clearMultipleSelection() // 清除多选
        this.deletedAllSearchCondition() // 删除搜索条件
      },
      submitedNoDelSearchCon() {
        this.proposalDesignDialogShow = false //  新增、详情
        this.allocationDialogShow = false // 分配
        this.batchUploadDialogShow = false // 批量上传
        this.clearMultipleSelection() // 清除多选
        this.getList();
      },
      belongPorFilterMethod(query) {
        if (query) { //query存在
          this.belongPortOpts = this.belongPortListOld.filter((item) => {
            if (!!~item.dictLabel.indexOf(query) || !!~item.dictLabel.toUpperCase().indexOf(query.toUpperCase())) {
              return true
            }
          })
        } else {
          this.belongPortOpts = this.belongPortListOld;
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
    }
  };
</script>


<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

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
        // max-height: 36px;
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
    height: calc(100vh - 356px);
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
        width: 82px;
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
    width: 890px !important;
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
      height: 32px;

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
        padding: 0 10px !important;
        min-width: 80px;
        height: 32px;
        line-height: 30px;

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
    min-height: 370px;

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

  .labelNamesFooter {
    width: 100%;
    position: absolute;
    display: flex;
    bottom: 0;
    justify-content: space-evenly !important;
    box-sizing: border-box;
  }

  .el-dialog__body {
    padding-top: 20px;
  }

  .batchUploadDialog {
    .el-dialog__body {
      padding-top: 16px;
    }
  }

  .proposalDesignDialog {
    .el-dialog__body {
      padding: 0;
    }

    .el-dialog__header {
      padding: 10px 20px !important;

      .el-dialog__close {
        display: none;
      }
    }
  }

  .updateDesignBoutique {
    display: flex;
    box-sizing: border-box;
    padding-bottom: 20px;

    .UPBLeft {
      width: 80px;
      margin-right: 12px;

      .UPBLImg {
        display: inline-block;
        width: 14px;
        height: 14px;
        position: relative;
        top: 2px;
      }

      .setBoutique,
      .unsetBoutique {
        width: 80px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        background: #FAFAFA;
        border-radius: 2px;
        border: 1px solid #E4E4E4;
        cursor: pointer;
        font-size: 12px;
        color: #666666;
      }

      .setBoutique {
        margin-bottom: 12px;

        .UPBLImg {
          background: url('@/assets/images/common/addD.png');
          background-size: 14px 14px;
        }
      }

      .unsetBoutique {
        .UPBLImg {
          background: url('@/assets/images/common/decA.png');
          background-size: 14px 14px;
        }
      }

      .active {
        border: 1px solid #FF7200;
        background: rgba(255, 114, 0, 0.1);
        color: #FF7200;

        &.setBoutique {
          .UPBLImg {
            background: url('@/assets/images/common/addE.png');
            background-size: 14px 14px;
          }
        }

        &.unsetBoutique {
          .UPBLImg {
            background: url('@/assets/images/common/dec.png');
            background-size: 14px 14px;
          }
        }
      }
    }

    .UPBRight {
      flex: 1;

      .updPropBoutVal {
        font-size: 12px;
        color: #999999;
        line-height: 14px;
      }
    }
  }

  .el-dialog__header {
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
  }
</style>