<!-- 成单统计 -->
<template>
  <div v-loading="homeLoading" id="receiveAccountMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 50px;background-color: #fff;width: 100%;box-shadow: rgba(12, 27, 50, 0.1) 0px 2px 8px -4px;">
      <div class="top-section">
        <div class="input-wrapper">
          <div class="prependSelect">
            <span class="label">统计年份</span>
            <el-select @change="getReceivingAccountPage" v-model="nature" placeholder="请选择" size="small"
              class="selectWra">
              <el-option v-for="(item, index) in dateOptions" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">统计维度</span>
            <el-cascader class="selectWra" :options="options" v-model="statisticalDimension"
              @change="getReceivingAccountPage" :props="{ expandTrigger: 'hover' }" clearable>
            </el-cascader>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span
        style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;background-color: #fff;">
        <div class="table-wrapper">
          <div class="tip">
            <img src="@/assets/images/common/warning05.png" alt="" />
            因残标价格较低，不参与成交统计，已自动过滤
          </div>
          <el-table class="table" :data="tableData" style="width: 100%" height="100%" :span-method="objectSpanMethod">
            <el-table-column fixed prop="name" label="部门/人员" width="98" align="center">
            </el-table-column>
            <el-table-column fixed prop="type" label="统计项目" width="130">
              <template slot-scope="scope">
                {{typeMap[scope.row.type]}}
              </template>
            </el-table-column>
            <el-table-column prop="jan" label="1月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 0 && nature == year) ? '--' : scope.row.jan=='0'?'0':scope.row.type == 1 ? scope.row.jan : '￥'+scope.row.jan}}
              </template>
            </el-table-column>
            <el-table-column prop="feb" label="2月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 1 && nature == year) ? '--' : scope.row.feb=='0'?'0':scope.row.type == 1 ? scope.row.feb : '￥'+scope.row.feb}}
              </template>
            </el-table-column>
            <el-table-column prop="mar" label="3月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 2 && nature == year) ? '--' : scope.row.mar=='0'?'0':scope.row.type == 1 ? scope.row.mar : '￥'+scope.row.mar}}
              </template>
            </el-table-column>
            <el-table-column prop="apr" label="4月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 3 && nature == year) ? '--' : scope.row.apr=='0'?'0':scope.row.type == 1 ? scope.row.apr : '￥'+scope.row.apr}}
              </template>
            </el-table-column>
            <el-table-column prop="may" label="5月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 4 && nature == year) ? '--' : scope.row.may=='0'?'0':scope.row.type == 1 ? scope.row.may : '￥'+scope.row.may}}
              </template>
            </el-table-column>
            <el-table-column prop="jun" label="6月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 5 && nature == year) ? '--' : scope.row.jun=='0'?'0':scope.row.type == 1 ? scope.row.jun : '￥'+scope.row.jun}}
              </template>
            </el-table-column>
            <el-table-column prop="jul" label="7月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 6 && nature == year) ? '--' : scope.row.jul=='0'?'0':scope.row.type == 1 ? scope.row.jul : '￥'+scope.row.jul}}
              </template>
            </el-table-column>
            <el-table-column prop="aug" label="8月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 7 && nature == year) ? '--' : scope.row.aug=='0'?'0':scope.row.type == 1 ? scope.row.aug : '￥'+scope.row.aug}}
              </template>
            </el-table-column>
            <el-table-column prop="sep" label="9月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 8 && nature == year) ? '--' : scope.row.sep=='0'?'0':scope.row.type == 1 ? scope.row.sep : '￥'+scope.row.sep}}
              </template>
            </el-table-column>
            <el-table-column prop="oct" label="10月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 9 && nature == year) ? '--' : scope.row.oct=='0'?'0':scope.row.type == 1 ? scope.row.oct : '￥'+scope.row.oct}}
              </template>
            </el-table-column>
            <el-table-column prop="nov" label="11月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 10 && nature == year) ? '--' : scope.row.nov=='0'?'0':scope.row.type == 1 ? scope.row.nov : '￥'+scope.row.nov}}
              </template>
            </el-table-column>
            <el-table-column prop="dec" label="12月" width="130" align="center">
              <template slot-scope="scope">
                {{(month < 11 && nature == year) ? '--' : scope.row.dec=='0'?'0':scope.row.type == 1 ? scope.row.dec : '￥'+scope.row.dec}}
              </template>
            </el-table-column>
            <el-table-column fixed="right" label="总计" width="136" align="center">
              <template slot-scope="scope">
                {{scope.row.total==0?'0':scope.row.type == 1 ? scope.row.total : '￥'+scope.row.total}}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </span>
    </div>
  </div>
</template>

