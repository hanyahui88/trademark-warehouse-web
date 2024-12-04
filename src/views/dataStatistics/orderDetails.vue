<!-- 成单明细 -->
<template>
  <div v-loading="homeLoading" id="receiveAccountMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 50px;background-color: #fff;width: 100%;box-shadow: rgba(12, 27, 50, 0.1) 0px 2px 8px -4px;">
      <div class="top-section">
        <div class="input-wrapper">
          <div class="prependSelect">
            <span class="label">成交客户</span>
            <el-input v-model="vague1" @change="getReceivingAccountPage" class="name" size="small"
              placeholder="请输入客户标签/客户名称/客户联系人名查询">
              <i slot="suffix" class="search" @click="getReceivingAccountPage"></i>
            </el-input>
          </div>
          <div class="prependSelect">
            <span class="label">成交时间</span>
            <el-date-picker v-model="consultDate" class="datePicker" type="daterange" :picker-options="pickerOptions"
              size="small" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
              value-format="yyyy-MM-dd HH:mm:ss" @change="getReceivingAccountPage">
            </el-date-picker>
          </div>
          <div class="prependSelect">
            <span class="label">业务部门</span>
            <el-cascader class="selectWra" :options="options" :props="{ expandTrigger: 'hover' }" clearable>
            </el-cascader>
          </div>
          <div class="prependSelect">
            <span class="label">成交商标</span>
            <el-input v-model="vague2" @change="getReceivingAccountPage" class="name" size="small"
              placeholder="输入商标名/申请号查询">
              <i slot="suffix" class="search" @click="getReceivingAccountPage"></i>
            </el-input>
          </div>
          <div class="prependSelect">
            <span class="label">商标属性</span>
            <el-select @change="getReceivingAccountPage" v-model="nature" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="2024年" value="2024"></el-option>
              <el-option label="2023年" value="2023"></el-option>
              <el-option label="2022年" value="2022"></el-option>
              <el-option label="2021年" value="2021"></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span
        style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;background-color: #fff;">
        <div class="table-wrapper">
          <el-table class="table" :data="tableData" style="width: 100%" empty-text="暂无信息">
            <el-table-column prop="date" label="商标名/类别">
              <template slot-scope="scope">
                <p>{{ scope.row.province }}</p>
                <p>{{ scope.row.province }}</p>
              </template>
            </el-table-column>
            <el-table-column prop="province" label="商标注册号">
            </el-table-column>
            <el-table-column prop="province" label="商标属性" width="120">
              <template slot-scope="scope">
                <span class="trademkA">{{ scope.row.province }}</span>
                <span class="trademkB">{{ scope.row.province }}</span>
                <span class="trademkC">{{ scope.row.province }}</span>
                <span class="trademkD">{{ scope.row.province }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="province" label="成交日期">
            </el-table-column>
            <el-table-column prop="province" label="成交金额">
            </el-table-column>
            <el-table-column prop="province" label="业务部门">
            </el-table-column>
            <el-table-column prop="province" label="业务员">
            </el-table-column>
            <el-table-column prop="province" label="成交客户">
              <template slot-scope="scope">
                <span style="display: flex;align-items: center;max-width: 100%;">
                  <span style="white-space: nowrap;overflow: hidden;text-overflow: ellipsis;flex: 1;">
                    {{ scope.row.province }}
                  </span>
                  <span class="tag">{{ scope.row.province }}</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="province" label="客户联系人">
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
                    style="display: inline-block;vertical-align: middle;text-decoration: underline;cursor: pointer;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">
                    {{ scope.row.province.length>0?scope.row.province:scope.row.name }}
                  </div>
                </el-tooltip>
                <div style="display: inline-block;vertical-align: middle;">
                  {{ scope.row.province.length>0?'/'+scope.row.province:'' }}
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
  import GPagination from '@/components/g-pagination';
  export default {
    data() {
      return {
        nature: "",
        status: '',
        homeLoading: false,
        options: [{
          value: 'zhinan',
          label: '指南',
          children: [{
            value: 'shejiyuanze',
            label: '设计原则',
            children: [{
              value: 'yizhi',
              label: '一致'
            }, {
              value: 'fankui',
              label: '反馈'
            }, {
              value: 'xiaolv',
              label: '效率'
            }, {
              value: 'kekong',
              label: '可控'
            }]
          }, {
            value: 'daohang',
            label: '导航',
            children: [{
              value: 'cexiangdaohang',
              label: '侧向导航'
            }, {
              value: 'dingbudaohang',
              label: '顶部导航'
            }]
          }]
        }, {
          value: 'zujian',
          label: '组件',
          children: [{
            value: 'basic',
            label: 'Basic',
            children: [{
              value: 'layout',
              label: 'Layout 布局'
            }, {
              value: 'color',
              label: 'Color 色彩'
            }, {
              value: 'typography',
              label: 'Typography 字体'
            }, {
              value: 'icon',
              label: 'Icon 图标'
            }, {
              value: 'button',
              label: 'Button 按钮'
            }]
          }, {
            value: 'form',
            label: 'Form',
            children: [{
              value: 'radio',
              label: 'Radio 单选框'
            }, {
              value: 'checkbox',
              label: 'Checkbox 多选框'
            }, {
              value: 'input',
              label: 'Input 输入框'
            }, {
              value: 'input-number',
              label: 'InputNumber 计数器'
            }, {
              value: 'select',
              label: 'Select 选择器'
            }, {
              value: 'cascader',
              label: 'Cascader 级联选择器'
            }, {
              value: 'switch',
              label: 'Switch 开关'
            }, {
              value: 'slider',
              label: 'Slider 滑块'
            }, {
              value: 'time-picker',
              label: 'TimePicker 时间选择器'
            }, {
              value: 'date-picker',
              label: 'DatePicker 日期选择器'
            }, {
              value: 'datetime-picker',
              label: 'DateTimePicker 日期时间选择器'
            }, {
              value: 'upload',
              label: 'Upload 上传'
            }, {
              value: 'rate',
              label: 'Rate 评分'
            }, {
              value: 'form',
              label: 'Form 表单'
            }]
          }, {
            value: 'data',
            label: 'Data',
            children: [{
              value: 'table',
              label: 'Table 表格'
            }, {
              value: 'tag',
              label: 'Tag 标签'
            }, {
              value: 'progress',
              label: 'Progress 进度条'
            }, {
              value: 'tree',
              label: 'Tree 树形控件'
            }, {
              value: 'pagination',
              label: 'Pagination 分页'
            }, {
              value: 'badge',
              label: 'Badge 标记'
            }]
          }, {
            value: 'notice',
            label: 'Notice',
            children: [{
              value: 'alert',
              label: 'Alert 警告'
            }, {
              value: 'loading',
              label: 'Loading 加载'
            }, {
              value: 'message',
              label: 'Message 消息提示'
            }, {
              value: 'message-box',
              label: 'MessageBox 弹框'
            }, {
              value: 'notification',
              label: 'Notification 通知'
            }]
          }, {
            value: 'navigation',
            label: 'Navigation',
            children: [{
              value: 'menu',
              label: 'NavMenu 导航菜单'
            }, {
              value: 'tabs',
              label: 'Tabs 标签页'
            }, {
              value: 'breadcrumb',
              label: 'Breadcrumb 面包屑'
            }, {
              value: 'dropdown',
              label: 'Dropdown 下拉菜单'
            }, {
              value: 'steps',
              label: 'Steps 步骤条'
            }]
          }, {
            value: 'others',
            label: 'Others',
            children: [{
              value: 'dialog',
              label: 'Dialog 对话框'
            }, {
              value: 'tooltip',
              label: 'Tooltip 文字提示'
            }, {
              value: 'popover',
              label: 'Popover 弹出框'
            }, {
              value: 'card',
              label: 'Card 卡片'
            }, {
              value: 'carousel',
              label: 'Carousel 走马灯'
            }, {
              value: 'collapse',
              label: 'Collapse 折叠面板'
            }]
          }]
        }, {
          value: 'ziyuan',
          label: '资源',
          children: [{
            value: 'axure',
            label: 'Axure Components'
          }, {
            value: 'sketch',
            label: 'Sketch Templates'
          }, {
            value: 'jiaohu',
            label: '组件交互文档'
          }]
        }],
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1518 弄',
          zip: 200333
        }, {
          date: '2016-05-04',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1517 弄',
          zip: 200333
        }, {
          date: '2016-05-01',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1519 弄',
          zip: 200333
        }, {
          date: '2016-05-03',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1516 弄',
          zip: 200333
        }],
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        vague1: '',
        vague2: '',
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
        consultDate: '',
      };
    },
    mounted() {},
    components: {
      GPagination
    },
    computed: {},
    methods: {
      async getReceivingAccountPage() {},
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
        width: 1000px;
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
            width: 44px;
            height: 20px;
            line-height: 20px;
            background: rgba(255, 114, 0, 0.1);
            border-radius: 2px;
            text-align: center;
            margin-left: 5px;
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
  }

  ::-webkit-scrollbar-thumb {
    background-color: #E5E5E5;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>