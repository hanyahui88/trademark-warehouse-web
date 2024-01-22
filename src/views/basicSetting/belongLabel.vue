<template>
  <div v-loading="belongLabelLoading" class="belongLabel">
    <div class="tableTool">
      <div>
        <el-input v-model="input" placeholder="请输入标签名称，多个请用逗号分隔，回车即可搜索" suffix-icon="el-icon-search"></el-input>
        <el-tooltip class="item" effect="light" content="" placement="bottom">
          <el-button size="small" type="text" class="brandType" :class="checkedSmallType.length ? 'hasNice' : 'noNice'"
            @click="handleClick">
            {{ checkedSmallType.length ? checkedSmallType.join(',') : '商标类别' }}
            <i :class="checkedSmallType.length ? 'el-icon-close' : 'el-icon-arrow-down'"></i>
          </el-button>
          <div slot="content">
            <div class="form-info">
              <ul class="nice-classify">
                <li v-for="(item, index) in intClsListCy" :key="item.id" :class="{ 'active': item.active }"
                  @click.stop="clickActive(item, index)">
                  <span>{{ item.fullName }}</span>
                </li>
              </ul>

              <div class="btn-wrapper">
                <div class="btn cancel" @click="showOrHideFlag = false">取 消</div>
                <div class="btn" @click="showOrHideFlag = false">确 认</div>
              </div>
            </div>
          </div>
        </el-tooltip>
      </div>
      <el-button class="tableAdd" type="primary" @click="addTag()">
        <img src="@/assets/images/common/addA.png" alt="" />
        添加
      </el-button>
    </div>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="标签名称"></el-table-column>
      <el-table-column prop="address" label="商标类别"></el-table-column>
      <el-table-column prop="address" label="创建时间"></el-table-column>
      <el-table-column prop="address" label="操作" width="120">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="addTag(scope)">编辑</el-button>
          <img style="width: 16px;height: 16px;cursor: pointer;position: relative;top: 5px;" @click="deleteLabel(scope)"
            src="@/assets/images/common/icon-delete.png" alt="" />
        </template>
      </el-table-column>
    </el-table>

    <div class="label-pagination">
      <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
    </div>
    <!-- dialog -->
    <!-- 添加员工 -->
    <el-dialog title="添加标签" :visible.sync="addTagFlag" width="30%">
      <div>
        <el-form ref="form" :model="addTagForm" label-width="100px">
          <el-form-item label="标签名称：">
            <el-input placeholder="请输入15字以内" v-model="addTagForm.name"></el-input>
          </el-form-item>
          <el-form-item label="商标类别：">
            <el-select v-model="value" multiple filterable remote reserve-keyword placeholder="请选择或输入选择对应商标类别"
              :remote-method="remoteMethod" :loading="loading">
              <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-tooltip class="item" effect="dark" content="可通过输入快速查找商标类别" placement="bottom">
            <i class="el-icon-warning-outline"></i>
          </el-tooltip>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="addTagFlag = false">确认添加</el-button>
      </span>
    </el-dialog>
    <!-- 删除员工 -->
    <el-dialog :visible.sync="removeTagFlag" width="380px" :before-close="closeDialog" center :show-close="false"
      class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除标签</div>
          <div class="text">此操作将删除当前所选的标签，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlag = false">取 消</div>
        <div class="btn" @click="removeTagFlag = false">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import GPagination from '@/components/g-pagination';
  import {
    intClsList,
    groupsData
  } from '../constant'
  export default {
    name: '',
    components: {
      GPagination
    },
    data() {
      return {
        addTagFlag: false,
        removeTagFlag: false,
        addTagForm: {
          name: '',
          type: ''
        },
        value: null,
        showCloseIcon: false,
        loading: false,
        typeOptions: [],
        intClsListCy: [],
        checkedSmallType: [],
        belongLabelLoading: false,
        labelPagination: {
          pageSize: 20,
          pageNo: 1,
          total: 0
        },
        input: '',
        currentPage4: 4,
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1517 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1519 弄'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1516 弄'
        }]
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.intClsListCy = intClsList;
      // this.belongLabelLoading = true;
      // setTimeout(() => {
      //   this.belongLabelLoading = false;
      // }, 3000);
    },

    methods: {
      addTag(item) {
        this.addTagFlag = true
        console.log(item);
      },
      deleteLabel(item) {
        this.removeTagFlag = true
        console.log(item);
      },
      handlePaginationChange(params) {
        console.log({
          ...params
        });
      },
      handleClick() {
        this.checkedSmallType = []
      },
      remoteMethod(query) {
        if (query !== '') {
          this.loading = true;
        } else {
          this.typeOptions = [];
        }
      },

      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let selectId = this.checkedSmallType.indexOf(String(item.id));
          if (selectId !== -1) {
            this.checkedSmallType.splice(selectId, 1);
          }
        } else {
          item.active = true
          this.checkedSmallType = [...this.checkedSmallType]
          this.checkedSmallType.push(String(item.id))
        }
        const setData = new Set(this.checkedSmallType);
        this.checkedSmallType = [...setData];
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  .belongLabel {
    .tableTool {
      display: flex;
      flex-direction: row;
      justify-content: space-between;

      ::v-deep .el-input {
        width: 380px;
        height: 32px;
        font-size: 12px;
        margin-right: 16px;

        .el-input__inner {
          height: 32px;
        }

        .el-input__suffix-inner {
          position: relative;
          top: -2px;
        }
      }

      .brandType {
        width: unset;
        box-sizing: border-box;
        padding: 0 10px;
        height: 32px;
        background: #FFFFFF;
        border-radius: 2px;
        border: 1px solid #DDDDDD;
      }

      ::v-deep .noNice {
        color: #666;
      }

      ::v-deep .hasNice {
        color: #FF7200;
        background: rgba(255, 114, 0, 0.1);
      }

      .tableAdd {
        float: right;

        img {
          width: 12px;
          height: 12px;
          position: relative;
          top: 1px;
        }
      }
    }

    .tableInfo {
      padding-top: 10px;
      width: 100%;
    }

    .label-pagination {
      text-align: right;
      margin: 5px 0;
    }
  }

  .el-select {
    width: 100%;
  }

  .nice-classify {
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 12px;

    li {
      float: left;
      cursor: pointer;
      margin: 4px;

      span {
        width: 96px;
        height: 32px;
        box-sizing: border-box;
        line-height: 32px;
        padding-left: 8px;
        border: 1px solid #e4e4e4;
        margin-left: -1px;
        margin-top: -1px;
        display: block;
        text-align: left;
      }
    }

    .active span {
      position: relative;
      background: rgba(255, 114, 0, 0.1);
      border-radius: 1px 0px 0px 0px;
      color: #FF7200;
    }

    .haveData {
      border-color: #ffb072;
      color: #ff7200;
      background: #FFF0E5;
    }
  }

  .form-info {
    width: 950px;
  }
</style>