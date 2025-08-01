<template>
  <div v-loading="homeLoading" class="consultMag">
    <div class="scw">
    <div v-if="isOpen" class="searchCondition openSc" ref="searchContent">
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

          <div class="prependSelect intClsWra" style="margin-bottom: 6px;">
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
              <span slot="reference" class="brandType" @click="intClsPopoverVisible = true, checkedSmallType = checkedConditionObj.intCls " :title="checkedConditionObj.intCls.length ? checkedConditionObj.intCls.join(',') : ''">
                {{ checkedConditionObj.intCls.length ? checkedConditionObj.intCls.join(',') : '请选择' }}
                <i :class="checkedConditionObj.intCls.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>

          <div class="checkboxWra">
            <el-checkbox v-model="checkedConditionObj.isFollow" class="followCheck" @change="changeCondition('isFollow')">今日待跟进</el-checkbox>
          </div>
          <div class="mainSearchBtn" @click="handleSearch()">
            <img src="@/assets/images/trademarkWarehouse/icon-search-white.png" class="searchBtn" alt="" /> 搜索
          </div>

          <div class="slide">
            <el-tooltip class="item" effect="light" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()" :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')" alt="" />
            </el-tooltip>
          </div>
        </div>
        <div class="mainCondition">
          <div class="prependSelect">
            <span class="label">咨询阶段</span>
            <el-select v-model="checkedConditionObj.consultStage" @change="changeCondition('consultStage')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in consultStatusOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">来源</span>
            <el-select v-model="checkedConditionObj.source" @change="changeCondition('source')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in contactSourceOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">主体性质</span>
            <el-select v-model="checkedConditionObj.property" @change="changeCondition('property')" placeholder="请选择" size="small" class="selectWra">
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
                  <div class="confirmBtn" @click="changeCondition('department')">确 认</div>
                </div>
              </div>
              <span slot="reference" class="brandType" @click="departPopoverVisible = true, checkedDepart = checkedConditionObj.belongDepartmentIds">
                {{ checkedConditionObj.belongDepartmentIds.length ? `已选 ${checkedConditionObj.belongDepartmentIds.length} 个` : '请选择' }}
                <i :class="checkedConditionObj.belongDepartmentIds.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>


          <div class="prependSelect">
            <span class="label">购买意向</span>
            <el-select v-model="checkedConditionObj.buyIdea" @change="changeCondition('buyIdea')" placeholder="请选择" size="small" class="selectWra">
              <el-option v-for="item in purchaseIntentionOpts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">业务员</span>
            <el-select v-model="checkedConditionObj.businessId" @change="changeCondition('businessId')" placeholder="请选择" size="small" style="width: 130px;" class="selectWra">
              <el-option v-for="item in salesmanList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="searchCondition clsSc" ref="searchContent">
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
              <span slot="reference" class="brandType" @click="intClsPopoverVisible = true, checkedSmallType = checkedConditionObj.intCls " :title="checkedConditionObj.intCls.length ? checkedConditionObj.intCls.join(',') : ''">
                {{ checkedConditionObj.intCls.length ? checkedConditionObj.intCls.join(',') : '请选择' }}
                <i :class="checkedConditionObj.intCls.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>

          <div class="checkboxWra">
            <el-checkbox v-model="checkedConditionObj.isFollow" class="followCheck" @change="changeCondition('isFollow')">今日待跟进</el-checkbox>
          </div>

          <div class="slide">
            <el-tooltip class="item" effect="light" :content="isOpen?'收起':'展开'" placement="bottom">
              <img style="width: 15px;cursor: pointer;" @click="toggleOpen()" :src="isOpen ? require('@/assets/images/trademarkWarehouse/icon-shouqi.png') : require('@/assets/images/trademarkWarehouse/icon-zhankai.png')" alt="" />
            </el-tooltip>
          </div>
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
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_export')" size="small" class="plainBtn" @click="showBatchExportDia()">导出咨询</el-button>
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_contract_create')" size="small" class="plainBtn" @click="generateContract()">生成合同</el-button>
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_add')" size="small" class="mainBtn" @click="showConsultAddDia()">
              <span class="con"><img src="@/assets/images/tradeMarkSales/icon-add-fff.png" alt="" style="width: 12px;margin-right: 4px;" /> 录入咨询</span>
            </el-button>
          </div>
        </div>
        <div class="tableContentWrapper" ref="tableContent">
          <el-table :data="tableData1" ref="tableDataRef1" width="100%" height="inherit" highlight-current-row
            @selection-change="handleSelectionChange1">
            <el-table-column type="selection" width="50" align="center"></el-table-column>
            <el-table-column prop="consultTime" label="咨询时间" min-width="13%">
              <template slot-scope="scope">
                <p class="ellipsis" :title="scope.row.consultTime">{{ scope.row.consultTime }}</p>
                <span v-if="scope.row.followState==1" class="dgjStatus">待跟进</span>
                <span v-if="scope.row.followState==2" class="ygjStatus">已跟进</span>
              </template>
            </el-table-column>
            <el-table-column prop="brandInfo" label="咨询商标" min-width="11%" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <p class="ellipsis">{{ scope.row.intCls }}类 - {{ scope.row.tmName }} - {{ scope.row.regNo }}</p>
                <p class="setTag" @click="setTag(scope.row)"><img src="@/assets/images/tradeMarkSales/icon-tag.png" alt="" />标签</p>
              </template>
            </el-table-column>
            <el-table-column prop="consultInfo" label="咨询公司" min-width="10%">
              <template slot-scope="scope">
                <div class="consultInfo">
                  <div class="ellipsis" :title="scope.row.consultCompany">{{ scope.row.consultCompany }}</div>
                  <div class="tagInfo">
                    <span v-if="scope.row.companyFlag" class="companyFlag" :title="scope.row.companyFlag">{{ scope.row.companyFlag }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="consultCus" label="咨询客户" min-width="15%">
              <template slot-scope="scope">
                <div v-if="scope.row.isOtherNormalUser == 0 || rolePermissionList.some(obj=>obj.code=='brand_sell_consult_customer')">
                  <div class="consultInfo">
                    <div class="tagInfo">
                      <el-tooltip class="item" effect="light" placement="right">
                        <div slot="content">
                          <div class="contactsInfo">
                            <div class="infoLine">
                              <div class="contactsInfo-title">联系人：</div>
                              <div class="contactsInfo-content">{{scope.row.consultName}}</div>
                            </div>
                            <div class="infoLine">
                              <div class="contactsInfo-title">{{ scope.row.sourceName }}：</div>
                              <div class="contactsInfo-content">{{ scope.row.contactMethod }}</div>
                            </div>
                            <div class="infoLine">
                              <div class="contactsInfo-title">咨询内容：</div>
                              <div class="contactsInfo-content">{{scope.row.consultContent}}</div>
                            </div>
                          </div>
                        </div>
                        <div class="custom-div consultName">{{ scope.row.consultName }}</div>
                      </el-tooltip>
                    </div>
                    <div style="line-height: 20px;">{{ scope.row.sourceName }}：{{ scope.row.contactMethod }}</div>
                  </div>
                </div>
                <div v-else>--</div>
              </template>
            </el-table-column>
            <el-table-column prop="propertyName" label="主体性质" min-width="8%">
              <template slot-scope="scope">
                <span>{{ scope.row.propertyName ? scope.row.propertyName : '--' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="consultStageName" label="咨询阶段" min-width="9%">
              <template slot-scope="scope">
                <span>{{ scope.row.consultStageName }}</span>
                <span v-if="scope.row.consultDay > 0"> - {{ scope.row.consultDay }} 天</span>
              </template>
            </el-table-column>
            <el-table-column prop="offerPrice" label="报价(元)" min-width="10%">
              <template slot-scope="scope">
                <span>{{ scope.row.offerPrice ? '￥' +scope.row.offerPrice / 100 : '--' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="buyIdeaName" label="购买意向" min-width="8%">
              <template slot-scope="scope">
                <span>{{ scope.row.buyIdeaName ? scope.row.buyIdeaName : '--' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="userName" label="业务员" min-width="8%">
              <template slot-scope="scope">
                <p class="ellipsis" :title="scope.row.userName">{{ scope.row.userName }}</p>
              </template>
            </el-table-column>
            <el-table-column prop="brandInfo" label="最新跟进" min-width="12%">
              <template slot-scope="scope">
                <template v-if="scope.row.isOtherNormalUser == 1 || scope.row.followPlanList.length == 0 && scope.row.followFeedbackList.length == 0">--</template>
                <div v-else class="flex">
                  <el-tooltip class="item" effect="light" trigger="click" placement="bottom">
                    <div slot="content">
                      <div class="consultPlanWra">
                        <div class="consultPlanTitle">最新跟进：</div>
                        <div class="consultPlanItem" v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0">
                          <div class="plWra">计划</div>
                          <div class="followTime">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                          <div class="spe">
                            <div class="cir"></div>
                            <div class="vLine"></div>
                          </div>
                          <div class="followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                        </div>
                        <template v-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0">
                          <div class="consultPlanItem" v-for="(item, index) in scope.row.followFeedbackList.slice(0, 3)" :key="index">
                            <div class="plWraEmp">&nbsp;&nbsp;</div>
                            <div class="followTime">{{ item.followTime.split(' ')[0] }}</div>
                            <div class="spe">
                              <div class="cir"></div>
                              <div class="vLine"></div>
                            </div>
                            <div class="followContent" :title="item.followContent">{{ item.followContent || '--' }}</div>
                          </div>
                        </template>
                      </div>
                    </div>
                    <div v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0" class="custom-div consultPlan">
                      <div class="pl">
                        <div class="line1">[计划]</div>
                        <div class="line1 ellipsis" :title="scope.row.followPlanList[0].followTime.split(' ')[0]">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                        <div class="line2 ellipsis" v-if="scope.row.followPlanList[0].followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                      </div>
                      <div class="consultPlanMore"></div>
                    </div>
                    <div v-else-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0" class="custom-div consultPlan">
                      <div class="pr">
                        <div class="line1 ellipsis" :title="scope.row.followFeedbackList[0].followTime.split(' ')[0]">{{ scope.row.followFeedbackList[0].followTime.split(' ')[0] }}</div>
                        <div class="line2 ellipsis" v-if="scope.row.followFeedbackList[0].followContent" :title="scope.row.followFeedbackList[0].followContent">{{ scope.row.followFeedbackList[0].followContent || '--' }}</div>
                      </div>
                      <div class="consultPlanMore"></div>
                    </div>
                  </el-tooltip>
                </div>

              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template slot-scope="scope">
                <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_feedback')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="normalPlainBtn" @click="showFeedbackDia(scope.row)">跟进反馈</span>
                <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_detail')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="defaultPlainBtn" @click="viewDetail(scope.row)">查看详情</span>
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
      <div v-if="activeTab!='all'" class="tabContentWrapper">
        <div class="tabContentLeft">
          <div class="toolBarTab">
            <span v-for="(item, index) in tabList" :key="index" :class="{ activeTab: activeTab == item.type }" class="tabItem" @click="changeTab(item)">{{ item.name }}</span>
          </div>
          <div class="tabContentMiddle" ref="tabContentMiddle">
            <div v-if="leftTableList && leftTableList.length > 0">
              <div v-if="activeTab=='brand'">
                <div v-for="(brandInfo, index) in leftTableList" :key="index" class="brandItem" :class="{ actBrandItem: actBrandItem == brandInfo.regNo+'_'+brandInfo.intCls }" @click="handleBrand(brandInfo)">
                  <div class="topLine">
                    <div class="topLineL">

                      <el-tooltip class="item" effect="dark" :content="`${brandInfo.intCls} - ${brandInfo.tmName} - ${brandInfo.regNo}`" placement="top-start">
                        <div class="tmName">{{ brandInfo.intCls }} - {{ brandInfo.tmName }} - {{ brandInfo.regNo }}</div>
                      </el-tooltip>
                    </div>
                    <div class="topLineR">
                      <span v-if="brandInfo.followSign==1" class="gen">跟</span>
                      <template v-if="brandInfo.sellStatus">
                        <span v-if="brandInfo.sellStatus=='预留'" class="ylStatus">预留</span>
                        <span v-else-if="brandInfo.sellStatus=='已定'" class="ydStatus">已定</span>
                        <span v-else-if="brandInfo.sellStatus=='在售'" class="zsStatus">在售</span>
                        <span v-else class="oStatus">{{ brandInfo.sellStatus }}</span>
                      </template>
                    </div>
                  </div>
                  <p class="setTag" style="margin-bottom: 10px;" @click="setTag(brandInfo)"><img src="@/assets/images/tradeMarkSales/icon-tag.png" alt="" />标签</p>
                  <div class="btmLine">
                    <div class="c666">{{ brandInfo.sellPrice ? '￥ '+ brandInfo.sellPrice / 100 : '--'}}</div>
                    <div class="c999 csTime" :title="brandInfo.consultTime">{{ brandInfo.consultTime }}</div>
                  </div>
                </div>
              </div>
              <div v-if="activeTab=='customer'">
                <div v-for="(brandInfo, index) in leftTableList" :key="index" class="brandItem" :class="{ actBrandItem: actBrandItem == brandInfo.consultCompany }" @click="handleBrand(brandInfo)">
                  <div class="topLine">
                    <div class="topLineL ell" :title="brandInfo.consultCompany">{{ brandInfo.consultCompany }}</div>
                  </div>
                  <div class="mdLine">
                    <span v-if="brandInfo.applicantType=='1'" class="qyStatus">企业</span>
                    <span v-if="brandInfo.applicantType=='2'" class="grStatus">个人</span>
                    <span v-if="brandInfo.propertyName" class="propertyName">{{ brandInfo.propertyName }}</span>
                    <span v-if="brandInfo.followSign==1" class="gen">跟</span>
                    <img v-if="brandInfo.newCustomerState==1" src="@/assets/images/tradeMarkSales/newTag.png" alt="" class="newTag" />
                  </div>
                  <div class="btmLine">
                    <div class="c999">{{ brandInfo.lastFollowDayName}}</div>
                    <div class="c999 csbTime" :title="brandInfo.consultTime">{{ brandInfo.consultTime }}</div>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="leftEmpty">
              <img src="@/assets/images/tradeMarkSales/leftEmpty.png" alt="" />
            </div>
          </div>
          <div class="tabContentFoot">
            <g-pagination user-layout="prev,next,total" :query-params="tabPagination" @handlePaginationChange="handleTabPaginationChange"></g-pagination>
          </div>
        </div>
        <div class="tabContentRight">
          <div class="toolBarRightWra">
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_export')" size="small" class="plainBtn" @click="showBatchExportDia()">导出咨询</el-button>
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_contract_create')" size="small" class="plainBtn" @click="generateContract()">生成合同</el-button>
            <el-button v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_add')" size="small" class="mainBtn" @click="showConsultAddDia()">
              <span class="con"><img src="@/assets/images/tradeMarkSales/icon-add-fff.png" alt="" style="width: 12px;margin-right: 4px;" /> 录入咨询</span>
            </el-button>
          </div>
          <div class="tabTableContentWrapper" ref="tabTableContent">
            <el-table v-if="activeTab=='brand'" :data="tableData2" ref="tableDataRef2" width="100%" height="100%" highlight-current-row
              @selection-change="handleSelectionChange2">
              <el-table-column type="selection" width="50" align="center"></el-table-column>
              <el-table-column prop="consultTime" label="咨询时间" min-width="16%">
                <template slot-scope="scope">
                  <p class="ellipsis" :title="scope.row.consultTime">{{ scope.row.consultTime }}</p>
                  <span v-if="scope.row.followState==1" class="dgjStatus">待跟进</span>
                  <span v-if="scope.row.followState==2" class="ygjStatus">已跟进</span>
                </template>
              </el-table-column>
              <el-table-column prop="consultInfo" label="咨询公司" min-width="10%">
                <template slot-scope="scope">
                  <div class="consultInfo">
                    <div class="ellipsis" :title="scope.row.consultCompany">{{ scope.row.consultCompany }}</div>
                    <div class="tagInfo">
                      <span v-if="scope.row.companyFlag" class="companyFlag" :title="scope.row.companyFlag">{{ scope.row.companyFlag }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="consultCus" label="咨询客户" min-width="15%">
                <template slot-scope="scope">
                  <div v-if="scope.row.isOtherNormalUser == 0 || rolePermissionList.some(obj=>obj.code=='brand_sell_consult_customer')">
                    <div class="consultInfo">
                      <div class="tagInfo">
                        <el-tooltip class="item" effect="light" placement="right">
                          <div slot="content">
                            <div class="contactsInfo">
                              <div class="infoLine">
                                <div class="contactsInfo-title">联系人：</div>
                                <div class="contactsInfo-content">{{scope.row.consultName}}</div>
                              </div>
                              <div class="infoLine">
                                <div class="contactsInfo-title">{{ scope.row.sourceName }}：</div>
                                <div class="contactsInfo-content">{{ scope.row.contactMethod }}</div>
                              </div>
                              <div class="infoLine">
                                <div class="contactsInfo-title">咨询内容：</div>
                                <div class="contactsInfo-content">{{scope.row.consultContent}}</div>
                              </div>
                            </div>
                          </div>
                          <div class="custom-div consultName">{{ scope.row.consultName }}</div>
                        </el-tooltip>
                      </div>
                      <div style="line-height: 20px;">{{ scope.row.sourceName }}：{{ scope.row.contactMethod }}</div>
                    </div>
                  </div>
                  <div v-else>--</div>
                </template>
              </el-table-column>
              <el-table-column prop="propertyName" label="主体性质" min-width="8%">
                <template slot-scope="scope">
                  <span>{{ scope.row.propertyName ? scope.row.propertyName : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="consultStageName" label="咨询阶段" min-width="9%">
                <template slot-scope="scope">
                  <span>{{ scope.row.consultStageName }}</span>
                  <span v-if="scope.row.consultDay > 0"> - {{ scope.row.consultDay }} 天</span>
                </template>
              </el-table-column>
              <el-table-column prop="offerPrice" label="报价(元)" min-width="10%">
                <template slot-scope="scope">
                  <span>{{ scope.row.offerPrice ? '￥' +scope.row.offerPrice / 100 : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="buyIdeaName" label="购买意向" min-width="10%">
                <template slot-scope="scope">
                  <span>{{ scope.row.buyIdeaName ? scope.row.buyIdeaName : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="brandInfo" label="最新跟进" min-width="16%">
                <template slot-scope="scope">
                  <template v-if="scope.row.isOtherNormalUser == 1 || scope.row.followPlanList.length == 0 && scope.row.followFeedbackList.length == 0">--</template>
                  <div v-else class="flex">
                    <el-tooltip class="item" effect="light" trigger="click" placement="bottom">
                      <div slot="content">
                        <div class="consultPlanWra">
                          <div class="consultPlanTitle">最新跟进：</div>
                          <div class="consultPlanItem" v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0">
                            <div class="plWra">计划</div>
                            <div class="followTime">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                            <div class="spe">
                              <div class="cir"></div>
                              <div class="vLine"></div>
                            </div>
                            <div class="followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                          </div>
                          <template v-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0">
                            <div class="consultPlanItem" v-for="(item, index) in scope.row.followFeedbackList.slice(0, 3)" :key="index">
                              <div class="plWraEmp">&nbsp;&nbsp;</div>
                              <div class="followTime">{{ item.followTime.split(' ')[0] }}</div>
                              <div class="spe">
                                <div class="cir"></div>
                                <div class="vLine"></div>
                              </div>
                              <div class="followContent" :title="item.followContent">{{ item.followContent || '--' }}</div>
                            </div>
                          </template>
                        </div>
                      </div>
                      <div v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0" class="custom-div consultPlan">
                        <div class="pl">
                          <div class="line1">[计划]</div>
                          <div class="line1 ellipsis" :title="scope.row.followPlanList[0].followTime.split(' ')[0]">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                          <div class="line2 ellipsis" v-if="scope.row.followPlanList[0].followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                        </div>
                        <div class="consultPlanMore"></div>
                      </div>
                      <div v-else-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0" class="custom-div consultPlan">
                        <div class="pr">
                          <div class="line1 ellipsis" :title="scope.row.followFeedbackList[0].followTime.split(' ')[0]">{{ scope.row.followFeedbackList[0].followTime.split(' ')[0] }}</div>
                          <div class="line2 ellipsis" v-if="scope.row.followFeedbackList[0].followContent" :title="scope.row.followFeedbackList[0].followContent">{{ scope.row.followFeedbackList[0].followContent || '--' }}</div>
                        </div>
                        <div class="consultPlanMore"></div>
                      </div>
                    </el-tooltip>
                  </div>

                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" align="center">
                <template slot-scope="scope">
                  <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_feedback')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="normalPlainBtn" @click="showFeedbackDia(scope.row)">跟进反馈</span>
                  <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_detail')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="defaultPlainBtn" @click="viewDetail(scope.row)">查看详情</span>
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

            <el-table v-if="activeTab=='customer'" :data="tableData2" ref="tableDataRef2" width="100%" height="100%" highlight-current-row
              @selection-change="handleSelectionChange2">
              <el-table-column type="selection" width="50" align="center"></el-table-column>
              <el-table-column prop="consultTime" label="咨询时间" min-width="14%">
                <template slot-scope="scope">
                  <p class="ellipsis" :title="scope.row.consultTime">{{ scope.row.consultTime }}</p>
                  <span v-if="scope.row.followState==1" class="dgjStatus">待跟进</span>
                  <span v-if="scope.row.followState==2" class="ygjStatus">已跟进</span>
                </template>
              </el-table-column>
              <el-table-column prop="brandInfo" label="咨询商标" min-width="10%" :show-overflow-tooltip="true">
                <template slot-scope="scope">
                  <p class="ellipsis">{{ scope.row.tmName }} - {{ scope.row.regNo }}</p>
                  <p class="setTag" @click="setTag(scope.row)"><img src="@/assets/images/tradeMarkSales/icon-tag.png" alt="" />标签</p>
                </template>
              </el-table-column>
              <el-table-column prop="brandInfo" label="商标类别" min-width="8%">
                <template slot-scope="scope">
                  <p class="ellipsis" :title="scope.row.intClsName">{{ scope.row.intClsName }} </p>
                </template>
              </el-table-column>
              <el-table-column prop="consultInfo" label="咨询公司" min-width="10%">
                <template slot-scope="scope">
                  <div class="consultInfo">
                    <div class="ellipsis" :title="scope.row.consultCompany">{{ scope.row.consultCompany }}</div>
                    <div class="tagInfo">
                      <span v-if="scope.row.companyFlag" class="companyFlag" :title="scope.row.companyFlag">{{ scope.row.companyFlag }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="consultCus" label="咨询客户" min-width="15%">
                <template slot-scope="scope">
                  <div v-if="scope.row.isOtherNormalUser == 0 || rolePermissionList.some(obj=>obj.code=='brand_sell_consult_customer')">
                    <div class="consultInfo">
                      <div class="tagInfo">
                        <el-tooltip class="item" effect="light" placement="right">
                          <div slot="content">
                            <div class="contactsInfo">
                              <div class="infoLine">
                                <div class="contactsInfo-title">联系人：</div>
                                <div class="contactsInfo-content">{{scope.row.consultName}}</div>
                              </div>
                              <div class="infoLine">
                                <div class="contactsInfo-title">{{ scope.row.sourceName }}：</div>
                                <div class="contactsInfo-content">{{ scope.row.contactMethod }}</div>
                              </div>
                              <div class="infoLine">
                                <div class="contactsInfo-title">咨询内容：</div>
                                <div class="contactsInfo-content">{{scope.row.consultContent}}</div>
                              </div>
                            </div>
                          </div>
                          <div class="custom-div consultName">{{ scope.row.consultName }}</div>
                        </el-tooltip>
                      </div>
                      <div style="line-height: 20px;">{{ scope.row.sourceName }}：{{ scope.row.contactMethod }}</div>
                    </div>
                  </div>
                  <div v-else>--</div>
                </template>
              </el-table-column>
              <el-table-column prop="consultStageName" label="咨询阶段" min-width="9%">
                <template slot-scope="scope">
                  <span>{{ scope.row.consultStageName }}</span>
                  <span v-if="scope.row.consultDay > 0"> - {{ scope.row.consultDay }} 天</span>
                </template>
              </el-table-column>
              <el-table-column prop="offerPrice" label="报价(元)" min-width="10%">
                <template slot-scope="scope">
                  <span>{{ scope.row.offerPrice ? '￥' +scope.row.offerPrice / 100 : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="sellPrice" label="定价(元)" min-width="10%">
                <template slot-scope="scope">
                  <span>{{ scope.row.sellPrice ? '￥' +scope.row.sellPrice / 100 : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="buyIdeaName" label="购买意向" min-width="8%">
                <template slot-scope="scope">
                  <span>{{ scope.row.buyIdeaName ? scope.row.buyIdeaName : '--' }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="brandInfo" label="最新跟进" min-width="12%">
                <template slot-scope="scope">
                  <template v-if="scope.row.isOtherNormalUser == 1 || scope.row.followPlanList.length == 0 && scope.row.followFeedbackList.length == 0">--</template>
                  <div v-else class="flex">
                    <el-tooltip class="item" effect="light" trigger="click" placement="bottom">
                      <div slot="content">
                        <div class="consultPlanWra">
                          <div class="consultPlanTitle">最新跟进：</div>
                          <div class="consultPlanItem" v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0">
                            <div class="plWra">计划</div>
                            <div class="followTime">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                            <div class="spe">
                              <div class="cir"></div>
                              <div class="vLine"></div>
                            </div>
                            <div class="followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                          </div>
                          <template v-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0">
                            <div class="consultPlanItem" v-for="(item, index) in scope.row.followFeedbackList.slice(0, 3)" :key="index">
                              <div class="plWraEmp">&nbsp;&nbsp;</div>
                              <div class="followTime">{{ item.followTime.split(' ')[0] }}</div>
                              <div class="spe">
                                <div class="cir"></div>
                                <div class="vLine"></div>
                              </div>
                              <div class="followContent" :title="item.followContent">{{ item.followContent || '--' }}</div>
                            </div>
                          </template>
                        </div>
                      </div>
                      <div v-if="scope.row.followPlanList && scope.row.followPlanList.length > 0" class="custom-div consultPlan">
                        <div class="pl">
                          <div class="line1">[计划]</div>
                          <div class="line1 ellipsis" :title="scope.row.followPlanList[0].followTime.split(' ')[0]">{{ scope.row.followPlanList[0].followTime.split(' ')[0] }}</div>
                          <div class="line2 ellipsis" v-if="scope.row.followPlanList[0].followContent" :title="scope.row.followPlanList[0].followContent">{{ scope.row.followPlanList[0].followContent || '--' }}</div>
                        </div>
                        <div class="consultPlanMore"></div>
                      </div>
                      <div v-else-if="scope.row.followFeedbackList && scope.row.followFeedbackList.length > 0" class="custom-div consultPlan">
                        <div class="pr">
                          <div class="line1 ellipsis" :title="scope.row.followFeedbackList[0].followTime.split(' ')[0]">{{ scope.row.followFeedbackList[0].followTime.split(' ')[0] }}</div>
                          <div class="line2 ellipsis" v-if="scope.row.followFeedbackList[0].followContent" :title="scope.row.followFeedbackList[0].followContent">{{ scope.row.followFeedbackList[0].followContent || '--' }}</div>
                        </div>
                        <div class="consultPlanMore"></div>
                      </div>
                    </el-tooltip>
                  </div>

                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" align="center">
                <template slot-scope="scope">
                  <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_feedback')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="normalPlainBtn" @click="showFeedbackDia(scope.row)">跟进反馈</span>
                  <span v-if="rolePermissionList.some(obj=>obj.code=='brand_sell_consult_detail')" :class="{disabledBtn: scope.row.isOtherNormalUser == 1}" class="defaultPlainBtn" @click="viewDetail(scope.row)">查看详情</span>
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

          <div class="tabContentPaginationWra">
            <div class="pageFooter">
              <div><div v-show="multipleSelection2.length > 0" class="selTot">已选<span> {{multipleSelection2.length}} </span>条记录</div></div>
              <g-pagination :query-params="homePagination" @handlePaginationChange="handleTablePaginationChange"></g-pagination>
            </div>
          </div>
        </div>
      </div>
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
        <div class="line1"><span>{{ dgjTotal }}</span>条</div>
        <div class="line2">商标咨询</div>
        <div class="ljck" @click="handleDgj(1)">立即查看</div>
        <div class="wdzs" @click="handleDgj(2)">晚点再说</div>
      </div>
    </el-dialog>

    <batch-export-dia :show-visible="showBatchExportDiaVisible" :id-str-list="idStrList" @closeDialog="closeDialog" ></batch-export-dia>
    <consult-edit-dia :show-visible="showConsultEditDia" :id-str="idStr" :batch-no="batchNo" @closeDialog="closeDialog" @updateSuccess="refreshConsultList"></consult-edit-dia>

    <el-dialog :visible.sync="consRecEntryShow" class="consRecEntryShow" width="1200px" title="录入咨询记录" :show-close="true"
      :append-to-body="false" :close-on-click-modal="true">
      <consRec-entry v-if="consRecEntryShow" @closeDialog="closeDialog" @updateSuccess="refreshConsultList" :loginUserName="loginUserName"></consRec-entry>
    </el-dialog>

    <el-dialog
      :visible.sync="showWarnDiaVisible"
      width="380px"
      top="25vh"
      :show-close="false"
      :append-to-body="false"
      :close-on-click-modal="false"
      class="warnDialog"
    >
      <div class="diaWra">
        <div class="line1"><img src="@/assets/images/tradeMarkSales/icon-warn-st.png" alt="" /> 操作提示</div>
        <div class="line2">{{ tipText }}</div>
        <div class="foot">
          <span v-if="hasNext" class="norBtn" @click="handleSaveContractTmpDia()">确认</span>
          <span class="optBtn" @click="handleCloseContractTmpDia()">{{ hasNext ? '取消' : '关闭' }}</span>
        </div>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="trademarkTagShow" class="trademarkTag" width="500px" title="商标标签" :show-close="true"
      :append-to-body="false" :close-on-click-modal="true" @close="resetTTPage">
      <trademarkTag ref="trademarkTag" :trademarkTagObj="trademarkTagObj" :pageType="'consultMag'" @refreshConsultList="refreshTTConsultList"></trademarkTag>
    </el-dialog>
  </div>
</template>
<script>
import base from '@/utils/js/base';
import * as type from "@/store/mutation-types";
import GPagination from '@/components/g-pagination';
import trademarkTag from '@/components/trademarkTag';
import BatchExportDia from './components/batchExportDia';
import ConsultEditDia from './components/consultEditDia';
import consRecEntry from './consRecEntry';
import { intClsList, groupsData } from '../../constant'
import { mapState } from 'vuex';
import { sysDict, addRedisData } from '@/apis/common/common';
import { getDepartmentTreeByUserId, getDataPermissionUserList, getConsultByAllPageList, getConsultByBrandPageList, getConsultByCustomerPageList, } from '@/apis/trademarkSales/consultMag';
import { createContract  } from '@/apis/trademarkSales/contractMag';
export default {
  components: {
    GPagination,
    BatchExportDia,
    ConsultEditDia,
    consRecEntry,
    trademarkTag,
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
      loginUserName:'',
      consRecEntryShow: false,
      homeLoading: false,
      homePagination: {
        pageSize: 100,
        pageNo: 1,
        total: 0
      },
      tabPagination: {
        pageSize: 20,
        pageNo: 1,
        total: 0
      },
      isOpen: true,

      checkedConditionObj: {
        consultBrand: null,
        consultCompany: null,
        consultName: null,
        contactMethod: null,

        // 咨询起止
        consultStartTime: null,
        consultEndTime: null,

        intCls: [],

        isFollow: false,

        consultStage: null,
        source: null,
        property: null,

        belongDepartmentIds: [],

        buyIdea: null,
        businessId: null,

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


      regNoKeyword: '',
      intClsKeyword: '',
      companyKeyword: '',

      multipleSelection2: [],
      actBrandItem: '',
      leftTableList: [],
      tableData2: [],


      dgjDiaVisible: false,
      dgjTotal: 0,


      showBatchExportDiaVisible: false,
      idStrList: [],

      showConsultEditDia: false,
      idStr: '',
      batchNo: '',


      tipText: '',
      showWarnDiaVisible: false,
      hasNext: false,
      consultCompany: '',
      genCrtList: [],
      trademarkTagShow:false,
      trademarkTagObj:{},
    };
  },
  created() {},
  mounted() {
    this.intClsListCy = intClsList;
    // this.checkedConditionObj.businessId = this.warehouseLoginInfoOffice.userId;
    this.querySearchCondition();
    this.getDepartmentList();
    this.getSalesmanList();
    // this.getAllList();

    this.activeTab = this.$route.query.activeTab || 'all';
    if (this.activeTab != 'all') {
      this.$nextTick(() => {
        this.setTabTableHeight('init');
      })
    } else {
      this.getDgjTotal();
      this.$nextTick(() => {
        this.setTableHeight('init');
      })
    }
    this.refreshConsultList();
  },
  methods: {
    toggleOpen(){
      this.isOpen = !this.isOpen;
      if(this.isOpen){
        this.setTableHeight('init');
        this.setTabTableHeight('init');
        // this.setSearchContentHeight(107);
      } else {
        this.setTableHeight();
        this.setTabTableHeight();
        // this.setSearchContentHeight(56);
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
          tableDom.style.height = 'calc(100vh - 275px)';
        } else {
          tableDom.style.height = 'calc(100vh - 235px)';
        }
        this.$nextTick(() => {
          this.$refs.tableDataRef1.doLayout();
        });
      }
    },
    setTabTableHeight(type){
      let tabContentMiddle = this.$refs.tabContentMiddle;
      let tabTableContent = this.$refs.tabTableContent;
      if (tabContentMiddle) {
        if(type == 'init'){
          tabContentMiddle.style.height = 'calc(100vh - 295px)';
        } else {
          tabContentMiddle.style.height = 'calc(100vh - 260px)';
        }
      }
      if (tabTableContent) {
        if(type == 'init'){
          tabTableContent.style.height = 'calc(100vh - 295px)';
        } else {
          tabTableContent.style.height = 'calc(100vh - 250px)';
        }
        this.$nextTick(() => {
          this.$refs.tableDataRef2.doLayout();
        });
      }
    },
    handleSearch(){
      this.handleSelIpt();
      this.refreshConsultList();
    },
    refreshConsultList(){
      this.multipleSelection1 = [];
      this.tableData1 = [];
      this.multipleSelection2 = [];
      this.actBrandItem = '';
      this.leftTableList = [];
      this.tableData2 = [];
      this.homePagination.pageNo = 1;
      this.tabPagination.pageNo = 1;
      this.regNoKeyword = '';
      this.intClsKeyword = '';
      this.companyKeyword = '';
      this.idStrList = [];

      if(this.activeTab == 'all'){
        this.getAllList();
      } else if(this.activeTab == 'brand'){
        this.getConsultByBrand('detail');
      } else if(this.activeTab == 'customer'){
        this.getConsultByCustomer('detail');
      }

    },
    changeTab(item){
      this.activeTab = item.type;
      if(this.activeTab !='all'){
        this.$nextTick(()=>{
          if(this.isOpen){
            this.setTabTableHeight('init');
          } else {
            this.setTabTableHeight();
          }
        })
      } else {
        this.$nextTick(()=>{
          this.setTableHeight('init');
        })
      }
      this.refreshConsultList();
    },

    handlePaginationChange(params) {
      this.homePagination = params;
      this.getAllList();
    },
    handleTablePaginationChange(params){
      this.homePagination = params;
      if(this.activeTab == 'brand'){
        this.getBrandList();
      } else if(this.activeTab == 'customer'){
        this.getCustomerList();
      }
    },
    handleTabPaginationChange(params){
      this.tabPagination = params;
      if(this.activeTab == 'brand'){
        this.getConsultByBrand();
      } else if(this.activeTab == 'customer'){
        this.getConsultByCustomer();
      }
    },
    handleSelectionChange1(val){
      this.idStrList = [];
      this.multipleSelection1 = val;
      this.multipleSelection1.forEach(item=>{
        this.idStrList.push(item.idStr);
      })
    },
    handleSelectionChange2(val){
      this.idStrList = [];
      this.multipleSelection2 = val;
      this.multipleSelection2.forEach(item=>{
        this.idStrList.push(item.idStr);
      })
    },
    querySearchCondition(){
      this.consultStatusOpts = [];
      this.contactSourceOpts = [];
      this.subjectNatureOpts = [];
      this.purchaseIntentionOpts = [];
      let promiseArr = [
        sysDict({ dictType: "CONSULT_STAGE" }), // 咨询阶段
        sysDict({ dictType: "CONSULT_SOURCE" }), // 来源
        sysDict({ dictType: "CONSULT_PROPERTY" }), // 主体性质
        sysDict({ dictType: "CONSULT_IDEA" }), // 购买意愿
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
      this.checkedConditionObj.belongDepartmentIds = [];
      getDepartmentTreeByUserId({}).then(res => {
        this.departmentList = res.data || [];
        const keys = this.getAllNodeKeys(this.departmentList);
        this.$refs.departTree.setCheckedKeys(keys);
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
    handleDepartChange(data, checked, indeterminate){
      // console.log(data, checked, indeterminate);
    },
    getSalesmanList(){
      this.salesmanList = [];
      getDataPermissionUserList({ userIde: this.warehouseLoginInfoOffice.userId,userIdStr: this.warehouseLoginInfoOffice.userId,menuCode: 'brand_sell' }).then(res=>{
        let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
        arr.forEach(item=>{
          item.dictValue = item.userIdStr;
          item.dictLabel = item.name;
          if(item.userIdStr == this.warehouseLoginInfoOffice.userId){
            item.dictLabel = item.name + '(当前业务员)'
            this.loginUserName = item.name
          }
        })
        arr.unshift({ dictValue: null, dictLabel: '全部' });
        this.salesmanList = arr;
      })
    },
    changeCondition(type){
      if(type=='vague'){
        this.handleSelIpt();
      } else if(type=='consultDate'){
        if(this.consultDate){
          this.checkedConditionObj.consultStartTime = this.consultDate[0];
          this.checkedConditionObj.consultEndTime = this.consultDate[1];
        } else {
          this.checkedConditionObj.consultStartTime = null;
          this.checkedConditionObj.consultEndTime = null;
        }
      } else if(type=='intCls'){
        this.confirmIntClsCheck();
      } else if(type=='department'){
        this.confirmDepart();
      }
      // this.refreshConsultList();
    },
    handleSelIpt(){
      if(this.vague){
        if(this.iptType==1){
          this.checkedConditionObj.consultBrand = this.vague;
          this.checkedConditionObj.consultCompany = null;
          this.checkedConditionObj.consultName = null;
          this.checkedConditionObj.contactMethod = null;
        } else if(this.iptType==2){
          this.checkedConditionObj.consultBrand = null;
          this.checkedConditionObj.consultCompany = this.vague;
          this.checkedConditionObj.consultName = null;
          this.checkedConditionObj.contactMethod = null;
        } else if(this.iptType==3){
          this.checkedConditionObj.consultBrand = null;
          this.checkedConditionObj.consultCompany = null;
          this.checkedConditionObj.consultName = this.vague;
          this.checkedConditionObj.contactMethod = null;
        } else if(this.iptType==4){
          this.checkedConditionObj.consultBrand = null;
          this.checkedConditionObj.consultCompany = null;
          this.checkedConditionObj.consultName = null;
          this.checkedConditionObj.contactMethod = this.vague;
        }
      } else {
        this.checkedConditionObj.consultBrand = null;
        this.checkedConditionObj.consultCompany = null;
        this.checkedConditionObj.consultName = null;
        this.checkedConditionObj.contactMethod = null;
      }
    },

    resetCls(){
      this.checkedSmallType = []
      this.intClsListCy.forEach(element => {
        element.active = false
      });
    },
    confirmIntClsCheck() {
      console.log(this.checkedSmallType);
      this.checkedConditionObj.intCls = this.checkedSmallType;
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
      let arr = checkedNodes.map(node => node.idStr);
      this.checkedConditionObj.belongDepartmentIds = arr;
      this.departPopoverVisible = false;
      this.$refs['departPopover'].doClose();
    },


    getDgjTotal(){
      var that = this;
      let params = {
        todayFlow: 1,
        businessId: this.warehouseLoginInfoOffice.userId,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize
      }
      getConsultByAllPageList(params).then(res=>{
        that.dgjTotal = res.data.total;
        if(that.dgjTotal > 0){
          that.dgjDiaVisible = true;
        }
      })
    },
    getAllList(){
      var that = this;
      let params = {
        ...that.checkedConditionObj,
        todayFlow: that.checkedConditionObj.isFollow ? 1 : 0,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize
      }
      that.homeLoading = true;
      getConsultByAllPageList(params).then(res=>{
        that.homeLoading = false;
        if(res.code=='00000'){
          that.tableData1 = res.data.records;
          that.homePagination.total = res.data.total;
        }
      })
    },

    handleBrand(brandInfo){
      this.idStrList = [];
      this.homePagination.pageNo = 1;
      if(this.activeTab == 'brand'){
        this.actBrandItem = brandInfo.regNo + '_' + brandInfo.intCls;
        this.regNoKeyword = brandInfo.regNo;
        this.intClsKeyword = brandInfo.intCls;
        this.getBrandList();
      } else if(this.activeTab == 'customer'){
        this.actBrandItem = brandInfo.consultCompany;
        this.companyKeyword = brandInfo.consultCompany;
        this.getCustomerList();
      }
    },
    async getConsultByBrand(type){
      var that = this;
      let params = {
        ...that.checkedConditionObj,
        todayFlow: that.checkedConditionObj.isFollow ? 1 : 0,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.tabPagination.pageNo,
        pageSize: that.tabPagination.pageSize
      }
      that.homeLoading = true;
      let tabRes = await getConsultByBrandPageList(params);
      that.homeLoading = false;
      if(tabRes.code=='00000'){
        let list = tabRes.data.records || [];
        list.forEach(item=>{
          item.consultTime = this.formatTimestamp(item.consultTime);
        })
        that.leftTableList = list;
        that.tabPagination.total = tabRes.data.total;
        if(type && type=='detail' && this.leftTableList.length > 0){
          this.actBrandItem = this.leftTableList[0].regNo + '_' + this.leftTableList[0].intCls;
          this.regNoKeyword = this.leftTableList[0].regNo;
          this.intClsKeyword = this.leftTableList[0].intCls;
          this.getBrandList();
        }
      } else {
        this.actBrandItem = '';
        this.regNoKeyword = '';
        this.intClsKeyword = '';
        that.leftTableList = [];
      }
    },
    getBrandList(){
      console.log('Brand');
      var that = this;
      let params = {
        ...that.checkedConditionObj,
        regNoKeyword: that.regNoKeyword,
        intClsKeyword: that.intClsKeyword,
        todayFlow: that.checkedConditionObj.isFollow ? 1 : 0,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize
      }
      that.homeLoading = true;
      getConsultByAllPageList(params).then(res=>{
        that.homeLoading = false;
        if(res.code=='00000'){
          that.tableData2 = res.data.records;
          that.homePagination.total = res.data.total;
        }
      })
    },
    async getConsultByCustomer(type){
      var that = this;
      let params = {
        ...that.checkedConditionObj,
        todayFlow: that.checkedConditionObj.isFollow ? 1 : 0,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.tabPagination.pageNo,
        pageSize: that.tabPagination.pageSize
      }
      that.homeLoading = true;
      let tabRes = await getConsultByCustomerPageList(params);
      that.homeLoading = false;
      if(tabRes.code=='00000'){
        let list = tabRes.data.records || [];
        list.forEach(item=>{
          item.consultTime = this.formatTimestamp(item.consultTime);
          item.lastFollowDayName = this.checkFollowDays(item.lastFollowDay)
        })
        that.leftTableList = list;
        that.tabPagination.total = tabRes.data.total;
        if(type && type=='detail' && this.leftTableList.length > 0){
          this.actBrandItem = this.leftTableList[0].consultCompany;
          this.companyKeyword = this.leftTableList[0].consultCompany
          this.getCustomerList();
        }
      } else {
        this.actBrandItem = '';
        this.companyKeyword = '';
        that.leftTableList = [];
      }
    },
    getCustomerList(){
      console.log('Customer');
      var that = this;
      let params = {
        ...that.checkedConditionObj,
        companyKeyword: that.companyKeyword,
        todayFlow: that.checkedConditionObj.isFollow ? 1 : 0,
        departmentId: this.$store.state.userInfo.roleDepartmentId,
        pageNo: that.homePagination.pageNo,
        pageSize: that.homePagination.pageSize
      }
      that.homeLoading = true;
      getConsultByAllPageList(params).then(res=>{
        that.homeLoading = false;
        if(res.code=='00000'){
          that.tableData2 = res.data.records;
          that.homePagination.total = res.data.total;
        }
      })
    },

    checkFollowDays(lastFollowDay, n=7){
      if (lastFollowDay !== undefined) {
        if (lastFollowDay === null) {
          // 当lastFollowDay的值为null时返回暂无跟进记录
          return '暂无跟进记录';
        } else if (lastFollowDay === 0) {
          // 当lastFollowDay的值为0时返回今日已跟进
          return '今日已跟进';
        } else if (lastFollowDay <= n) {
          // 当lastFollowDay的值小于等于n时返回近n日有跟进
          return `近${lastFollowDay}日有跟进`;
        } else {
          // 当lastFollowDay的值大于n时返回n日前有跟进
          return `${lastFollowDay}日前有跟进`;
        }
      }
    },
    formatTimestamp(timestamp) {
      const date = new Date(timestamp); // 添加'Z'表示UTC时间
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      // 比较输入的日期和当前日期是否相同
      if (date.toDateString() === today.toDateString()) {
        // 格式化时间部分
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        // 返回"今天 HH:mm:ss"格式的字符串
        return `今天 ${hours}:${minutes}:${seconds}`;
      } else {
        // 如果不是当天，返回原始的时间戳
        return timestamp;
      }
    },
    handleDgj(type){
      if(type==1){
        this.checkedConditionObj.isFollow = true;
        this.changeCondition('isFollow');
      }
      this.dgjDiaVisible = false;
    },


    showBatchExportDia(){
      if (this.idStrList.length == 0) {
        this.$message.warning('请选择要操作的数据');
        return
      }
      if (this.idStrList.length > 300) {
        this.$message.warning('最多选择300条咨询记录');
        return;
      }
      this.showBatchExportDiaVisible = true;
    },
    // 批量操作
    closeDialog(){
      this.showBatchExportDiaVisible = false;
      this.showConsultEditDia = false;
      this.consRecEntryShow = false;
    },

    showConsultAddDia () {
      this.consRecEntryShow = true
    },
    showFeedbackDia(row){
      if(row.isOtherNormalUser == 1){return}
      this.showConsultEditDia = true;
      this.idStr = row.idStr;
      this.batchNo = row.batchNo;
    },
    viewDetail (row) {
      if(row.isOtherNormalUser == 1){return}
      this.$router.push({
        name: "consultDetail",
        query: {
          idStr: row.idStr,
          batchNo: row.batchNo,
          activeTab: this.activeTab
        }
      });
    },

    checkPropertyEquality(arr, prop) {
      if (arr.length === 0) {
        return true;
      }
      const baseValue = arr[0][prop]; // 获取第一个对象的属性值作为基准值
      for (let i = 1; i < arr.length; i++) {
        if (arr[i][prop] !== baseValue) {
          return false; // 如果有任何一个属性值与基准值不同，返回 false
        }
      }
      return true; // 如果所有属性值都相同，返回 true
    },
    generateContract(){
      let selection = this.multipleSelection1.concat(this.multipleSelection2);
      if(!selection || selection.length == 0){
        this.tipText = '请选择要生成合同的商标咨询记录'
        this.showWarnDiaVisible = true;
        return
      }
      let arr = [], conUserId = [];
      selection.forEach(item=>{
        conUserId.push(item.userId)
        arr.push({batchNo: item.batchNo, regNo: item.regNo, tmName: item.tmName, intCls: item.intCls, intClsName: item.intClsName, consultCompany: item.consultCompany, sellPrice: item.sellPrice, offerPrice: item.offerPrice })
      })
      let uniqueArr = [...new Set(conUserId)];
      if(uniqueArr.length > 1 || uniqueArr[0] != this.warehouseLoginInfoOffice.userId){
        this.tipText = '亲~请选择自己录入的咨询记录生成合同';
        this.hasNext = false;
        this.showWarnDiaVisible = true;
        return
      }
      this.consultCompany = selection[0].consultCompany;
      this.genCrtList = arr;
      if(!this.checkPropertyEquality(selection, 'consultCompany')){
        this.hasNext = true;
        this.tipText = '亲~所选咨询记录非同一咨询公司，确认要继续生成合同？';
        this.showWarnDiaVisible = true;
        return
      } else {
        this.handleSaveContractTmpDia();
      }
    },
    handleCloseContractTmpDia(){
      this.consultCompany = [];
      this.tipText = '';
      this.hasNext = false;
      this.showWarnDiaVisible = false;
    },
    handleSaveContractTmpDia(){
      console.log(this.genCrtList);
      // this.$store.commit(`userInfo/${type.setCurPagePath}`, 'brand_sell_contract');
      // this.$router.push({path: '/contractGenerate',query: {contractNo: 'HT2024050912233445', type: 'add'}})
      // return
      var that = this;
      let params = {
        contractProperty: this.contractProperty,
        consultCompany: this.consultCompany,
        list: this.genCrtList
      }
      that.homeLoading = true;
      createContract(params).then(res=>{
        that.homeLoading = false;
        if(res.code=='00000'){
          this.handleCloseContractTmpDia();
          this.$store.commit(`userInfo/${type.setCurPagePath}`, 'brand_sell_contract');
          this.$router.push({path: '/contractGenerate',query: {contractNo: res.data.contractNo, type: 'add'}})
        }
      })
    },
    setTag(row){
      this.trademarkTagObj = row
      this.trademarkTagShow = true;
      this.$nextTick(() => {
        this.$refs.trademarkTag.dataInit();
      })
    },
    refreshTTConsultList(){
      this.trademarkTagShow = false;
    },
    resetTTPage() {
      this.$refs.trademarkTag.resetPage();
    }
  },
};
</script>
<style lang="scss" scoped>
@import '@/assets/scss/elementSelf.scss';

.consultMag{
  background: #fff;
  font-family: MicrosoftYaHei !important;
  min-height: calc(100vh - 100px);
  padding-top: 12px;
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
    .con{
      display: flex;
    }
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
  .disabledBtn{
    cursor: not-allowed !important;
    color: #ccc !important;
  }
  .ellipsis{
    display: inline-block;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: normal;
  }
  .setTag{
    width: 50px;
    height: 20px;
    background: #F2F2F2;
    border-radius: 2px;
    text-align: center;
    cursor: pointer;
    img{
      display: inline-block;
      width: 14px;
      height: 14px;
      position: relative;
      top: 1px;
    }
    font-size: 12px;
    color: #666666;
    line-height: 20px;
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
  .scw{
    box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);
    display: inline-block;
    width: 100%;
  }
  .searchCondition{
    padding: 1px 40px 10px;
    background: #fff;
    box-sizing: border-box;
    overflow: hidden;
    // box-shadow: 0px 12px 8px 0px rgba(12,27,50,0.1);
  }
  .clsSc{
    .consultDateWra, .prependSelect, .vagueIpt, .checkboxWra{
      margin-bottom: 0 !important;
    }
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
      flex-wrap: nowrap;
      // padding-top: 5px;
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
        margin-right: 6px;
        height: 30px;
        line-height: 30px;
        margin-bottom: 6px;
        .label{
          font-size: 12px;
          font-family: MicrosoftYaHei;
          font-weight: 400;
          color: #999999;
          padding: 0 8px;
          line-height: 30px;
          width: 60px;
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
      &::v-deep .el-range-editor--small .el-range-separator{
        font-size: 12px !important;
      }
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
        margin: -6px 10px 0;
        .searchBtn{
          display: inline-block;
          width: 16px;
          height: 16px;
          vertical-align: sub;
          margin-right: 6px;
        }
      }
      .checkboxWra{
        display: flex;
        margin-right: 6px;
        height: 30px;
        line-height: 30px;
        margin-bottom: 6px;
        .followCheck{
          &::v-deep .el-checkbox__label{
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 12px;
            color: #333333;
            padding-left: 6px !important;
          }
        }
      }
      .prependSelect{
        display: flex;
        align-items: center;
        margin-right: 6px;
        border: 1px solid #DDDDDD;
        border-radius: 2px;
        height: 30px;
        line-height: 28px;
        background: #fff;
        // margin-bottom: 6px;
        &:hover{
          border: 1px solid #ff7200;
        }
        .label{
          font-size: 12px;
          font-family: MicrosoftYaHei;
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
          padding-top: 1px;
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
        &::v-deep .el-popover__reference-wrapper{
          position: relative;
          top: 3px;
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
          position: relative;
          cursor: pointer;
          // margin-top: 6px;
          .icon-down{
            position: absolute;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }
      .departWra{
        &::v-deep .el-popover__reference-wrapper{
          position: relative;
          top: 3px;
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
          position: relative;
          cursor: pointer;
          padding-top: 1px;
          // margin-top: 6px;
          .icon-down{
            position: absolute;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }

      ::v-deep .el-icon-arrow-upIcon{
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
    box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
    box-sizing: border-box;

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
      display: inline-block;
      margin-top: 3px;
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
      display: inline-block;
      margin-top: 3px;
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
        max-width: 75px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .consultName{
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        line-height: 20px;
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
      width: 100%;
      cursor: pointer;
      &:hover .consultPlanMore{
        background-image: url('@/assets/images/tradeMarkSales/icon-more-act.png'); /* 替换为自定义图标的路径 */
        background-size: 12px 18px;
        background-repeat: no-repeat;
        background-position: center;
      }
      .pl{
        // max-width: 85%;
        margin-right: 8px;
      }
      .line1{
        color: #666666;
        width: auto;
        display: block;
      }
      .line2{
        color: #222222;
        width: auto;
        display: block;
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
          .cell {
            line-height: normal;
          }
          .el-table__body-wrapper::-webkit-scrollbar {
            width: 5px;
            height: 5px;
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

      }
    }
    .tabContentWrapper{
      display: flex;
      width: 100%;
      .tabContentLeft{
        width: 204px;
        background: #FFFFFF;
        box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
        border-radius: 4px;
        box-sizing: border-box;
        padding: 15px 6px;
        .toolBarTab{
          display: flex;
          border-radius: 2px;
          justify-content: center;
          padding: 2px 0;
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
        .tabContentMiddle{
          overflow: auto;
          margin: 5px 0;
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
          .leftEmpty{
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            img{
              width: 150px;
              height: 113px;
            }
          }
          .brandItem{
            box-sizing: border-box;
            padding: 10px 12px;
            cursor: pointer;
            .gen{
              display: inline-block;
              width: 22px;
              text-align: center;
              height: 18px;
              line-height: 18px;
              background: #FFEBE8;
              border-radius: 2px;
              font-family: MicrosoftYaHei;
              font-weight: 400;
              font-size: 12px;
              color: #FF4422;
              margin-right: 5px;
            }
            .topLine{
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 8px;
              .topLineL{
                font-family: MicrosoftYaHei;
                font-size: 12px;
                color: #222222;
                line-height: 16px;
                .tmName{
                  max-width: 94px;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  font-size: 13px;
                }
              }
              .ell{
                width: 100%;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .topLineR{
                display: flex;
                align-items: center;
                .ylStatus{
                  margin-left: 5px;
                  display: inline-block;
                  width: 34px;
                  text-align: center;
                  height: 18px;
                  line-height: 18px;
                  border-radius: 2px;
                  font-family: MicrosoftYaHei;
                  font-weight: 400;
                  font-size: 12px;
                  color: #1C86FF;
                  border: 1px solid #60A7FA;
                }
                .ydStatus{
                  margin-left: 5px;
                  display: inline-block;
                  width: 34px;
                  text-align: center;
                  height: 18px;
                  line-height: 18px;
                  border-radius: 2px;
                  font-family: MicrosoftYaHei;
                  font-weight: 400;
                  font-size: 12px;
                  color: #16C000;
                  border: 1px solid #4DD04D;
                }
                .zsStatus{
                  margin-left: 5px;
                  display: inline-block;
                  width: 34px;
                  text-align: center;
                  height: 18px;
                  line-height: 18px;
                  border-radius: 2px;
                  font-family: MicrosoftYaHei;
                  font-weight: 400;
                  font-size: 12px;
                  color: #F2A93B;
                  border: 1px solid #FFB84E;
                }
                .oStatus{
                  margin-left: 5px;
                  display: inline-block;
                  width: 34px;
                  text-align: center;
                  height: 18px;
                  line-height: 18px;
                  border-radius: 2px;
                  font-family: MicrosoftYaHei;
                  font-weight: 400;
                  font-size: 12px;
                  color: #999;
                  border: 1px solid #bbb;
                }
              }
            }
            .btmLine{
              display: flex;
              justify-content: space-between;
              align-items: center;
              font-family: MicrosoftYaHei;
              font-size: 12px;
              .c666{
                flex: 1;
                color: #666666;
              }
              .csTime{
                max-width: 100px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .csbTime{
                max-width: 80px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .c999{
                color: #999999;
              }
            }
            .mdLine{
              display: flex;
              align-items: center;
              margin-bottom: 12px;
              .qyStatus{
                display: inline-block;
                margin-right: 5px;
                width: 34px;
                text-align: center;
                line-height: 18px;
                height: 18px;
                border-radius: 2px;
                font-family: MicrosoftYaHei;
                font-weight: 400;
                font-size: 12px;
                color: #1C86FF;
                border: 1px solid #60A7FA;
              }
              .grStatus{
                display: inline-block;
                margin-right: 5px;
                width: 34px;
                text-align: center;
                line-height: 18px;
                height: 18px;
                border-radius: 2px;
                font-family: MicrosoftYaHei;
                font-weight: 400;
                font-size: 12px;
                color: #FF9900;
                border: 1px solid #FFB84E;
              }
              .propertyName{
                display: inline-block;
                margin-right: 5px;
                width: 58px;
                text-align: center;
                height: 18px;
                line-height: 18px;
                border-radius: 2px;
                font-family: MicrosoftYaHei;
                font-weight: 400;
                font-size: 12px;
                color: #666666;
                border: 1px solid #BBBBBB;
              }
              .newTag{
                display: inline-block;
                margin-right: 5px;
                width: 32px;
                height: 18px;
              }
            }

            &:hover{
              background: #F7F8F9;
              border-radius: 4px;
            }
          }
          .actBrandItem{
            background: #FFF6EF !important;
            border-radius: 4px !important;
            .topLineL{
              color: #FF7200 !important;
            }
          }
        }
        .tabContentFoot{
          height: 34px;
          line-height: 34px;
          .g-pagination{
            margin: 0;
          }
        }
      }
      .tabContentRight{
        background: #FFFFFF;
        box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
        border-radius: 4px;
        width: calc(100% - 215px);
        margin-left: 10px;
        padding: 15px;
        box-sizing: border-box;
        height: 100% !important;
        position: relative;
        .toolBarRightWra{
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 5px;
        }
        .tabTableContentWrapper{
          margin-top: 5px;
          &::v-deep .el-table{
            font-size: $font-size-small;
            thead th{
              background-color: #ffffff;
            }
            .el-table__body-wrapper::-webkit-scrollbar {
              width: 5px;
              height: 5px;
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
        }

        .tabContentPaginationWra{
          text-align: right;
          position: fixed;
          right: 11px;
          bottom: 12px;
          width: calc(100% - 235px);
          height: 48px;
          line-height: 48px;
          background: #FFFFFF;
          border-radius: 0px 0px 4px 0px;
          opacity: 0.95;
          padding-right: 40px;
          padding-left: 40px;
          box-sizing: border-box;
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

      span {
        width: 96px;
        height: 32px;
        line-height: 32px;
        border: 1px solid #E4E4E4;
        margin-left: -2px;
        margin-top: -2px;
        display: block;
        text-align: center;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #666666;
        margin-right: 4px;
        margin-bottom: 4px;
        border-radius: 4px;
        &:hover {
          border: 1px solid #FF7200;
        }
        &:nth-child(-n+9){
          margin-top: 0;
        }
        &:nth-child(9n+1){
          margin-left: 0;
        }
      }
    }

    .active span {
      position: relative;
      background: #ffe4ce !important;
      border-radius: 4px;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #ff7200;
      border: 1px solid #ff7200 !important;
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
    width: 168px;
    box-sizing: border-box;
    .departWra{
      height: 300px;
      overflow: auto;
    }
    .nodeLabel{
      font-size: 12px;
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
    width: 398px;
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
      line-height: 18px;
      max-height: 36px;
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
        padding-top: 5px;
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
        // height: 18px;
        line-height: 18px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #333333;
        line-height: 18px;
        text-align: left;
        font-style: normal;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2; /* 控制显示行数 */
        overflow: hidden;
        text-overflow: ellipsis;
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
          margin-right: 5px;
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
        font-family: MicrosoftYaHei;
        font-weight: 500;
        font-size: 14px;
        color: #FFFFFF;
        margin: 36px auto 14px;
      }
      .wdzs{
        cursor: pointer;
        font-family: MicrosoftYaHei;
        font-weight: 400;
        font-size: 14px;
        color: #666666;
        line-height: 18px;
      }
    }
  }
  .warnDialog{
    &::v-deep .el-dialog__body, &::v-deep .el-dialog__header {
      padding: 0;
    }
    .diaWra{
      padding: 42px 20px 20px 30px;
      box-sizing: border-box;
      .line1{
        display: flex;
        align-items: center;
        font-family: MicrosoftYaHei;
        font-size: 14px;
        color: #222222;
        margin-bottom: 8px;
        img{
          width: 16px;
          height: 16px;
          margin-right: 12px;
        }
      }
      .line2{
        padding-left: 28px;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #666666;
        line-height: 20px;
      }
      .foot{
        display: flex;
        justify-content: flex-end;
        margin-top: 42px;
        span{
          display: inline-block;
          width: 80px;
          height: 30px;
          line-height: 30px;
          text-align: center;
          border-radius: 2px;
          font-family: MicrosoftYaHei;
          font-size: 14px;
          margin-left: 20px;
          cursor: pointer;
        }
        .optBtn{
          background: #FF7200;
          color: #FFFFFF;
          border: 1px solid #FF7200;
        }
        .norBtn{
          background: rgba(255,114,0,0.1);
          border-radius: 2px;
          color: #FF7200;
          border: 1px solid rgba(255,114,0,0.1);
        }
      }
    }
  }

</style>
<style lang="scss">
// tooltip黑箭头
.el-tooltip__popper .popper__arrow{
  border-width: 0 !important;
}
.consRecEntryShow .el-dialog__header {
  box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
}
.consRecEntryShow .el-dialog__body {
  padding: 0;
}
.consRecEntryShow .el-dialog{
  margin-top: 5vh !important;
}
.el-select-dropdown__item{
  font-size: 12px !important;
}
.trademarkTag{
  .el-dialog__body {
    padding-top: 20px;
  }
}
</style>