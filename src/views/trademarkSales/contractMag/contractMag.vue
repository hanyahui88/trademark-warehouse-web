<template>
  <div id="contractMag" v-loading="homeLoading">
    <div style="display: inline-block;box-sizing: border-box;padding: 10px 40px;background-color: #fff;width: 100%;box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input v-model="vague" @change="getContractListData" class="name" size="small" placeholder="商标名/申请号/申请人/合同编号/卖方/买方等信息查询">
            <i slot="suffix" class="search" @click="getContractListData"></i>
          </el-input>
          <div class="prependSelect">
            <span class="label">付款形式</span>
            <el-select @change="getContractListData" v-model="payType" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" :value="null"></el-option>
              <el-option label="全款" :value="1"></el-option>
              <el-option label="首尾款" :value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">审核状态</span>
            <el-select @change="getContractListData" v-model="auditType" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" :value="null"></el-option>
              <el-option label="待上传" :value="1"></el-option>
              <el-option label="待审核" :value="2"></el-option>
              <el-option label="已审核" :value="3"></el-option>
              <el-option label="未通过" :value="4"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">合同模板</span>
            <el-select @change="getContractListData" v-model="contractProperty" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" :value="null"></el-option>
              <el-option label="自有" :value="1"></el-option>
              <el-option label="对方" :value="2"></el-option>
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
              <span slot="reference" class="brandType" @click="departPopoverVisible = true, checkedDepart = belongDepartmentIds">
                {{ belongDepartmentIds.length ? `已选 ${belongDepartmentIds.length} 个` : '请选择' }}
                <i :class="belongDepartmentIds.length ? 'el-icon-arrow-down' : 'el-icon-arrow-upIcon'" class="icon-down" ></i>
              </span>
            </el-popover>
          </div>
          <div class="prependSelect">
            <span class="label">业务员</span>
            <el-select v-model="businessId" @change="changeCondition('businessId')" placeholder="请选择" size="small" style="width: 130px;" class="selectWra">
              <el-option v-for="item in salesmanList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;">
        <div class="table-wrapper" ref="tableContent">
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;color: #222;" height="100%" empty-text="暂无信息">
            <el-table-column label="生成时间" prop="createTime" min-width="15%" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="合同编号" prop="contractNo" min-width="15%" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="交易商标" min-width="14%">
              <template slot-scope="scope">
                <ul
                  class="tm-info-cont"
                  :class="{'tm-info-cont-only': scope.row.showNameList && scope.row.showNameList.length > 2}"
                >
                  <li
                    v-for="(item, index) in scope.row.showNameList.slice(0, 2)"
                    :key="index"
                    :title="calculateTmInfo(item)"
                  >
                    {{ calculateTmInfo(item) }}
                  </li>
                </ul>
                <el-popover
                  v-if="scope.row.showNameList && scope.row.showNameList.length > 2"
                  placement="left-start"
                  width="100"
                  trigger="hover"
                  class="trade-mark-cont"
                >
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
              </template>
            </el-table-column>
            <el-table-column label="交易双方" min-width="14%">
              <template slot-scope="scope">
                <p class="bsInfo">买- <span :title="scope.row.buyerName" class="ellipsis">{{ scope.row.buyerName }}</span></p>
                <p class="bsInfo">卖- <span :title="scope.row.sellerName" class="ellipsis">{{ scope.row.sellerName }}</span></p>
              </template>
            </el-table-column>
            <el-table-column label="合同金额" min-width="10%">
              <template slot-scope="scope">
                <div class="custom-div">￥ {{ scope.row.buyerTotal / 100 }}</div>
                <div class="plain-div">{{ scope.row.payType==1 ? '全款' : '首尾款' }}</div>
              </template>
            </el-table-column>
            <el-table-column label="合同模板" width="80px">
              <template slot-scope="scope">
                <div>{{ scope.row.contractProperty==1 ? '自有合同' : '对方合同' }}</div>
              </template>
            </el-table-column>
            <el-table-column label="审核状态" width="105px">
              <template slot-scope="scope">
                <span v-if="scope.row.status == 1" class="wtj">待上传</span>
                <span v-else-if="scope.row.status == 2" class="dsh">待审核</span>
                <span v-else-if="scope.row.status == 3" class="ytg">已通过</span>
                <div v-else-if="scope.row.status == 4" class="wtgWra">
                  <span class="wtg">未通过</span>
                  <el-tooltip placement="top" effect="light">
                    <div class="auditReason" slot="content">{{ scope.row.auditReason }}</div>
                    <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" style="cursor: pointer;width: 14px;
                    margin-left: 4px;" />
                  </el-tooltip>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="所属人员及部门" min-width="10%">
              <template slot-scope="scope">
                <div class="ellipsis" :title="`${scope.row.agentName}(${scope.row.departmentName})`">{{ scope.row.agentName }}({{ scope.row.departmentName }})</div>
              </template>
            </el-table-column>
            <el-table-column label="合同附件" min-width="14%" >
              <template slot-scope="scope">
                <div v-if="scope.row.attachmentDo && scope.row.attachmentDo.contractUrl" class="attActBox">
                  <span class="actBox" @click="viewFile(scope.row)"><img src="@/assets/images/tradeMarkSales/icon-ck.png" alt="" /> 查看</span>
                  <span class="actBox" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_contract_upload')" @click="reUpload(scope.row)"><img src="@/assets/images/tradeMarkSales/icon-cc.png" alt="" /> 重传</span>
                </div>
                <div v-else class="attActBox">
                  <span class="actBox" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_contract_upload')" @click="reUpload(scope.row)"><img src="@/assets/images/tradeMarkSales/icon-sc.png" alt="" /> 上传</span>
                </div>
              </template>
            </el-table-column>

            <el-table-column label="操作" width="80px">
              <template slot-scope="scope">
                <div v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_contract_update')" class="normalTxtBtn" @click="handleContract('edit', scope.row)">编辑合同</div>
                <div v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_contract_delete') && scope.row.status != 3" class="plainTxtBtn" @click="handleContract('del', scope.row)">删除合同</div>
                <div v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_contract_check') && scope.row.status == 2" class="normalTxtBtn" @click="handleContract('audit', scope.row)">审核合同</div>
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
        <div class="pagination">
          <g-pagination :query-params="homePagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </span>
    </div>
    <el-dialog :visible.sync="imgShow" width="550px" top="25vh" :show-close="false" :append-to-body="false"
      :close-on-click-modal="true" class="imgShowDialog">
      <div class="imgCon">
        <img :src="watchUrl" alt="" />
      </div>
    </el-dialog>

    <!-- 删除 -->
    <el-dialog :visible.sync="delDiaVisible" width="380px" center :show-close="false" top="25vh" :close-on-click-modal="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">此操作将删除当前合同及订单，删除后不可恢复，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="delDiaVisible = false">取 消</div>
        <div class="btn" @click="confirmDel()">确 认</div>
      </div>
    </el-dialog>

    <el-dialog v-dialogDrag :visible.sync="showAuditDiaVisible" width="420px" top="20vh"
      title="合同审核" :show-close="true" :append-to-body="false"
      :close-on-click-modal="false" class="auditContractDia" @close="handleCloseAuditDia()">
      <div class="dialogContent">
        <div class="tmpWra">
          <div class="crtLabel">审核意见</div>
          <div class="crtCon">
            <el-radio-group v-model="auditResult">
              <el-radio v-for="(item) in auditList" :label="item.dictValue" :key="item.dictValue">{{item.dictLabel}}</el-radio>
            </el-radio-group>
          </div>
        </div>
        <div class="tmpWra" style="align-items: normal;" v-if="auditResult == 4">
          <div class="crtLabel" style="padding-top: 5px;">未通过原因</div>
          <div class="crtCon">
            <el-input v-model="auditReason" class="mulIpt" type="textarea" rows="4" placeholder="请输入，200字以内" maxlength="200" show-word-limit resize="none"></el-input>
          </div>
        </div>
        <div class="footer">
          <div>
            <el-button class="btn" size="small" type="plain" @click="handleCloseAuditDia()">取消</el-button>
            <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleAuditDia()">确认</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <contract-upload-dia :show-visible="showContractUploadDia" :current-info="currentInfo" @closeDialog="closeDialog" @updateSuccess="refreshContractList"></contract-upload-dia>
  </div>
