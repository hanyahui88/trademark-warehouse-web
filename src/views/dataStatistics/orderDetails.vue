<!-- 成单明细 -->
<template>
  <div v-loading="homeLoading" id="receiveAccountMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 50px;background-color: #fff;width: 100%;box-shadow: rgba(12, 27, 50, 0.1) 0px 2px 8px -4px;">
      <div class="top-section">
        <div class="input-wrapper">
          <div class="prependSelect">
            <span class="label">成单客户</span>
            <el-input v-model="vague1" class="name" size="small" placeholder="请输入客户标签/客户名称/客户联系人名查询">
              <i slot="suffix" class="search" @click="getReceivingAccountPage"></i>
            </el-input>
          </div>
          <div class="prependSelect">
            <span class="label">成单时间</span>
            <el-date-picker v-model="consultDate" class="datePicker" type="daterange" :picker-options="pickerOptions"
              size="small" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd"
              @change="getReceivingAccountPage">
            </el-date-picker>
          </div>
          <div class="prependSelect">
            <span class="label">业务部门</span>
            <el-select @change="getsalesmanList" v-model="departmentVal" placeholder="请选择" size="small"
              class="selectWra">
              <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) in departmentList"
                :key="index"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">业务员</span>
            <el-select @change="salesmanChange" multiple collapse-tags v-model="salesmanVal" placeholder="请选择"
              size="small" class="selectWra multipleSelect">
              <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) in salesmanList"
                :key="index"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">成单商标</span>
            <el-input v-model="vague2" class="name" size="small" placeholder="输入商标名/申请号查询">
              <i slot="suffix" class="search" @click="getReceivingAccountPage"></i>
            </el-input>
          </div>
          <div class="prependSelect">
            <span class="label">商标属性</span>
            <el-select @change="getReceivingAccountPage" v-model="tradeMkAttr" placeholder="请选择" size="small"
              class="selectWra">
              <el-option v-for="(item, index) in attrNameArr" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span
        style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;background-color: #fff;">
        <div class="table-wrapper">
          <el-table class="table" tooltip-effect="light" :data="tableData" style="width: 100%" height="100%"
            empty-text="暂无信息">
            <el-table-column prop="date" label="商标名/类别" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <p>{{ scope.row.brandName }}</p>
                <p>{{ renderCls(scope.row.intCls) }}</p>
              </template>
            </el-table-column>
            <el-table-column prop="regNo" label="商标注册号" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column prop="attrName" label="商标属性" width="120" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column prop="orderDate" label="成单日期" width="135">
            </el-table-column>
            <el-table-column prop="orderPrice" label="成单金额">
              <template slot-scope="scope">
                {{ scope.row.orderPrice?'￥'+scope.row.orderPrice:'--' }}
              </template>
            </el-table-column>
            <el-table-column prop="departmentName" label="业务部门" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column prop="businessName" label="业务员" :show-overflow-tooltip="true">
            </el-table-column>
            <el-table-column prop="buyerName" label="成单客户">
              <template slot-scope="scope">
                <span style="display: flex;align-items: center;max-width: 100%;">
                  <el-tooltip class="item" effect="light" :content="scope.row.buyerName" placement="top">
                    <span style="white-space: nowrap;overflow: hidden;text-overflow: ellipsis;flex: 1;">
                      {{ scope.row.buyerName }}
                    </span>
                  </el-tooltip>
                  <span class="tag" v-if="scope.row.label">{{ scope.row.label }}</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="contactName" label="客户联系人" :show-overflow-tooltip="true" width="100px">
              <template slot-scope="scope">
                <div style="display: inline-block;vertical-align: middle;">
                  {{ scope.row.contactName?scope.row.contactName:'' }}
                </div>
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
    getDataPermissionUserList
  } from '@/apis/trademarkSales/consultMag';
  import {
    getOrderStatisticDetailList
  } from '@/apis/dataStatistics/dataStatistics';
  import {
    getBaseAttrList,
  } from '@/apis/basicSetting/basicSetting';
  import {
    mapState
  } from 'vuex';
  import GPagination from '@/components/g-pagination';
  import {
    sysDict,
  } from "@/apis/common/common";
  export default {
    data() {
      return {
        homeLoading: false,
        departmentList: [],
        salesmanList: [{
          dictValue: 'all',
          dictLabel: '全部人员'
        }],
        departmentVal: '',
        salesmanVal: 'all',
        tradeMkAttr: '',
        tableData: [],
        attrNameArr: [],
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        vague1: '',
        vague2: '',
        salesmanCheckAll: true,
        categoryOptions: [],
        pickerOptions: {
          shortcuts: [{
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
          }, ]
        },
        consultDate: null,
      };
    },
    mounted() {
      let date = new Date();
      let year = date.getFullYear();
      let monA = '';
      let monB = '';
      let da = '';
      if (date.getMonth() + 1 < 10) {
        monA = "0" + (date.getMonth() + 1);
      } else {
        monA = date.getMonth() + 1;
      }
      if (date.getMonth() < 10) {
        monB = "0" + date.getMonth();
      } else {
        monB = date.getMonth();
      }
      if (date.getDate() < 10) {
        da = "0" + date.getDate();
      } else {
        da = date.getDate();
      }
      let timeA = `${year}-${monB}-${da}`;
      let timeB = `${year}-${monA}-${da}`;
      this.consultDate = [timeA, timeB];
      this.getdepartmentListPro();
      this.getBaseAttrList()

      this.categoryOptions = [];
      sysDict({
        dictType: "BRAND_CLASS"
      }).then(res => {
        if (res.code == "00000") {
          this.categoryOptions = res.data;
        }
      });
    },
    components: {
      GPagination
    },
    computed: {
      ...mapState('userInfo', {
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
    },
    methods: {
      // 渲染商标类别
      renderCls(cls) {
        let label = "";
        this.categoryOptions.forEach(item => {
          if (cls == item.dictValue) {
            label = item.dictLabel;
          }
        });
        return label;
      },
      async getBaseAttrList() {
        await getBaseAttrList({
          pageNo: 1,
          pageSize: 500,
        }).then(res => {
          let num = 1
          res.data.records.forEach(element => {
            element['idNum'] = num++
          });
          res.data.records.unshift({
            idStr: "",
            status: 1,
            name: "全部"
          })
          this.attrNameArr = []
          res.data.records.forEach(element => {
            if (element.status) {
              this.attrNameArr.push(element)
            }
          });
        })
      },
      async getReceivingAccountPage() {
        this.getOrderStatisticDetailList()
      },
      salesmanChange(val) {
        if (!this.salesmanCheckAll) {
          if ((val.length == this.salesmanList.length - 1) && (val.indexOf('all') == -1)) {
            this.salesmanVal.push('all')
          }
          if (val.indexOf('all') > -1) {
            this.salesmanCheckAll = true
            this.salesmanVal = []
            this.salesmanList.forEach(element => {
              this.salesmanVal.push(element.dictValue)
            });
          }
        } else {
          this.salesmanCheckAll = false
          if (val.indexOf('all') == -1) {
            this.salesmanVal = []
          } else {
            this.salesmanVal = this.salesmanVal.filter(item => item != 'all')
          }
        }
        this.getReceivingAccountPage()
      },
      getdepartmentListPro() {
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'data_statistics'
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          let arr1 = JSON.parse(JSON.stringify(arr))
          let arr2 = JSON.parse(JSON.stringify(arr))
          arr1.forEach(item => {
            item.dictValue = item.departmentId;
            item.dictLabel = item.departmentName;
          })
          arr1 = arr1.filter((item, index) => {
            return !arr1.some((i, ind) => {
              return item.departmentId == i.departmentId && index > ind;
            });
          })
          arr1.unshift({
            dictValue: '',
            dictLabel: '全部部门'
          })
          this.departmentList = arr1;

          arr2 = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr2.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.name;
          })
          arr2.unshift({
            dictValue: 'all',
            dictLabel: '全部人员'
          })
          this.salesmanList = arr2;
          this.salesmanVal = []
          arr2.forEach(element => {
            this.salesmanVal.push(element.dictValue)
          });
          this.getReceivingAccountPage()
        })
      },
      getsalesmanList() {
        this.salesmanVal = ''
        this.salesmanCheckAll = true
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'data_statistics',
          departmentId: this.departmentVal
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.name;
          })
          arr.unshift({
            dictValue: 'all',
            dictLabel: '全部人员'
          })
          this.salesmanList = arr;
          this.salesmanVal = []
          arr.forEach(element => {
            this.salesmanVal.push(element.dictValue)
          });
          this.getReceivingAccountPage()
        })
      },
      getOrderStatisticDetailList() {
        this.homeLoading = true
        let salesmanVal = this.salesmanVal.filter(item => item != 'all')
        getOrderStatisticDetailList({
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
          orderDateStart: this.consultDate ? this.consultDate[0] : '',
          orderDateEnd: this.consultDate ? this.consultDate[1] : '',
          businessUserIdStr: salesmanVal,
          orderUser: this.vague1,
          orderBrand: this.vague2,
          relateAttrId: this.tradeMkAttr
        }).then(res => {
          this.homeLoading = false
          this.tableData = res.data.records
          this.labelPagination.total = res.data.total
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

      .el-date-editor {
        border: none !important;
        height: 27px;
        width: 230px;
      }

      ::v-deep .input-wrapper,
      ::v-deep .el-cascader {
        display: flex;
        align-items: center;

        .name {
          height: 29px;
          width: 362px;

          .el-input__inner {
            box-sizing: border-box;
            padding: 5px;
            width: 355px;
            height: 27px;
            font-size: 12px;
            margin-right: 10px;
            padding-right: 30px;
            border: none !important;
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

      ::v-deep .input-wrapper {
        display: flex;
        flex-wrap: wrap;
        width: 1140px;
        height: 66px;
        align-content: space-between;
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

        .multipleSelect {
          width: 150px;

          .el-select__tags {
            display: flex;
            align-items: center;
            flex-direction: row;
            flex-wrap: nowrap;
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
      height: calc(100vh - 154px);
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

        .table {
          height: 100% !important;

          .el-table__empty-text {
            margin-top: 200px;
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
            height: 52px
          }

          .trademkA {
            color: #3710EE;
          }

          .trademkB {
            color: #FC351F;
          }

          .trademkC {
            color: #1C86FF;
          }

          .trademkD {
            color: #FF9900;
          }

          .tag {
            display: inline-block;
            font-size: 12px;
            color: #FF7200;
            height: 20px;
            line-height: 20px;
            background: rgba(255, 114, 0, 0.1);
            border-radius: 2px;
            text-align: center;
            margin-left: 10px;
            padding: 0 5px;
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