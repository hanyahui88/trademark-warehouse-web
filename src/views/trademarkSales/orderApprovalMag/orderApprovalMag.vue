<template>
  <div v-loading="homeLoading" id="orderMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 40px;background-color: #fff;width: 100%;box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input size="small" :placeholder="iptTypeMap[iptType]" v-model="input1" class="vagueIpt mixIpt"
            @keyup.enter.native="getOrderPageList()">
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :title="item.dictLabel"
                :label="item.dictLabel" :value="item.dictValue" style="width: 120px;"></el-option>
            </el-select>
            <img src="@/assets/images/trademarkWarehouse/icon-search-active.png" slot="append" class="searchBtn" alt=""
              @click="getOrderPageList()" />
          </el-input>
          <div class="prependSelect">
            <span class="label">订单状态</span>
            <el-select @change="getOrderPageList" v-model="orderStatus" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="协议签署" value="10"></el-option>
              <el-option label="转让付款" value="20"></el-option>
              <el-option label="公证办理" value="30"></el-option>
              <el-option label="转让交官" value="40"></el-option>
              <el-option label="交官完成" value="50"></el-option>
              <el-option label="已取消" value="70"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">下单时间</span>
            <el-date-picker v-model="consultDate" class="datePicker" type="daterange" :picker-options="pickerOptions"
              size="small" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
              value-format="yyyy-MM-dd HH:mm:ss" @change="getOrderPageList">
            </el-date-picker>
          </div>
          <div class="prependSelect">
            <span class="label">付款状态</span>
            <el-select @change="getOrderPageList" v-model="payStatus" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="已支付" value="1"></el-option>
              <el-option label="未支付" value="0"></el-option>
              <el-option label="待核款" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">付款形式</span>
            <el-select @change="getOrderPageList" v-model="payType" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="全款" value="1"></el-option>
              <el-option label="首尾款" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect departWra">
            <span class="label">所属部门</span>
            <el-popover ref="departPopover" placement="bottom-end" width="200" content=""
              :visible.sync="departPopoverVisible" @show="showDepartPopoverVisible" @hide="hideDepartPopoverVisible">
              <div class="departPopoverWrapper">
                <div class="departWra">
                  <el-tree class="tree" :data="departmentList" show-checkbox :props="defaultProps" node-key="idStr"
                    :default-checked-keys="checkedDepart" ref="departTree" highlight-current default-expand-all
                    :expand-on-click-node="false">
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
                @click="departPopoverVisible = true, checkedDepart = belongDepartmentIds">
                {{ belongDepartmentIds.length ? `已选 ${belongDepartmentIds.length} 个` : '请选择' }}
                <i :class="belongDepartmentIds.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'"
                  class="icon-down"></i>
              </span>
            </el-popover>
          </div>
          <div class="prependSelect">
            <span class="label">业务员</span>
            <el-select v-model="businessId" @change="changeCondition('businessId')" placeholder="请选择" size="small"
              class="selectWra">
              <el-option v-for="item in salesmanList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;">
        <div class="table-wrapper">
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;color: #222;" height="100%"
            empty-text="暂无信息">
            <el-table-column label="交易商标" min-width="160">
              <template slot-scope="scope">
                <div class="scope.row.showNameList">
                  <ul class="tm-info-cont"
                    :class="{ 'tm-info-cont-only': scope.row.showNameList && scope.row.showNameList.length > 2 }"
                    min-width="100">
                    <li v-for="(item, index) in scope.row.showNameList" :key="index" :title="calculateTmInfo(item)">
                      {{ calculateTmInfo(item) }}
                    </li>
                  </ul>
                  <el-popover placement="right-start" v-if="scope.row.showNameList && scope.row.showNameList.length > 2"
                    width="100" trigger="hover" class="trade-mark-cont">
                    <div class="show-more-tm-info">
                      <ul>
                        <li v-for="(item, index) in scope.row.showNameList" :key="index" :title="calculateTmInfo(item)">
                          {{ calculateTmInfo(item) }}
                        </li>
                      </ul>
                    </div>
                    <div slot="reference" class="show-all-record">
                      . . .
                    </div>
                  </el-popover>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="交易双方" min-width="180">
              <template slot-scope="scope">
                <span class="towRow">
                  <el-tooltip class="item" effect="light" :content="scope.row.buyerName" placement="top-start">
                    <p v-if="scope.row.buyerName&&scope.row.buyerName.length>0">买 - {{ scope.row.buyerName }}</p>
                  </el-tooltip>
                  <el-tooltip class="item" effect="light" :content="scope.row.sellerName" placement="top-start">
                    <p v-if="scope.row.sellerName&&scope.row.sellerName.length>0">卖 - {{ scope.row.sellerName }}</p>
                  </el-tooltip>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="交易合同" min-width="80" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span class="uploadFile" style="color: #1C86FF;" @click="modifyContractData(scope.row)"
                  v-if="scope.row.contractNo&& scope.row.contractNo.length>0">查看</span>
              </template>
            </el-table-column>
            <el-table-column label="交易金额(元)" min-width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="custom-div">{{ scope.row.buyerTotal ? '￥'+scope.row.buyerTotal / 100 : '--' }}</div>
              </template>
            </el-table-column>
            <el-table-column label="付款形式" min-width="80" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span v-if="scope.row.payType == 1">全款</span>
                <span v-if="scope.row.payType == 2">首尾款</span>
              </template>
            </el-table-column>
            <el-table-column label="下单时间" min-width="150" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.createTime }}
              </template>
            </el-table-column>
            <el-table-column label="付款状态" min-width="240">
              <template slot-scope="scope">
                <span class="towRow paymentStatus">
                  <!-- 全款 -->
                  <span v-if="scope.row.payType == 1">
                    <span v-if="
                        scope.row.items[0]['payState'] == 1
                        && scope.row.items[0]['verificationState'] == 1">
                      {{ scope.row.items[0]['payTime'] }}
                      线下支付</span>
                    <span v-if="scope.row.items[0]['contractUrl'] == null && scope.row.items[0]['payState'] == 0"
                      style="color: #999;">
                      无
                    </span>
                    <span v-if="
                          scope.row.items[0]['verificationState'] == 2
                        ">
                      <el-tooltip popper-class="item VFTooltip" effect="light"
                        :content="scope.row.items[0]['verificationFailReason']" placement="top">
                        <span class="verificationFail">
                          <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" />
                          核款失败
                        </span>
                      </el-tooltip>
                    </span>
                    <span v-if="scope.row.items[0]['contractUrl'] != null && scope.row.items[0]['payState'] == 0">
                      <span v-if="scope.row.items[0]['verificationState'] != 2">
                        待核款
                      </span>
                      <span class="reloadFile"
                        v-if="rolePermissionList.some(obj => obj.code == 'finance_order_view_vouchers')"
                        @click="watchThis(scope.row.items[0].contractUrl)">
                        <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                      </span>
                    </span>
                  </span>
                  <!-- 首尾款 -->
                  <span v-if="scope.row.payType == 2">
                    <p>
                      <span style="margin-right: 6px;">首款</span>
                      <span
                        v-if="scope.row.items[0]['payState'] == 1 && scope.row.items[0]['verificationState'] == 1">{{ scope.row.items[0]['payTime'] }}</span>
                      <span v-if="scope.row.items[0]['contractUrl'] == null && scope.row.items[0]['payState'] == 0"
                        style="color: #999;">
                        无
                      </span>
                      <span v-if="
                            scope.row.items[0]['verificationState'] == 2
                          ">
                        <el-tooltip popper-class="item VFTooltip" effect="light"
                          :content="scope.row.items[0]['verificationFailReason']" placement="top">
                          <span class="verificationFail">
                            <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" />
                            核款失败
                          </span>
                        </el-tooltip>
                      </span>
                      <span v-if="scope.row.items[0]['contractUrl'] != null && scope.row.items[0]['payState'] == 0">
                        <span v-if="scope.row.items[0]['verificationState'] != 2">
                          待核款
                        </span>
                        <span class="reloadFile"
                          v-if="rolePermissionList.some(obj => obj.code == 'finance_order_view_vouchers')"
                          @click="watchThis(scope.row.items[0].contractUrl)">
                          <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                        </span>
                      </span>
                    </p>
                    <p>
                      <span style="margin-right: 6px;">尾款</span>
                      <span v-if="
                          scope.row.items[1]['payState'] == 1
                          && scope.row.items[1]['verificationState'] == 1
                        ">{{ scope.row.items[1]['payTime'] }}</span>
                      <span v-if="scope.row.items[1]['contractUrl'] == null && scope.row.items[1]['payState'] == 0"
                        style="color: #999;">
                        无
                      </span>
                      <span v-if="
                            scope.row.items[1]['verificationState'] == 2
                          ">
                        <el-tooltip popper-class="item VFTooltip" effect="light"
                          :content="scope.row.items[1]['verificationFailReason']" placement="top">
                          <span class="verificationFail">
                            <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" />
                            核款失败
                          </span>
                        </el-tooltip>
                      </span>
                      <span
                        v-if="scope.row.items[0]['payState'] == 1 && scope.row.items[1]['contractUrl'] != null && scope.row.items[1]['payState'] == 0">
                        <span v-if="scope.row.items[1]['verificationState'] != 2">
                          待核款
                        </span>
                        <span class="reloadFile"
                          v-if="rolePermissionList.some(obj => obj.code == 'finance_order_view_vouchers')"
                          @click="watchThis(scope.row.items[1].contractUrl)">
                          <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                        </span>
                      </span>
                    </p>
                  </span>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="订单状态" min-width="210">
              <template slot-scope="scope">
                <span class="towRow">
                  <p>{{ scope.row.flow2StateName }}</p>
                  <el-tooltip class="item" effect="light" :content="scope.row.orderNo" placement="top-start">
                    <span class="verificationFail">
                      <p style="color: #999;">{{ scope.row.orderNo }}</p>
                    </span>
                  </el-tooltip>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="所属人员及部门" min-width="150">
              <template slot-scope="scope">
                <p>{{ scope.row.userName }}（{{scope.row.departmentName}}）</p>
              </template>
            </el-table-column>
            <el-table-column label="操作" min-width="120" align="center">
              <template slot-scope="scope">
                <!-- v-if="recordedShow(scope.row)" 核款按钮隐藏规则 -->
                <span class="recorded" v-if="rolePermissionList.some(obj => obj.code == 'finance_order_approved funds')"
                  @click="recorded(scope.row)">核款</span>
                <div class="uploadFile checkDetail"
                  v-if="rolePermissionList.some(obj => obj.code == 'finance_order_detail')"
                  @click="checkDetail(scope.row)">详情</div>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </span>
    </div>
    <!-- 订单核款 -->
    <el-dialog class="receiveAccountWindow" :visible.sync="confirmReceiptFlag" :before-close="handleClose" width="420px"
      title="订单核款" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <div class="tips">
        <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" />
        <span>请仔细核对交易订单金额、商标、合同信息一致，确认后不可修改！</span>
      </div>
      <div class="content">
        <span
          style="display: inline-block;font-weight: bold;font-size: 14px;color: #3F3F3F;margin-bottom: 16px;">请选择核款意见:</span>
        <div class="butBox">
          <div class="success" :class="Approp=='1'?'active':''" @click="changeApprOp('1')">核款成功</div>
          <div class="fail" :class="Approp=='2'?'active':''" @click="changeApprOp('2')">核款失败</div>
        </div>
        <el-form v-if="Approp=='2'" :model="ruleForm" :rules="rules" ref="ruleForm" label-width="80px"
          class="demo-ruleForm" label-position="left">
          <el-form-item label="失败原因" prop="desc">
            <el-input type="textarea" placeholder="请输入原因，200字以内..." :autosize="{ minRows: 4, maxRows: 6 }"
              v-model="ruleForm.desc" maxlength="200" show-word-limit></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="confirmReceipt()">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog :visible.sync="imgShow" width="550px" top="25vh" :show-close="false" :append-to-body="false"
      :close-on-click-modal="true" class="imgShowDialog">
      <div class="imgCon">
        <img :src="watchUrl" alt="" />
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import _validate from "@/utils/js/validate.js";
  import * as type from "@/store/mutation-types";
  import GPagination from '@/components/g-pagination';
  import base from '@/utils/js/base';
  import {
    getOrderPageList,
    verificationOrder,
    queryContractAttachment,
    getDepartmentTreeByUserId,
    getDataPermissionUserList,
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        iptType: '1',
        iptTypeMap: {
          1: '请输入商标名/申请号/申请人',
          2: '请输入订单编号',
          3: '请输入买方名称',
        },
        iptTypeOptions: [{
          dictValue: '1',
          dictLabel: '交易商标',
        }, {
          dictValue: '2',
          dictLabel: '订单编号',
        }, {
          dictValue: '3',
          dictLabel: '买方',
        }],
        input1: '',
        nature: "",
        pickerOptions: '',
        consultDate: '',
        orderStatus: '',
        payStatus: '2',
        payType: '',
        verificationOrderNo: '',
        contractNo: '',
        confirmReceiptFlag: false,
        tableData: [],
        dialogTitle: '',
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        homeLoading: true,
        uploadType: 2,
        imgShow: false,
        watchUrl: '',
        Approp: '',
        ruleForm: {
          desc: ''
        },
        rules: {
          desc: [{
              required: true,
              message: '请填写取消原因',
              trigger: 'blur'
            },
            {
              min: 0,
              max: 200,
              message: '请输入200字以内',
              trigger: 'blur'
            }
          ]
        },
        departPopoverVisible: false,
        departmentList: [],
        checkedDepart: [],
        belongDepartmentIds: [],
        businessId: null,
        salesmanList: [],
        defaultProps: {
          children: 'children',
          label: 'name',
          isLeaf: (data, node) => {
            if (node.level === 2) {
              return true
            }
          }
        },
      };
    },
    mounted() {
      this.getDepartmentList();
      this.getSalesmanList();
    },
    components: {
      GPagination,
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
    methods: {
      handleClose() {
        this.Approp = 0
        this.confirmReceiptFlag = false
        this.ruleForm.desc = ''
      },
      handlePaginationChange() {
        this.getOrderPageList()
      },
      recorded(row) {
        this.verificationOrderNo = row.orderNo
        this.contractNo = row.contractNo
        this.confirmReceiptFlag = true
      },
      async getOrderPageList() {
        this.homeLoading = true
        let params = {
          belongDepartmentIds: this.belongDepartmentIds,
          businessId: this.businessId,
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
          orderStatus: this.orderStatus,
          payStatus: this.payStatus,
          payType: this.payType,
          orderShowType: 2,
        }
        if (this.iptType == 1) {
          params['vague'] = this.input1
        } else if (this.iptType == 2) {
          params['orderNo'] = this.input1
        } else if (this.iptType == 3) {
          params['buyer'] = this.input1
        }
        if (this.consultDate && this.consultDate.length > 0) {
          params['createStartDate'] = this.consultDate[0]
          params['createEndDate'] = this.consultDate[1]
        }
        await getOrderPageList(params).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.tableData = res.data.records;
            this.labelPagination.total = res.data.total
          }
        })
      },
      calculateTmInfo(ele) {
        return ele.name + '-' + ele.intCls + '类';
      },
      async modifyContractData(row) {
        this.homeLoading = true
        let params = {
          contractNo: row.contractNo
        }
        await queryContractAttachment(params).then(res => {
          this.homeLoading = false
          if (res.success) {
            let hasUrl = false
            res.data.forEach(element => {
              if (element.contractType == 5 && element.roleType == 1) {
                window.open(element.contractUrl, "_blank");
                hasUrl = true
              }
            });
            if (!hasUrl) {
              this.$message.warning('暂无合同文件');
            }
          }
        })
      },
      async confirmReceipt() {
        if (this.Approp == 0) {
          this.$message.warning('请选择核款意见');
          return false
        }
        if (this.Approp == 2 && this.ruleForm.desc == '') {
          this.$message.warning('请填写核款失败原因');
          return false
        }
        this.homeLoading = true
        await verificationOrder({
          orderNo: this.verificationOrderNo,
          contractNo: this.contractNo,
          verificationState: this.Approp,
          verificationFailReason: this.ruleForm.desc || null
        }).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.confirmReceiptFlag = false
            this.getOrderPageList()
            this.$message.success('核款成功');
            this.Approp = 0
            this.confirmReceiptFlag = false
            this.ruleForm.desc = ''
          }
        })
      },
      recordedShow(row) {
        let num = 0
        row.items.forEach(element => {
          if (element.contractUrl && element.contractUrl.length > 0) {
            num++
          }
        });
        if (num == 0) { //如果没有上传文件，则无款可核
          return false
        } else {
          // 首款已核，尾款未传
          if (row.items.length == 2) {
            if (row.items[0].verificationState == 1 && row.items[1].contractUrl == null) {
              return false
            }
          }
          return true
        }
      },
      checkDetail(row) {
        this.$router.push({
          path: '/orderMagDetail',
          query: {
            orderNo: row.orderNo,
            from: 'approvedFunds',
          }
        })
      },
      watchThis(url) {
        let self = this;
        if (!_validate.checkEmpty(url)) {
          let urlNew =
            url.indexOf("http://") > -1 ||
            url.indexOf("https://") > -1 ?
            url : self.imgBaseUrl + url;
          window.open(urlNew, "_blank", "width=1280,height=800");
        } else {
          _tools.openTip(self, "预览链接有误，请稍后刷新重试！", "warning");
        }
      },
      changeApprOp(flag) {
        this.Approp = flag
      },
      cancelOrder() {
        if (this.Approp == '1') {
          this.ruleForm.desc = ''
          cancelOrder({
            orderNo: this.cancelOrderId
          }).then(res => {
            if (res.success) {
              this.$message.success('提交成功');
            }
          })
        } else if (this.Approp == '2') {
          this.$refs['ruleForm'].validate((valid) => {
            if (valid) {
              cancelOrder({
                orderNo: this.cancelOrderId
              }).then(res => {
                if (res.success) {
                  this.$message.success('提交成功');
                }
              })
            }
          });
        } else {
          this.$message.warning('请选择核款意见');
        }
      },
      showDepartPopoverVisible() {
        this.departPopoverVisible = true;
      },
      hideDepartPopoverVisible() {
        this.departPopoverVisible = false;
      },
      resetDepart() {
        this.$refs.departTree.setCheckedKeys([]);
      },
      confirmDepart() {
        const checkedNodes = this.$refs.departTree.getCheckedNodes();
        let arr = checkedNodes.map(node => node.idStr);
        this.belongDepartmentIds = arr;
        this.departPopoverVisible = false;
        this.$refs['departPopover'].doClose();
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
      getDepartmentList() {
        this.departmentList = [];
        this.belongDepartmentIds = [];
        getDepartmentTreeByUserId({}).then(res => {
          this.departmentList = res.data || [];
          const keys = this.getAllNodeKeys(this.departmentList);
          this.$refs.departTree.setCheckedKeys(keys);
          this.belongDepartmentIds = keys;
          this.getOrderPageList()
        })
      },
      getSalesmanList() {
        this.salesmanList = [];
        getDataPermissionUserList({
          userIde: this.warehouseLoginInfoOffice.userId,
          menuCode: 'brand_sell'
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.name;
            if (item.userIdStr == this.warehouseLoginInfoOffice.userId) {
              item.dictLabel = item.name + '(当前业务员)'
              this.loginUserName = item.name
            }
          })
          arr.unshift({
            dictValue: null,
            dictLabel: '全部'
          });
          this.salesmanList = arr;
        })
      },
      changeCondition(type) {
        if (type == 'department') {
          this.confirmDepart();
        }
        this.getOrderPageList()
      },
    }
  };
