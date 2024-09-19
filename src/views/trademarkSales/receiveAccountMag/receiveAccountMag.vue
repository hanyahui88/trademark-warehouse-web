<template>
  <div v-loading="homeLoading" id="receiveAccountMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 50px;background-color: #fff;width: 100%;box-shadow: rgba(12, 27, 50, 0.1) 0px 2px 8px -4px;">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input @change="getReceivingAccountPage" class="name" size="small" placeholder="公司名称/地址/联系人/税率等信息查询"
            v-model="input1">
            <i slot="suffix" class="search" @click="getReceivingAccountPage"></i>
          </el-input>
          <div class="prependSelect">
            <span class="label">性质</span>
            <el-select @change="getReceivingAccountPage" v-model="nature" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="企业" value="1"></el-option>
              <el-option label="个人" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">状态</span>
            <el-select @change="getReceivingAccountPage" v-model="status" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="启用" value="1"></el-option>
              <el-option label="禁用" value="0"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;background-color: #fff;">
        <div class="table-wrapper">
          <div class="right-btn">
            <el-button type="primary"
              v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_receive_account_add')" @click="edit(false)">
              <i class="el-icon-plus"></i> 新增</el-button>
          </div>
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;color: #222;" height="calc(100% - 32px)"
            empty-text="暂无信息">
            <el-table-column label="公司名称" width="170" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="applicantBox">
                  <div class="companyNameTag"
                    :class="scope.row.type == '1' ? 'companyNameTag-company' : 'companyNameTag-person'">
                    {{ scope.row.type == '1' ? '企业' : '个人' }}</div>
                  <div class="companyName">{{ scope.row.name }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="开票额度(万元)" width="120" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.invoiceLimit?'￥'+scope.row.invoiceLimit/100/10000:'--' }}
              </template>
            </el-table-column>
            <el-table-column label="当前余额(元)" width="150">
              <template slot-scope="scope">
                <el-tooltip class="item" effect="light" :content="''+scope.row.balance / 100" placement="top-start">
                  <span
                    style="display: inline-block;max-width: 100px;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;cursor: pointer;">
                    {{ '￥' + scope.row.balance/100 }}
                  </span>
                </el-tooltip>
                <span class="balance"
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_receive_account_update_balance')"
                  @click="modifyBalance(scope.row)"></span>
              </template>
            </el-table-column>
            <el-table-column label="地址">
              <template slot-scope="scope">
                <el-tooltip class="item" effect="light" :content="''+scope.row.address" placement="top-start">
                  <span class="towRow address">
                    {{ scope.row.address }}
                  </span>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="统一社会信用代码" width="220" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="custom-div">{{ scope.row.idNumber }}</div>
              </template>
            </el-table-column>
            <el-table-column label="税率" width="80" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.taxRate? scope.row.taxRate + '%':'--' }}
              </template>
            </el-table-column>
            <el-table-column label="联系人" width="100">
              <template slot-scope="scope">
                <el-tooltip class="item" effect="light" placement="right">
                  <div slot="content">
                    <div class="contactsInfo">
                      <div class="infoLine">
                        <div class="contactsInfo-title">联系人：</div>
                        <div class="contactsInfo-content">
                          {{ scope.row.contactName ? scope.row.contactName : scope.row.name }}
                        </div>
                      </div>
                      <div class="infoLine">
                        <div class="contactsInfo-title">电话：</div>
                        <div class="contactsInfo-content">{{ scope.row.contactPhone }}</div>
                      </div>
                      <div class="infoLine">
                        <div class="contactsInfo-title">邮箱：</div>
                        <div class="contactsInfo-content">{{ scope.row.email }}</div>
                      </div>
                    </div>
                  </div>
                  <div class="custom-div"
                    style="display: inline-block;text-decoration: underline;cursor: pointer;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;width: 100%;">
                    {{ scope.row.contactName ? scope.row.contactName : scope.row.name }}</div>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="适用部门">
              <template slot-scope="scope">
                <el-tooltip class="item" effect="light" :content="''+scope.row.applicableDepartmentNames"
                  placement="top-start">
                  <span class="towRow" style="cursor: pointer;">
                    {{ scope.row.applicableDepartmentNames }}
                  </span>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="启用"
              v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_receive_account_enable')" width="60px"
              :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div v-if="scope.row.status==0" @click="changeAble(scope.row,1)" class="disable"></div>
                <div v-if="scope.row.status==1" @click="changeAble(scope.row,0)" class="enable"></div>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100px">
              <template slot-scope="scope">
                <div class="edit" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_receive_account_update')"
                  @click="edit(scope.row)">编辑</div>
                <div class="copy" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_receive_account_copy')"
                  @click="copy(scope.row)">复制</div>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </span>
    </div>
    <!-- 编辑修改 -->
    <el-dialog class="receiveAccountWindow" :visible.sync="receiveAccountWindowShow" width="1000px" height="562px"
      :title="dialogTitle" :show-close="true" :append-to-body="false" :close-on-click-modal="false">
      <receiveaccount-window v-if="receiveAccountWindowShow" :checkRow="checkRow" @closeDialog="closeDialog">
      </receiveaccount-window>
    </el-dialog>
    <!-- 修改余额 -->
    <el-dialog class="modifyBalance" :visible.sync="modifyBalanceShow" width="380px" height="562px" title="修改余额"
      :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <el-form class="modifyBalanceForm" ref="form" :model="balance" label-width="100px" label-position="left">
        <el-form-item label="当前账号总额">
          {{ balance.invoiceLimit }}万元
        </el-form-item>
        <el-form-item label="修改余额">
          <el-input v-model="balance.num" placeholder="请输入当前余额"></el-input>元
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <el-button @click="modifyBalanceShow = false">取 消</el-button>
        <el-button type="primary" @click="updateAccountBalance(balance.invoiceLimit)">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 禁用收款账号 -->
    <el-dialog :visible.sync="disableReceAccountFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">禁用收款账号</div>
          <div class="text">禁用后将无法作为收款主体使用，确认禁用？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="disableReceAccountFlag = false">再考虑下</div>
        <div class="btn" @click="disableReceAccoun()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import GPagination from '@/components/g-pagination';
  import base from '@/utils/js/base';
  import receiveaccountWindow from './receiveAccountWindow.vue';
  import {
    getReceivingAccountPage,
    updateAccountStatus,
    updateAccountBalance
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        input1: '',
        nature: "",
        status: '',
        disableReceAccountFlag: false,
        receiveAccountWindowShow: false,
        modifyBalanceShow: false,
        tableData: [],
        dialogTitle: '',
        checkRow: null,
        changeAbleRow: null,
        changeAbleFlag: true,
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        balance: {
          id: '',
          invoiceLimit: '',
          num: ''
        },
        homeLoading: true,
      };
    },
    mounted() {
      this.getReceivingAccountPage()
    },
    components: {
      GPagination,
      receiveaccountWindow
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      handlePaginationChange() {
        this.getReceivingAccountPage()
      },
      async getReceivingAccountPage() {
        this.homeLoading = true
        await getReceivingAccountPage({
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
          type: this.nature,
          variable: this.input1,
          status: this.status
        }).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.tableData = res.data.records;
            this.labelPagination.total = res.data.total
          }
        })
      },
      edit(row) {
        this.checkRow = null
        if (row) {
          this.dialogTitle = '编辑收款账号'
          this.checkRow = row
        } else {
          this.dialogTitle = '新增收款账号'
        }
        this.receiveAccountWindowShow = true;
      },
      closeDialog() {
        this.receiveAccountWindowShow = false;
        setTimeout(() => {
          this.getReceivingAccountPage()
        }, 500);
      },
      changeAble(row, flag) {
        this.changeAbleRow = row
        this.changeAbleFlag = flag
        if (flag) {
          this.disableReceAccoun()
        } else {
          this.disableReceAccountFlag = true
        }
      },
      copy(row) {
        let accountInfo = ''
        if (row.type == 1) { //企业
          accountInfo = `公司名称：${row.name}\n` +
            `地址：${row.address}\n` +
            `税号：${row.idNumber}\n` +
            `联系人：${row.contactName}\n` +
            `电话：${row.contactPhone}\n` +
            `邮箱：${row.email}\n` +
            `开户银行：${row.bankName}\n` +
            `银行户号：${row.bankAccountNo}\n` +
            `银行卡号：${row.bankCardNo}`
        } else { //个人
          accountInfo = `姓名：${row.name}\n` +
            `地址：${row.address}\n` +
            `身份证号：${row.idNumber}\n` +
            `电话：${row.contactPhone}\n` +
            `邮箱：${row.email}\n` +
            `开户银行：${row.bankName}\n` +
            `银行户号：${row.bankAccountNo}\n` +
            `银行卡号：${row.bankCardNo}`
        }
        this.handleCopy(accountInfo)
      },
      handleCopy(value) {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.$message.success("复制成功");
      },
      async disableReceAccoun() {
        await updateAccountStatus({
          idStr: this.changeAbleRow.idStr,
          status: this.changeAbleFlag
        }).then(res => {
          if (res.success) {
            this.getReceivingAccountPage()
            if (this.changeAbleFlag == 1) {
              this.$message.success('启用账号成功');
            } else {
              this.disableReceAccountFlag = false
              this.$message.success('禁用账号成功');
            }
          }
        })
      },
      modifyBalance(row) {
        this.balance.id = row.idStr
        this.balance.invoiceLimit = row.invoiceLimit / 100 / 10000
        this.balance.num = row.balance / 100
        this.modifyBalanceShow = true
      },
      async updateAccountBalance(invoiceLimit) {
        if (invoiceLimit * 10000 < this.balance.num) {
          this.$message.warning('余额不得大于账号总额');
          return
        }
        await updateAccountBalance({
          idStr: this.balance.id,
          balance: this.balance.num * 100
        }).then(res => {
          if (res.success) {
            this.modifyBalanceShow = false
            this.getReceivingAccountPage()
            this.$message.success('提交成功');
          }
        })
      }
    }
  };
