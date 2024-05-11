<template>
  <div v-loading="homeLoading" id="orderMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 40px;background-color: #fff;width: 100%;box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input size="small" placeholder="请输入商标名/申请号/申请人" v-model="input1" class="vagueIpt mixIpt"
            @keyup.enter.native="getSaleCustomerPage()">
            <el-select v-model="iptType" slot="prepend" class="iptType" placeholder="请选择">
              <el-option v-for="item in iptTypeOptions" :key="item.dictValue" :title="item.dictLabel"
                :label="item.dictLabel" :value="item.dictValue" style="width: 120px;"></el-option>
            </el-select>
            <img src="@/assets/images/trademarkWarehouse/icon-search-active.png" slot="append" class="searchBtn" alt=""
              @click="getSaleCustomerPage()" />
          </el-input>
          <div class="prependSelect">
            <span class="label">订单状态</span>
            <el-select @change="getSaleCustomerPage" v-model="nature" placeholder="请选择" size="small" class="selectWra">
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
              size="small" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd"
              @change="getSaleCustomerPage">
            </el-date-picker>
          </div>
          <div class="prependSelect">
            <span class="label">付款状态</span>
            <el-select @change="getSaleCustomerPage" v-model="nature" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="已支付" value="1"></el-option>
              <el-option label="未支付" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">付款形式</span>
            <el-select @change="getSaleCustomerPage" v-model="nature" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="全款" value="1"></el-option>
              <el-option label="首尾款" value="2"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;">
        <div class="table-wrapper">
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;" height="100%" empty-text="暂无信息">
            <el-table-column label="交易商标" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.address }}
              </template>
            </el-table-column>
            <el-table-column label="交易双方">
              <template slot-scope="scope">
                <span class="towRow">
                  <el-tooltip class="item" effect="light" :content="scope.row.address" placement="top-start">
                    <p>买 - 北京梦知网科技有</p>
                  </el-tooltip>
                  <el-tooltip class="item" effect="light" :content="scope.row.address" placement="top-start">
                    <p>卖 - {{ scope.row.address }}</p>
                  </el-tooltip>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="合同编号" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.address }}
              </template>
            </el-table-column>
            <el-table-column label="交易金额(元)" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="custom-div">{{ scope.row.idNumber }}</div>
              </template>
            </el-table-column>
            <el-table-column label="付款形式" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span v-if="scope.row.idNumber % 2 == 1">全款</span>
                <span v-if="scope.row.idNumber % 2 == 0">首尾款</span>
              </template>
            </el-table-column>
            <el-table-column label="下单时间" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.address }}
              </template>
            </el-table-column>
            <el-table-column label="付款状态" width="200" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span class="towRow paymentStatus">
                  <span v-if="scope.row.idNumber % 2 == 1">
                    <span v-if="false">无</span>
                    <span v-if="true">待核款<span class="reloadFile"
                        @click="watchThis('https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg')">
                        <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                      </span>
                    </span>
                  </span>
                  <span v-if="scope.row.idNumber % 2 == 0">
                    <p>
                      <span style="margin-right: 6px;">首款</span>
                      <span v-if="true">2024-01-09 15:33:33</span>
                      <span v-if="false" style="color: #999;">
                        无
                      </span>
                      <span v-if="false">
                        待核款<span class="reloadFile"
                          @click="watchThis('https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg')">
                          <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                        </span>
                      </span>
                    </p>
                    <p>
                      <span style="margin-right: 6px;">尾款</span>
                      <span v-if="false" style="color: #999;">
                        无
                      </span>
                      <span v-if="true">
                        待核款<span class="reloadFile"
                          @click="watchThis('https://other.quandashi.com/zhongyuan/logo_effect/74337254/43/74337254.jpg')">
                          <img src="@/assets/images/tradeMarkSales/icon-ck1.png" alt="" />付款凭证
                        </span>
                      </span>
                    </p>
                  </span>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="订单状态">
              <template slot-scope="scope">
                <span class="towRow">
                  <p>{{ scope.row.address }}</p>
                  <p style="cursor: pointer;text-decoration: underline;" @click="checkDetail(scope.row)">JY202402201436555</p>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120"
              v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_update')" align="center">
              <template slot-scope="scope">
                <span class="recorded" @click="recorded(scope.row)">核款</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </span>
    </div>
    <!-- 禁用收款账号 -->
    <el-dialog :visible.sync="confirmReceiptFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/error01.png" alt="" />
        <div>
          <div class="title">确认已入账？</div>
          <div class="text">是否确认该笔款项已入账？请仔细核对金额、商标、合同等一致。</div>
          <div class="text" style="color: #FF6655;">确认后不可取消。</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="confirmReceiptFlag = false">取 消</div>
        <div class="btn" @click="confirmReceipt()">确 认</div>
      </div>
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
  import GPagination from '@/components/g-pagination';
  import base from '@/utils/js/base';
  import {
    getSaleCustomerPage
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        iptType: '1',
        iptTypeOptions: [{
          dictValue: '1',
          dictLabel: '交易商标'
        }, {
          dictValue: '2',
          dictLabel: '订单编号'
        }, {
          dictValue: '3',
          dictLabel: '买方'
        }],
        input1: '',
        nature: "",
        pickerOptions: '',
        consultDate: '',
        confirmReceiptFlag: false,
        tableData: [],
        dialogTitle: '',
        labelPagination: {
          pageSize: 20,
          pageNo: 1,
          total: 0
        },
        homeLoading: true,
        uploadType: 2,
        imgShow: false,
        watchUrl: '',
      };
    },
    mounted() {
      this.getSaleCustomerPage()
    },
    components: {
      GPagination,
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      handlePaginationChange() {
        this.getSaleCustomerPage()
      },
      async getSaleCustomerPage() {
        this.homeLoading = true
        await getSaleCustomerPage({
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
          type: this.nature,
          variable: this.input1,
        }).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.tableData = res.data.records;
            this.labelPagination.total = res.data.total
          }
        })
      },
      recorded() {
        this.confirmReceiptFlag = true
      },
      confirmReceipt () { },
      checkDetail (row) {
        this.$router.push({
          path: '/orderMagDetail',
          query: {
            // id: row.id
          }
        })
      },
      watchThis(url) {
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
              link.download = '证照信息'; // 设置下载的文件名
              document.body.appendChild(link); // 将a标签添加到DOM中
              link.click(); // 触发点击事件，开始下载
              document.body.removeChild(link); // 下载完成后移除a标签
            })
            .catch(error => console.error(error));
        }
      },
    }
  };
</script>

<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #orderMag {
    .vagueIpt {
      width: 310px;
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

      .towRow {
        p {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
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
</style>