</script>

<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #orderMag {
    .verificationFail {
      font-size: 12px;
      color: #FF6655;

      img {
        display: inline-block;
        width: 14px;
        height: 14px;
        vertical-align: sub;
      }
    }

    .vagueIpt {
      width: 320px;
      margin-right: 6px;
    }

    .mixIpt {
      height: 30px;
      line-height: 30px;
      border: 1px solid #DDDDDD;

      &::v-deep .el-input-group__prepend {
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

      &::v-deep .el-input-group__append {
        background-color: #fff;
        border: none !important;
      }

      &::v-deep .el-input__inner {
        border: none !important;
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
      }

      .searchBtn {
        width: 14px;
        height: 14px;
        cursor: pointer;
      }
    }

    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      background-color: #fafafa;

      ::v-deep .input-wrapper {
        display: flex;
        align-items: center;

        .iptType {
          width: 90px;
        }

        .el-date-editor {
          border: none !important;
          height: 30px;
          width: 230px;
        }

        .name {
          height: 29px;

          .el-input__inner {
            box-sizing: border-box;
            padding: 5px;
            border: 1px solid #ccc;
            width: 355px;
            height: 29px;
            font-size: 12px;
            margin-right: 10px;
            padding-right: 30px;
          }

          .search {
            width: 30px;
            text-align: center;
            height: 28px;
            line-height: 28px;
            cursor: pointer;
            position: absolute;
            right: 5px;
            top: 0;
            cursor: pointer;
            background: url(@/assets/images/trademarkWarehouse/icon-search-active.png) no-repeat center;
            background-size: 16px;
          }
        }

        .search-btn {
          background-color: #ff7200;
          color: #fff;
          padding: 5px;

          i {
            font-size: 16px;
          }
        }
      }

      ::v-deep .prependSelect {
        display: flex;
        margin-right: 6px;
        border: 1px solid #DDDDDD;
        border-radius: 2px;
        height: 30px;
        line-height: 26px;
        background: #fff;

        &:hover {
          border: 1px solid #ff7200;
        }

        .label {
          width: 48px;
          font-size: 12px;
          font-family: MicrosoftYaHei;
          font-weight: 400;
          color: #999999;
          padding: 0 8px;
          line-height: 28px;
        }

        .selectWra {
          width: 90px;
          border: none !important;

          .el-input {
            line-height: 30px;
            height: unset;
          }

          .el-input__inner {
            border: none !important;
            height: 28px;
            line-height: 28px;
            font-size: 12px !important;
            padding-left: 10px;
            position: relative;
            top: -1px;
          }

          .el-select__caret {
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

      .departWra {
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
          .icon-down {
            position: absolute;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }
    }

    .bottom-section {
      height: calc(100vh - 120px);
      box-sizing: border-box;
      padding: 13px;

      .right-btn {
        text-align: right;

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
      }

      ::v-deep .table-wrapper {
        padding: 15px 30px 0;
        background: #fff;
        height: calc(100% - 68px);
        overflow-y: auto;

        .companyNameTag,
        .companyName {
          float: left;
          font-size: 12px;
          color: #222222;
          padding: 2px 5px;
          line-height: 16px;
        }

        .companyNameTag {
          font-weight: 400;
          font-size: 12px;
          box-sizing: border-box;
          width: 34px;
          height: 18px;
          line-height: 14px;
        }

        .companyNameTag-company {
          background: rgba(0, 153, 255, 0.1);
          color: #1C86FF;
        }

        .companyNameTag-person {
          background: rgba(255, 153, 0, 0.1);
          color: #FF9900;
        }

        .companyName {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .applicantBox {
          display: flex;
        }

        .Tag {
          max-width: 100%;
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          background: rgba(255, 114, 0, 0.1);
          padding: 2px 4px;
          box-sizing: border-box;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .uploadFile {
          display: inline-block;
          font-size: 12px;
          color: #666;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
        }

        .checkDetail {
          margin-top: 8px;
          display: block;
        }

        .checkDetail:hover {
          color: #ff7200;
        }

        .el-table th.el-table__cell {
          background-color: #fff !important;
        }

        .tm-info-cont {
          max-width: 300px;
          @include no-wrap;
          color: #666666;
          line-height: 20px;

          li {
            @include no-wrap;
            color: #222;
            line-height: 23px;
          }
        }

        .tm-info-cont-only {
          height: 46px;
        }

        .show-all-record {
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          padding-right: 10px;
        }
      }

      .custom-div {
        /* Custom styling for custom div */
      }

      .towRow {
        p {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          cursor: pointer;
        }
      }

      .paymentStatus {

        .uploadFile,
        .reloadFile {
          cursor: pointer;
          text-decoration: underline;
          color: #1C86FF;
          margin-left: 10px;

          img {
            display: inline-block;
            width: 14px;
            height: 14px;
            margin-right: 4px;
            vertical-align: sub;
          }
        }

        .reloadFile {
          color: #999;
        }

      }

      .recorded {
        display: inline-block;
        width: 68px;
        height: 24px;
        line-height: 24px;
        background: rgba(34, 204, 136, 0.05);
        border-radius: 2px;
        border: 1px solid #22CC88;
        color: #22CC88;
        cursor: pointer;
      }

      .recorded:hover {
        background: #22CC88;
        color: #fff;
      }
    }

    ::v-deep .el-table td.el-table__cell {
      font-size: 12px;
    }

    .pagination {
      display: flex;
      justify-content: flex-end;
      padding: 10px 30px;
      background-color: #fff;
    }
  }

  ::v-deep .el-table .cell {
    font-size: 12px;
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

  .confirmDialog {
    ::v-deep .el-dialog {
      margin-top: 15vh !important;
    }

    ::v-deep .el-dialog__body {
      padding: 40px 40px 20px !important;
    }

    ::v-deep .el-dialog__header {
      padding: 0;
      height: 16px;
      box-shadow: none;
    }

    .btn:nth-of-type(2) {
      background: #FF6655;
    }

    .btn:nth-of-type(2):hover {
      opacity: 0.8;
    }
  }

  ::v-deep .el-dialog__header {
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
  }

  // tooltip黑箭头
  .el-tooltip__popper .popper__arrow {
    border-width: 0 !important;
  }

  /* 更改背景色 */
  .el-tooltip__popper.is-dark {
    background: #fff !important;
    color: #000;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.3);
  }

  /* 更改箭头颜色 */
  .el-tooltip__popper[x-placement^=top] .popper__arrow::after {
    border-top-color: #fff !important;
  }

  .el-tooltip__popper[x-placement^=top] .popper__arrow {
    border-top-color: #fff !important;
  }

  ::v-deep .imgShowDialog {

    .el-dialog__body,
    .el-dialog__header {
      padding: 0;
    }

    .imgCon {
      width: 550px;
      height: 400px;
      padding: 10px;
      box-sizing: border-box;

      img {
        width: 100%;
        height: 100%;
        max-width: 550px;
        max-height: 400px;
        object-fit: contain;
      }
    }

  }

  .show-more-tm-info {
    display: inline-block;
    color: #999;
    cursor: pointer;
    min-width: 145px;
    box-sizing: border-box;

    ul {
      max-width: 300px;
      max-height: 300px;
      overflow-y: scroll;
      color: #666666;
      line-height: 20px;
      padding: 10px;

      li {
        @include no-wrap;
        color: #666;
        line-height: 23px;
        font-size: 12px;
      }
    }
  }

  .tips {
    position: absolute;
    top: 56px;
    left: 0px;
    display: flex;
    width: 100%;
    height: 38px;
    background: rgba(255, 102, 85, 0.1);
    box-sizing: border-box;
    padding: 10px 24px 10px 16px;

    img {
      display: inline-block;
      width: 14px;
      height: 14px;
      margin-right: 5px;
      margin-top: 2px;
    }

    span {
      font-weight: 400;
      font-size: 12px;
      color: #FF6655;
      line-height: 18px;
    }
  }

  .content {
    margin-top: 24px;
    padding: 0 10px;

    .butBox {
      width: 100%;
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;

      .success,
      .fail {
        width: 172px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background: rgba(34, 204, 136, 0.06);
        border-radius: 4px;
        border: 1px solid #22CC88;
        font-weight: 500;
        font-size: 14px;
        color: #22CC88;
        cursor: pointer;
        position: relative;
      }

      .fail {
        background: rgba(255, 102, 85, 0.08);
        border: 1px solid #FF6655;
        color: #FF6655;
      }

      .success.active::after,
      .fail.active::after {
        content: "";
        position: absolute;
        right: 0;
        bottom: 0;
        width: 24px;
        height: 18px;
        background: url(@/assets/images/tradeMarkSales/subscript-success.png);
        background-size: 100% 100%;
        z-index: 1;
      }

      .fail.active::after {
        background: url(@/assets/images/tradeMarkSales/subscript-fail.png);
        background-size: 100% 100%;
      }
    }

    .el-form-item {
      margin-bottom: 0px;
    }

    ::v-deep .el-form-item__label,
    ::v-deep .el-textarea__inner {
      font-size: 12px;
    }

  }

  ::v-deep .el-button {
    width: 72px;
    height: 32px;
    padding: 5px 0;
  }

  ::v-deep .el-input__suffix {
    line-height: 27px;
  }

  .departPopoverWrapper {
    padding: 10px;
    width: 160px;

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

  ::v-deep .demo-ruleForm {
    .el-input__count {
      display: inline-block;
      height: 20px;
      line-height: 20px;
    }
  }
</style>
<style>
  .VFTooltip {
    display: inline-block;
    max-width: 50%;
    line-height: 18px;
  }

  ::-webkit-scrollbar {
    width: 4px;
    height: 10px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #ddd;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>