<template>
  <div id="applicantMag">
    <div class="top-section">
      <div class="input-wrapper">
        <el-input class="name" size="small" placeholder="标签/公司名称/地址/税号/联系人/等信息查询" v-model="input1">
          <i slot="suffix" class="search"></i>
        </el-input>
        <div class="prependSelect">
          <span class="label">性质</span>
          <el-select v-model="nature" placeholder="请选择" size="small" class="selectWra">
            <el-option label="全部" value="all"></el-option>
            <el-option label="企业" value="company"></el-option>
            <el-option label="个人" value="individual"></el-option>
          </el-select>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <div class="table-wrapper">
        <div class="right-btn">
          <el-button type="primary" @click="edit(false)"><i class="el-icon-plus"></i> 新增</el-button>
        </div>
        <el-table :data="tableData" style="width: 100%;" height="600" empty-text="暂无信息">
          <el-table-column label="申请人名称" width="220" show-overflow-tooltip="true">
            <template>
              <div class="applicantBox">
                <div class="companyNameTag">企业</div>
                <div class="companyName">中圆国际科技有限公司中圆国际科技有限公司</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="地址">Address</el-table-column>
          <el-table-column label="邮编">Address</el-table-column>
          <el-table-column label="税号">
            <template>
              <div class="custom-div">Custom Content</div>
            </template>
          </el-table-column>
          <el-table-column label="证照信息" width="220">
            <template>
              <div style="display: flex;">
                <div @click="imgShow=true" class="imgbox">
                  <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
                </div>
                <div @click="imgShow=true" class="imgbox">
                  <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
                </div>
                <div @click="imgShow=true" class="imgbox">
                  <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
                </div>
                <div @click="imgShow=true" class="imgbox">
                  <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="联系人">
            <template>
              <el-tooltip class="item" effect="light" placement="right">
                <div slot="content">
                  <div class="contactsInfo">
                    <div class="infoLine">
                      <div class="contactsInfo-title">联系人：</div>
                      <div class="contactsInfo-content">张小雨</div>
                    </div>
                    <div class="infoLine">
                      <div class="contactsInfo-title">微信号：</div>
                      <div class="contactsInfo-content">18843990099</div>
                    </div>
                    <div class="infoLine">
                      <div class="contactsInfo-title">咨询内容：</div>
                      <div class="contactsInfo-content">内容内容内容内容内容内容内容内容内容内容内容内容内容</div>
                    </div>
                  </div>
                </div>
                <div class="custom-div" style="display: inline-block;text-decoration: underline;cursor: pointer;">Custom
                  Content</div>
              </el-tooltip>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <div class="edit" @click="edit(scope.row)">编辑</div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="pagination">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[10, 20, 30, 40]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="1000"></el-pagination>
      </div>
    </div>
    <el-dialog :visible.sync="imgShow" width="550px" top="25vh" :show-close="false" :append-to-body="false"
      :close-on-click-modal="true" class="imgShowDialog">
      <div class="imgCon">
        <img src="@/assets/images/trademarkWarehouse/img-no-data.png" alt="" />
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import store from "@/store/index";
  export default {
    data() {
      return {
        input1: '',
        nature: "all",
        tableData: [
          1, 2, 3, 4, 5, 6, 7, 8, 9
        ], // Your table data here
        currentPage: 1,
        pageSize: 10,
        imgShow: false,
      };
    },
    methods: {
      handleSizeChange(val) {
        this.pageSize = val;
      },
      handleCurrentChange(val) {
        this.currentPage = val;
      },
      edit(row) {
        console.log(row);
        let path = ''
        if (row) {
          path = '/applicantMagWindowEdit'
        } else {
          path = '/applicantMagWindowAdd'
        }
        const {
          href
        } = this.$router.resolve({
          path: path,
          query: {
            qdsToken: base.localStorageGet('whTokenValue'),
            satoken: localStorage.getItem('storageWhSaToken'),
          }
        });
        window.open(href, "_blank",
          "width=1000,height=635,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes");
      }
    }
  };
</script>

<style lang="scss">
  #applicantMag {
    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 50px;
      background-color: #fff;

      .input-wrapper {
        display: flex;
        align-items: center;

        .name {
          .el-input__inner {
            box-sizing: border-box;
            padding: 5px;
            border: 1px solid #ccc;
            width: 355px;
            height: 28px;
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

      .prependSelect {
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
          font-family: PingFangSC, PingFang SC;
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
      height: calc(100% - 100px);
      box-sizing: border-box;
      padding: 13px;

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

      .table-wrapper {
        padding: 15px 30px 0;
        background: #fff;
        /* Set your desired height */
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
          background: rgba(0, 153, 255, 0.1);
          font-weight: 400;
          font-size: 12px;
          color: #1C86FF;
          box-sizing: border-box;
          width: 34px;
          height: 18px;
          line-height: 14px;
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
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          background: rgba(255, 114, 0, 0.1);
          padding: 2px 4px;
          box-sizing: border-box;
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

      .custom-div {
        /* Custom styling for custom div */
      }
    }

    .pagination {
      display: flex;
      justify-content: flex-end;
      padding: 10px 30px;
      background-color: #fff;
    }
  }

  .imgShowDialog {

    &::v-deep .el-dialog__body,
    &::v-deep .el-dialog__header {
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
    border-top-color: #fff!important;
  }

  .el-tooltip__popper[x-placement^=top] .popper__arrow {
    border-top-color: #fff!important;
  }
</style>