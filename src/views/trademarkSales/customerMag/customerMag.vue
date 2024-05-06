<template>
  <div v-loading="homeLoading" id="customerMag">
    <div style="display: inline-block;box-sizing: border-box;padding: 10px 40px;background-color: #fff;width: 100%;box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input @change="getSaleCustomerPage" class="name" size="small" placeholder="标签/公司名称/地址/联系人等信息查询"
            v-model="input1">
            <i slot="suffix" class="search" @click="getSaleCustomerPage"></i>
          </el-input>
          <div class="prependSelect">
            <span class="label">性质</span>
            <el-select @change="getSaleCustomerPage" v-model="nature" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="企业" value="1"></el-option>
              <el-option label="个人" value="2"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;">
        <div class="table-wrapper">
          <div class="right-btn">
            <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')"
              @click="edit(false)"><i class="addA"></i> 新增</el-button>
          </div>
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;" height="inherit" empty-text="暂无信息">
            <el-table-column label="公司名称" width="280" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="applicantBox">
                  <div class="companyNameTag"
                    :class="scope.row.type == '1'?'companyNameTag-company':'companyNameTag-person'">
                    {{ scope.row.type == '1' ? '企业' : '个人'}}</div>
                  <div class="companyName">{{ scope.row.name }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="标签" width="180" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div v-if="scope.row.label" class="Tag">{{ scope.row.label }}</div>
              </template>
            </el-table-column>
            <el-table-column label="地址" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.address }}
              </template>
            </el-table-column>
            <el-table-column label="税号" width="220" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="custom-div">{{ scope.row.idNumber }}</div>
              </template>
            </el-table-column>
            <el-table-column label="联系人" width="180">
              <template slot-scope="scope">
                <el-tooltip class="item" effect="light" placement="right">
                  <div slot="content">
                    <div class="contactsInfo">
                      <div class="infoLine">
                        <div class="contactsInfo-title">联系人：</div>
                        <div class="contactsInfo-content">
                          {{ scope.row.contactName?scope.row.contactName:scope.row.name }}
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
                    {{ scope.row.contactName?scope.row.contactName:scope.row.name }}</div>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100px"
              v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_update')">
              <template slot-scope="scope">
                <div class="edit" @click="edit(scope.row)">编辑</div>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
            :current-page="currentPage" :page-sizes="[10, 20, 30, 40]" :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper" :total="pageTotal"></el-pagination>
        </div>
      </span>
    </div>
    <el-dialog class="customerWindow" :visible.sync="customerWindowShow" width="1000px" height="562px"
      :title="dialogTitle" :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <customer-window v-if="customerWindowShow" :checkRow="checkRow" @closeDialog="closeDialog"></customer-window>
    </el-dialog>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import customerWindow from './customerWindow.vue';
  import {
    getSaleCustomerPage
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        input1: '',
        nature: "",
        customerWindowShow: false,
        tableData: [],
        currentPage: 1,
        pageSize: 20,
        dialogTitle: '',
        checkRow: null,
        pageTotal: 0,
        homeLoading: true,
      };
    },
    mounted() {
      this.getSaleCustomerPage()
    },
    components: {
      customerWindow
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      handleSizeChange(val) {
        this.pageSize = val;
        this.getSaleCustomerPage()
      },
      handleCurrentChange(val) {
        this.currentPage = val;
        this.getSaleCustomerPage()
      },
      async getSaleCustomerPage() {
        this.homeLoading = true
        await getSaleCustomerPage({
          pageNo: this.currentPage,
          pageSize: this.pageSize,
          type: this.nature,
          variable: this.input1,
        }).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.tableData = res.data.records;
            this.pageTotal = res.data.total
          }
        })
      },
      edit(row) {
        this.checkRow = null
        if (row) {
          this.dialogTitle = '编辑客户'
          this.checkRow = row
        } else {
          this.dialogTitle = '新增客户'
        }
        this.customerWindowShow = true;
      },
      closeDialog() {
        this.customerWindowShow = false;
        setTimeout(() => {
          this.getSaleCustomerPage()
        }, 500);
      },
    }
  };
</script>

<style lang="scss" scoped>
  #customerMag {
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
      height: calc(100vh - 118px);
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

        .edit {
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
        }

        .el-table th.el-table__cell {
          background-color: #fff !important;
        }
      }

      .custom-div {
        /* Custom styling for custom div */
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

  ::v-deep .customerWindow .el-dialog__body {
    padding: 0;
  }
</style>