</script>

<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #receiveAccountMag {
    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      background-color: #fafafa;

      ::v-deep .input-wrapper {
        display: flex;
        align-items: center;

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
        height: 27px;
        line-height: 26px;
        background: #fff;

        &:hover {
          border: 1px solid #ff7200;
        }

        .label {
          width: 24px;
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
            height: unset;
          }


          .el-input__inner {
            border: none !important;
            height: 26px;
            line-height: 28px;
            font-size: 12px !important;
            padding-left: 10px;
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

    }

    .bottom-section {
      height: calc(100vh - 120px);
      box-sizing: border-box;
      padding: 13px;
      background-color: #f5f5f5;

      .right-btn {
        text-align: right;

        button {
          background-color: #ff7200;
          color: #fff;
          width: 100px;
          height: 32px;
          padding: 8px;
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
          margin-top: 4px;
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
          padding-left: 0;
        }

        .applicantBox {
          display: flex;
          flex-direction: column-reverse;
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

        .edit,
        .copy {
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
        }

        .copy {
          margin-left: 16px;
          color: #666;
        }

        .el-table th.el-table__cell {
          background-color: #fff !important;
        }
      }

      .custom-div {
        /* Custom styling for custom div */
      }
    }

    ::v-deep .el-table .cell {
      font-size: 12px;
    }

    .balance {
      display: inline-block;
      width: 14px;
      height: 14px;
      margin-left: 10px;
      background: url(@/assets/images/tradeMarkSales/edit.png);
      background-size: 100% 100%;
      cursor: pointer;
      position: absolute;
      top: 24px;
    }

    .towRow {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      line-height: 1.5;
      max-height: calc(1.5em * 2);
    }

    .address {
      color: #222;
      font-size: 12px;
      cursor: pointer;
    }

    .disable,
    .enable {
      display: inline-block;
      width: 32px;
      height: 18px;
      background: url(@/assets/images/tradeMarkSales/disable.png);
      background-size: 100% 100%;
      cursor: pointer;
    }

    .enable {
      background: url(@/assets/images/tradeMarkSales/enable.png);
      background-size: 100% 100%;
    }

    .pagination {
      text-align: right;
      margin: 12px 0;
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

  ::v-deep .el-dialog {
    margin-top: 10vh !important;
  }

  ::v-deep .el-dialog__body {
    padding: 0;
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
  }

  ::v-deep .el-dialog__header {
    padding: 16px 20px 12px;
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
  }

  ::v-deep .modifyBalance {
    .el-dialog {
      margin-top: 30vh !important;
    }

    .modifyBalanceForm {
      box-sizing: border-box;
      padding: 34px 24px;
      padding-top: 24px;

      .el-form-item__label,
      .el-form-item__content {
        font-size: 12px;
        color: #222;
        font-family: MicrosoftYaHei;
      }

      .el-form-item__label {
        color: #666;
      }

      .el-input {
        width: 180px;
        margin-right: 6px;
      }

      .el-input__inner {
        height: 32px;
        font-size: 14px;
        color: #FF6655;
        font-weight: bold;
      }

      .el-input__inner:focus {
        border: 1px solid #FF7200 !important;
      }

      .el-form-item {
        margin-bottom: 6px;
      }
    }

    .dialog-footer {
      display: inline-block;
      box-sizing: border-box;
      padding: 24px 30px;
      padding-top: 0;
      width: 100%;
      text-align: right;

      .el-button {
        width: 72px;
        height: 32px;
        line-height: 32px;
        padding: 0;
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

  ::v-deep .receiveAccountWindow .el-dialog__body {
    padding: 0;
  }

  .confirmDialog {
    ::v-deep .el-dialog {
      margin-top: 35vh !important;
    }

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
  }

  ::v-deep .el-dialog__title {
    font-size: 16px;
    font-family: MicrosoftYaHei;
  }

  ::v-deep .el-input__suffix {
    line-height: 27px;
  }
</style>