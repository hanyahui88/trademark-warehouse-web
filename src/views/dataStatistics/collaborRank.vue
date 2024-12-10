<!-- 合作排名 -->
<template>
  <div v-loading="homeLoading" id="receiveAccountMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 50px;background-color: #fff;width: 100%;box-shadow: rgba(12, 27, 50, 0.1) 0px 2px 8px -4px;">
      <div class="top-section">
        <div class="input-wrapper">
          <div class="prependSelect">
            <span class="label">统计方式</span>
            <el-cascader @change="getReceivingAccountPage" v-model="statisticalMethod" class="selectWra"
              :options="options" :props="{ expandTrigger: 'hover' }" clearable>
            </el-cascader>
          </div>
          <div class="prependSelect">
            <span class="label">排序方式</span>
            <el-select @change="getReceivingAccountPage" clearable v-model="nature" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="默认" value=""></el-option>
              <el-option label="成单件数大到小" value="1"></el-option>
              <el-option label="成单件数小到大" value="2"></el-option>
              <el-option label="成单金额大到小" value="3"></el-option>
              <el-option label="成单金额小到大" value="4"></el-option>
              <el-option label="成单均价大到小" value="5"></el-option>
              <el-option label="成单均价小到大" value="6"></el-option>
              <el-option label="主体数量大到小" value="7"></el-option>
              <el-option label="主体数量小到大" value="8"></el-option>
            </el-select>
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
          <el-table class="table" :data="tableData" style="width: 100%" tooltip-effect="light">
            <el-table-column fixed prop="index" label="序号" width="50">
            </el-table-column>
            <el-table-column fixed prop="label  " label="标签" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span class="tag">{{ scope.row.label }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="applicantCount" label="主体数量">
            </el-table-column>
            <el-table-column prop="brandCount" label="成单件数">
            </el-table-column>
            <el-table-column prop="totalPrice" label="成单总额">
              <template slot-scope="scope">
                <span>{{ scope.row.totalPrice?'￥'+scope.row.totalPrice:'0' }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="avgPrice" label="成单均价">
              <template slot-scope="scope">
                <span>{{ scope.row.avgPrice?'￥'+scope.row.avgPrice:'0' }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <g-pagination :query-params="labelPagination" @handlePaginationChange="getReceivingAccountPage">
          </g-pagination>
        </div>
      </span>
    </div>
  </div>
</template>

<script>
  import {
    getOrderStatisticRankList
  } from '@/apis/dataStatistics/dataStatistics';
  import GPagination from '@/components/g-pagination';
  export default {
    data() {
      return {
        nature: "",
        status: '',
        homeLoading: false,
        statisticalMethod: ['total'],
        monthOptions: [{
          value: 'all',
          label: '全部月'
        }, {
          value: '12',
          label: '12月'
        }, {
          value: '11',
          label: '11月'
        }, {
          value: '10',
          label: '10月'
        }, {
          value: '09',
          label: '9月'
        }, {
          value: '08',
          label: '8月'
        }, {
          value: '07',
          label: '7月'
        }, {
          value: '06',
          label: '6月'
        }, {
          value: '05',
          label: '5月'
        }, {
          value: '04',
          label: '4月'
        }, {
          value: '03',
          label: '3月'
        }, {
          value: '02',
          label: '2月'
        }, {
          value: '01',
          label: '1月'
        }],
        tableData: [],
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
      };
    },
    mounted() {
      this.getOrderStatisticRankList()
    },
    components: {
      GPagination,
    },
    computed: {
      options: function () {
        let timeArr = []
        let year = new Date().getFullYear();
        for (let i = year; i >= 2024; i--) {
          timeArr.push({
            value: i,
            label: i,
            children: this.monthOptions
          })
        }
        return [{
          value: 'total',
          label: '总计',
        }, {
          value: 'time',
          label: '按年/月',
          children: timeArr
        }]
      }
    },
    methods: {
      async getReceivingAccountPage() {
        this.getOrderStatisticRankList()
      },
      getOrderStatisticRankList() {
        let params = {}
        if (this.statisticalMethod.length > 1) {
          if (this.statisticalMethod[this.statisticalMethod.length - 1] == 'all') {
            params['orderDateStart'] = this.statisticalMethod[this.statisticalMethod.length - 2] + '-' + '01'
            params['orderDateEnd'] = this.statisticalMethod[this.statisticalMethod.length - 2] + '-' + '12'
          } else {
            params['orderDateStart'] = this.statisticalMethod[this.statisticalMethod.length - 2] + '-' + this.statisticalMethod[this.statisticalMethod.length - 1]
            params['orderDateEnd'] = this.statisticalMethod[this.statisticalMethod.length - 2] + '-' + this.statisticalMethod[this.statisticalMethod.length - 1]
          }
        }
        if (this.nature != "") {
          switch (this.nature) {
            case '1':
              params['sort'] = '1'
              params['fieldSort'] = 'brandSort'
              break;
            case '2':
              params['sort'] = '0'
              params['fieldSort'] = 'brandSort'
              break;
            case '3':
              params['sort'] = '1'
              params['fieldSort'] = 'totalPriceSort'
              break;
            case '4':
              params['sort'] = '0'
              params['fieldSort'] = 'totalPriceSort'
              break;
            case '5':
              params['sort'] = '1'
              params['fieldSort'] = 'avgPriceSort'
              break;
            case '6':
              params['sort'] = '0'
              params['fieldSort'] = 'avgPriceSort'
              break;
            case '7':
              params['sort'] = '1'
              params['fieldSort'] = 'applicantSort'
              break;
            case '8':
              params['sort'] = '0'
              params['fieldSort'] = 'applicantSort'
              break;
            default:
              break;
          }
        }
        this.homeLoading = true
        getOrderStatisticRankList(params).then(res => {
          this.homeLoading = false
          for (let i = 0; i < res.data.records.length; i++) {
            res.data.records[i].index = this.labelPagination.pageSize * (this.labelPagination.pageNo - 1) + i + 1
          }
          this.tableData = res.data.records
          this.labelPagination.total = res.data.total
        })
      },
    },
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
          width: 150px;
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
        height: calc(100% - 68px);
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
          border: 1px solid #E4E4E4;
          border-bottom: none;

          .el-table__fixed,
          .el-table__fixed-right {
            height: 100% !important;
          }

          th.el-table__cell {
            box-sizing: border-box;
            height: 44px;

            .cell {
              font-weight: bold;
              font-size: 13px;
            }
          }

          tr td.el-table__cell {
            box-sizing: border-box;
            padding: 0;
            height: 50px
          }

          .tag {
            display: inline-block;
            font-size: 12px;
            color: #FF7200;
            height: 20px;
            line-height: 20px;
            background: rgba(255, 114, 0, 0.1);
            border-radius: 2px;
            max-width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            box-sizing: border-box;
            padding: 0 5px;
          }

          .el-table__header .el-table__cell {
            background-color: #F5F5F5;
            color: #222222;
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
      height: 258px;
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

    .selectWra {
      width: 90px;
    }

    .el-cascader-node.is-active {
      color: #FF7200;

      .el-icon-check {
        display: none;
      }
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