<script>
  import {
    getOrderStatisticList
  } from '@/apis/dataStatistics/dataStatistics';
  import {
    getDataPermissionUserList
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        nature: "",
        homeLoading: false,
        statisticalDimension: null,
        salesmanList: [],
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        typeMap: {
          1: '成交商标件数',
          2: '成交金额（元）',
          3: '成交单价均价'
        },
        options: [],
        tableData: []
      };
    },
    mounted() {
      this.nature = this.year
      this.getsalesmanListPro()
    },
    components: {},
    computed: {
      ...mapState('userInfo', {
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
      dateOptions: function () {
        let timeArr = []
        for (let i = this.year; i >= 2024; i--) {
          timeArr.push({
            value: i,
            label: i + '年',
          })
        }
        return timeArr
      }
    },
    methods: {
      async getReceivingAccountPage() {
        this.getOrderStatisticList()
      },
      async getOrderStatisticList() {
        this.homeLoading = true
        let params = {
          date: this.nature,
          type: this.statisticalDimension.length == 2 ? 2 : 1,
          roleCode: this.warehouseLoginInfoOffice.roleCode,
          userIdStr: this.warehouseLoginInfoOffice.userId,
        }
        if (this.statisticalDimension.length == 2) {
          params['departmentIdStr'] = this.statisticalDimension[this.statisticalDimension.length - 1]
        }
        await getOrderStatisticList(params).then(res => {
          this.homeLoading = false
          this.tableData = res.data
        })
      },
      objectSpanMethod({
        row,
        column,
        rowIndex,
        columnIndex
      }) {
        if (columnIndex === 0) {
          if (rowIndex % 3 === 0) {
            return {
              rowspan: 3,
              colspan: 1
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0
            };
          }
        }
      },
      getsalesmanListPro() {
        this.salesmanList = [];
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'data_statistics'
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr.forEach(item => {
            item.value = item.departmentId;
            item.label = item.departmentName;
          })
          arr = arr.filter((item, index) => {
            return !arr.some((i, ind) => {
              return item.departmentId == i.departmentId && index > ind;
            });
          })
          if (this.warehouseLoginInfoOffice.roleCode == 1) {
            this.options = [{
              value: 'department',
              label: '按部门',
            }, {
              value: 'staff',
              label: '按人员',
              children: arr
            }]
            this.statisticalDimension = 'department'
          } else {
            this.options = [{
              value: 'staff',
              label: '按人员',
              children: arr
            }]
            this.statisticalDimension = ['staff', arr[0].departmentId]
          }
          this.salesmanList = arr;
          this.getOrderStatisticList()
        })
      },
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

      ::v-deep .input-wrapper,
      ::v-deep .el-cascader {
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
          width: 50px;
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

        .el-cascader {
          width: 170px;

          .el-input__inner {
            position: relative;
            top: -1px;
          }

          .el-icon-arrow-down {
            position: absolute;
            top: 14px;
            right: 2px;
          }

          .is-focus {
            .el-icon-arrow-down {
              -webkit-transform: rotateZ(0deg);
              transform: rotateZ(0deg);
            }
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
        height: calc(100% - 45px);
        overflow-y: auto;

        .tip {
          line-height: 14px;
          font-size: 12px;
          color: #999999;
          margin-bottom: 10px;

          img {
            display: inline-block;
            width: 14px;
            height: 14px;
            margin: -2px 0px;
          }
        }

        .table {
          height: calc(100% - 26px) !important;

          .el-table__fixed,
          .el-table__fixed-right {
            height: calc(100% - 4px) !important;
          }

          .el-table__fixed-right {
            right: 4px !important;
          }

          th.el-table__cell {
            box-sizing: border-box;
            background: #FF7822;
            box-shadow: 2px 0px 12px 0px rgba(137, 75, 26, 0.12);
            border: 1px solid #E8DFD8;
            height: 44px;

            .cell {
              font-weight: bold;
              font-size: 13px;
              color: #FFFFFF;
            }
          }

          tr td.el-table__cell {
            box-sizing: border-box;
            border: 1px solid #E8DFD8;
            padding: 0;
            height: 38px
          }

          tr:nth-child(6n+4),
          tr:nth-child(6n+5),
          tr:nth-child(6n+6) {
            background: #FFF3E8;
            border: 1px solid #E8DFD8;
          }


          .hover-row>td.el-table__cell {
            background-color: transparent
          }

          .el-table__body tr:hover>td.el-table__cell {
            background-color: transparent
          }

          .el-table__fixed-body-wrapper {
            height: 100% !important;
          }

          .el-table__fixed-body-wrapper {
            height: calc(100% - 50px) !important;
          }
        }
      }
    }

    ::v-deep .el-table .cell {
      font-size: 12px;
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
</style>
<style lang="scss">
  .el-cascader__dropdown .el-scrollbar {
    width: 120px;
    min-width: 120px;
    height: 258px;

    .el-cascader-node {
      padding: 0 30px 0 6px;
    }

    .el-cascader-menu__wrap {
      width: 140px;
      height: 100%;
    }

    .el-cascader-menu__list {
      width: 120px;
    }

    .el-cascader-node {
      color: #333;
    }

    .el-cascader-node.in-active-path {
      color: #FF7200;
    }

    .el-cascader-node__postfix {
      color: #ddd;
    }

    .el-cascader-node.in-active-path .el-cascader-node__postfix {
      color: #FF7200;
    }

    .el-cascader-node.is-active {
      color: #FF7200;

      .el-icon-check {
        display: none;
      }
    }
  }

  .el-scrollbar:nth-last-child(1) {
    .el-cascader-node {
      padding: 0 10px 0 6px !important;
    }
  }

  /* 底部滚动条的高度*/
  ::-webkit-scrollbar {
    height: 4px !important;
    width: 4px !important;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #E5E5E5;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>