</template>

<script>
import GPagination from '@/components/g-pagination';
import pdf from "@/assets/images/common/icon-pdf.png";
import ContractUploadDia from './components/contractUploadDia.vue';
import {
  queryContractList, deleteContract, checkContract
} from '@/apis/trademarkSales/contractMag';
import { getDepartmentTreeByUserId, getDataPermissionUserList,  } from '@/apis/trademarkSales/consultMag';
import {
  mapState
} from 'vuex';
export default {
  data() {
    return {
      baseUrl: 'https://tm-other.oss-cn-beijing.aliyuncs.com/',
      pdf: pdf,
      vague: '',
      payType: null,
      auditType: null,
      contractProperty: null,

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
      departmentList: [],
      salesmanList: [],
      belongDepartmentIds: [],
      businessId: null,


      tableData: [],
      watchUrl: '',
      homePagination: {
        pageSize: 100,
        pageNo: 1,
        total: 0
      },
      imgShow: false,
      homeLoading: false,

      currentInfo: null,
      showContractUploadDia: false,

      delDiaVisible: false,

      showAuditDiaVisible: false,
      auditResult: '',
      auditReason: '',
      auditList: [{dictLabel: '通过',dictValue: '3'},{dictLabel: '不通过',dictValue: '4'}],
    };
  },
  mounted() {
    this.getDepartmentList();
    this.getSalesmanList();
    // setTimeout(() => {
    //   this.getContractListData();
    // }, 500);
  },
  components: {
    GPagination,
    ContractUploadDia,
  },
  computed: {
    ...mapState('userInfo', {
      rolePermissionList: state => state.rolePermissionList,
      warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
    }),
  },
  methods: {
    async getContractListData() {
      this.homeLoading = true;
      await queryContractList({
        pageNo: this.homePagination.pageNo,
        pageSize: this.homePagination.pageSize,
        payType: this.payType,
        status: this.auditType,
        contractProperty: this.contractProperty,
        vague: this.vague,
        belongDepartmentIds: this.belongDepartmentIds,
        businessId: this.businessId,
      }).then(res => {
        this.homeLoading = false
        if (res.success) {
          this.homePagination.total = res.data.total;
          this.tableData = res.data.records;
        }
      })
    },
    handlePaginationChange(params) {
      this.homePagination = params;
      this.getContractListData();
    },
    
    getDepartmentList(){
      this.departmentList = [];
      this.belongDepartmentIds = [];
      getDepartmentTreeByUserId({}).then(res => {
        this.departmentList = res.data || [];
        const keys = this.getAllNodeKeys(this.departmentList);
        this.$refs.departTree.setCheckedKeys(keys);
        this.belongDepartmentIds = keys;
        // this.departmentList.forEach(item=>{
        //   this.belongDepartmentIds.push(item.idStr);
        // })
        this.$nextTick(()=>{
          this.getContractListData();
        })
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
      this.belongDepartmentIds = arr;
      this.departPopoverVisible = false;
      this.$refs['departPopover'].doClose();
    },
    changeCondition(type){
      if(type=='department'){
        this.confirmDepart();
      }
      this.getContractListData();
    },

    calculateTmInfo(ele){
      return ele.name + '-' + ele.intCls + '类';
    },
    viewAttachment(url) {
      if (url.indexOf('.pdf') == -1) {
        this.watchUrl = url
        this.imgShow = true
      } else {
        let httpsUrl = url.replace('http://', 'https://')
        fetch(httpsUrl)
          .then(response => response.blob()) // 获取Blob对象
          .then(blob => {
            const objectUrl = URL.createObjectURL(blob); // 创建可下载的URL
            const link = document.createElement('a'); // 创建a标签
            link.href = objectUrl;
            link.download = '合同附件'; // 设置下载的文件名
            document.body.appendChild(link); // 将a标签添加到DOM中
            link.click(); // 触发点击事件，开始下载
            document.body.removeChild(link); // 下载完成后移除a标签
          })
          .catch(error => console.error(error));
      }
    },
    reUpload(row){
      this.currentInfo = row;
      this.showContractUploadDia = true;
    },
    viewFile(obj){
      let fileUrl = obj.attachmentDo.contractUrl.indexOf("http://") > -1 || obj.attachmentDo.contractUrl.indexOf("https://") > -1 ? obj.attachmentDo.contractUrl : this.baseUrl + obj.attachmentDo.contractUrl;
      window.open(fileUrl, "_blank");
    },
    handleContract(type,row){
      if(type == 'edit'){
        this.$router.push({
          path: '/contractGenerate',
          query: {
            contractNo: row.contractNo,
            type: 'edit'
          }
        })
      } else if(type == 'del'){
        this.currentInfo = row;
        this.delDiaVisible = true;
      } else if(type=='audit'){
        this.currentInfo = row;
        this.showAuditDiaVisible = true;
      }
    },
    confirmDel(){
      this.homeLoading = true;
      deleteContract({contractNo: this.currentInfo.contractNo}).then(res=>{
        this.homeLoading = false;
        if(res.code=='00000'){
          this.$message.success('删除成功');
          this.closeDialog();
          this.refreshContractList();
        }
      })
    },
    handleCloseAuditDia(){
      this.currentInfo = null;
      this.auditResult = '';
      this.auditReason = '';
      this.showAuditDiaVisible = false;
    },
    handleAuditDia(){
      if(!this.auditResult){
        this.$message.error('请选择审核意见');
        return;
      }
      if(this.auditResult == '4' && !this.auditReason){
        this.$message.error('请输入未通过原因');
        return;
      }
      let params = {
        contractNo: this.currentInfo.contractNo,
        status: this.auditResult,
        auditReason: this.auditReason
      }
      this.homeLoading = true;
      checkContract(params).then(res=>{
        this.homeLoading = false;
        if(res.code=='00000'){
          this.$message.success('操作成功');
          this.refreshContractList();
          this.handleCloseAuditDia();
        }
      })
    },
    refreshContractList(){
      this.homePagination.pageNo = 1;
      this.getContractListData();
    },
    closeDialog(){
      this.currentInfo = null;
      this.delDiaVisible = false;
      this.showContractUploadDia = false;
    },
  }
};
</script>

<style lang="scss" scoped>

.departPopoverWrapper{
  padding: 10px;
  width: 168px;
  box-sizing: border-box;
  .departWra{
    height: 300px;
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

  #contractMag {
    .ellipsis{
      display: inline-block;
      width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: normal;
    }
    .mulEllipsis{
      word-break: break-all;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
    }
    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      background-color: #fafafa;

      ::v-deep .el-input__suffix {
        line-height: 27px;
      }
      ::v-deep .input-wrapper {
        display: flex;
        align-items: center;

        .name {
          height: 30px;
          .el-input__inner {
            box-sizing: border-box;
            padding: 5px;
            border: 1px solid #ccc;
            width: 355px;
            height: 31px;
            font-size: 12px;
            margin-right: 10px;
            padding-right: 30px;
          }

          .search {
            width: 30px;
            text-align: center;
            height: 30px;
            line-height: 30px;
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

      

      .departWra{
        &::v-deep .el-popover__reference-wrapper{
          position: relative;
          // top: 3px;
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
    }


    .bottom-section {
      height: calc(100vh - 120px);
      box-sizing: border-box;
      padding: 13px;

      ::v-deep .table-wrapper {
        padding: 15px 30px 0;
        background: #fff;
        height: calc(100% - 68px);
        overflow-y: auto;

        .bsInfo{
          display: flex;
          align-items: center;
          margin-bottom: 4px;
          span{
            max-width: 80%;
          }
        }
        .plain-div{
          color: #999999;
          margin-top: 4px;
        }

        .wtj{
          display: inline-block;
          width: 60px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #FFFFFF;
          color: #FFFFFF;
          background: #FF9900;
          border-radius: 2px;
        }
        .dsh{
          display: inline-block;
          width: 60px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #FFFFFF;
          color: #FFFFFF;
          background: #1C86FF;
          border-radius: 2px;
        }
        .ytg{
          display: inline-block;
          width: 60px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #FFFFFF;
          color: #FFFFFF;
          background: #04B73E;
          border-radius: 2px;
        }
        .wtgWra{
          display: flex;
          align-items: center;
        }
        .wtg{
          display: inline-block;
          width: 60px;
          height: 20px;
          line-height: 20px;
          text-align: center;
          font-family: MicrosoftYaHei;
          font-size: 12px;
          color: #FFFFFF;
          color: #FFFFFF;
          background: #FF6655;
          border-radius: 2px;
        }

        .attActBox{
          display: flex;
          align-items: center;
          .actBox{
            display: flex;
            align-items: center;
            justify-content: center;
            width: 68px;
            height: 24px;
            line-height: 24px;
            text-align: center;
            background: #F2F2F2;
            border-radius: 4px;
            font-family: MicrosoftYaHei;
            font-size: 12px;
            color: #666666;
            cursor: pointer;
            margin-right: 8px;
            &:hover{
              opacity: 0.8;
            }
            img{
              width: 14px;
              height: 14px;
              margin-right: 2px;
            }
          }
        }

        .normalTxtBtn {
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
          margin-bottom: 6px;
        }
        .plainTxtBtn {
          display: inline-block;
          font-size: 12px;
          color: #999999;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
          margin-bottom: 6px;
        }

        .imgbox {
          display: flex;
          width: 38px;
          height: 54px;
          background: #F8F9F9;
          border-radius: 2px;
          border: 1px solid #F0F0F0;
          cursor: pointer;
          margin: 0 2px;
          justify-content: center;
          align-items: center;

          img {
            object-fit: contain;
            width: 100%;
          }
        }

        .el-table th.el-table__cell {
          background-color: #fff !important;
        }
      }
    }

    .pagination {
      display: flex;
      justify-content: flex-end;
      padding: 10px 30px;
      background-color: #fff;
    }
  }

  .tm-info-cont {
    max-width: 300px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    color: #666666;
    line-height: 20px;
    li {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      color: #222222;
      // line-height: 30px;
    }
  }
  .tm-info-cont-only {
    height: 40px;
  }
  .show-all-record{
    cursor: pointer;
    text-decoration: none;
  }
  .show-more-tm-info {
    display: inline-block;
    color: #999;
    cursor: pointer;
    min-width: 145px;
    ul {
      max-width: 300px;
      max-height: 300px;
      overflow-y: scroll;
      color: #666666;
      line-height: 20px;
      padding: 10px 20px;
      &::-webkit-scrollbar {
        width: 4px;
        height: 10px;
      }
      &::-webkit-scrollbar-thumb {
        background-color: #e4e4e4;
        border-radius: 5px;
      }
      &::-webkit-scrollbar-track {
        background-color: #fefefe;
      }
      li {
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        color: #666;
        line-height: 30px;
      }
    }
  }
  ::v-deep .el-table td.el-table__cell {
    font-size: 12px;
  }
  ::v-deep .el-table{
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

  .imgShowDialog {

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

  ::v-deep .contractWindow .el-dialog__body,
  ::v-deep .imgShowDialog .el-dialog__body {
    padding: 0;
  }

  .confirmDialog {
    ::v-deep .el-dialog__header {
      padding: 0;
      height: 0;
    }

    ::v-deep .el-dialog__body {
      padding: 40px 20px 20px !important;
    }

    .content-wrapper {
      display: flex;
      height: calc(100% - 32px);
      .el-dialog__header {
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

      img {
        width: 20px;
        height: 20px;
        margin-right: 12px;
      }

      .title {
        font-size: 14px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 600;
        color: #222222;
        margin-bottom: 8px;
      }

      .text {
        font-size: 12px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: 400;
        color: #666666;
        line-height: 18px;
      }

      .warning {
        color: #ff7200;
        font-weight: bold;
      }
    }
    .btn-wrapper {
      margin-top: 21px;
      display: flex;
      justify-content: flex-end;

      .btn {
        width: 80px;
        height: 32px;
        line-height: 30px;
        text-align: center;
        background: #ff7200;
        border-radius: 2px;
        color: #ffffff;
        font-size: 14px;
        cursor: pointer;

        &:hover {
          background: rgba(255, 114, 0, 0.8);
        }

        &:last-child {
          margin-left: 24px;
        }

      }

      .cancel {
        background: #ffffff;
        border: 1px solid #cccccc;
        color: #666666;

        &:hover {
          border: 1px solid #ffdcc0;
          background: #fff7f1;
          color: #ff7200;
        }
      }
    }

  }

  .auditContractDia {
    color: #222;
    font-family: MicrosoftYaHei !important;
    ::v-deep .el-dialog__title {
      font-weight: bold;
      font-size: $font-size-medium-x;
    }
    ::v-deep .el-dialog__body {
      padding: 0;
      box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
    }
    ::v-deep .el-dialog__header{
      padding: 16px 20px 12px;
      box-shadow: 0px 0px 4px 0px rgba(12,27,50,0.1);
    }
    .dialogContent{
      padding: 24px 30px;
      box-sizing: border-box;
      background: #fff;
      .tmpWra{
        display: flex;
        align-items: center;
        margin-bottom: 22px;
        .crtLabel{
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: bold;
          font-size: 14px;
          color: #3F3F3F;
          line-height: 19px;
          width: 80px;
        }
        .crtCon{
          &::v-deep .el-radio {
            line-height: 19px;
          }
          .mulIpt{
            width: 280px;
            font-family: MicrosoftYaHei;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            ::v-deep .el-textarea__inner {
              font-family: MicrosoftYaHei !important;
              font-size: 14px !important;
            }
          }
        }
      }
      .footer {
        text-align: right;
        margin-top: 50px;
        display: inline-block;
        width: 100%;
        .btn {
          width: 100px;
          font-size: 14px;
        }
      }
    }
  }
  .auditReason{
    width: 300px;
    box-sizing: border-box;
    padding: 5px;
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
</style>