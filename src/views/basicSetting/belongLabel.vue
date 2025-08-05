<template>
  <div v-loading="belongLabelLoading" class="belongLabel">
    <div class="tableTool">
      <div>
        <el-input v-model="input" @change="search" placeholder="请输入标签名称，多个请用逗号分隔，回车即可搜索" suffix-icon="el-icon-search">
        </el-input>
        <el-popover placement="top" width="160" v-model="visible">
          <el-button slot="reference" size="small" type="text" class="brandType"
            :class="checkedSmallType.length ? 'hasNice' : 'noNice'">
            {{ checkedSmallType.length ? checkedSmallType.join(',') : '商标类别' }}
            <i :class="checkedSmallType.length ? 'el-icon-close' : 'el-icon-arrow-down'" @click.stop="niceClose()"></i>
          </el-button>
          <div>
            <div class="form-info">
              <ul class="nice-classify">
                <li v-for="(item, index) in intClsListCy" :key="item.id" :class="{ 'active': item.active }"
                  @click.stop="clickActive(item, index)">
                  <span>{{ item.fullName }}</span>
                </li>
              </ul>
              <div class="btn-wrapper">
                <div style="margin-bottom: 20px;" class="btn cancel" @click="niceClose()">重 置</div>
                <div style="margin-bottom: 20px;margin-right: 20px;" class="btn" @click="niceCheck()">确 认</div>
              </div>
            </div>
          </div>
        </el-popover>
      </div>
      <el-button class="tableAdd" type="primary" @click="addTag()">
        <img src="@/assets/images/common/addA.png" alt="" />
        添加
      </el-button>
    </div>
    <el-table class="tableInfo" :data="tableData" height="100%">
      <el-table-column prop="idNum" label="编码" width="80"></el-table-column>
      <el-table-column prop="name" label="标签名称"></el-table-column>
      <el-table-column prop="brandCategoryName" label="商标类别">
        <template slot-scope="scope">
          <span>{{ scope.row.brandCategoryNum }} - </span>
          <span>{{ scope.row.brandCategoryName }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="labelScope" label="适用范围" width="400"></el-table-column>
      <el-table-column prop="createTime" label="创建时间"></el-table-column>
      <el-table-column prop="address" label="操作" width="120">
        <template slot-scope="scope">
          <span @click="addTag(scope.row)"
            style="cursor: pointer;color: #ff7200;padding-right: 20px;vertical-align: middle;font-size: 12px;">编辑</span>
          <img style="width: 16px;height: 16px;cursor: pointer;position: relative;top: 5px;"
            @click="deleteLabel(scope.row)" src="@/assets/images/common/icon-delete.png" alt="" />
        </template>
      </el-table-column>
    </el-table>

    <div class="label-pagination">
      <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
    </div>
    <!-- dialog -->
    <!-- 添加员工 -->
    <el-dialog :title="editFlag?'编辑标签':'添加标签'" :visible.sync="addTagFlag" width="30%"
      :before-close="editBrandAttrClose">
      <div>
        <el-form ref="form" :model="addTagForm" label-width="100px">
          <el-form-item label="标签名称：" prop="name" :rules="[
            { required: true, message: '标签名称不能为空', trigger: 'blur' },
          ]">
            <el-input placeholder="请输入15字以内" maxlength="15" show-word-limit v-model="addTagForm.name"></el-input>
          </el-form-item>
          <el-form-item label="商标类别：" prop="type" :rules="[
            { required: true, message: '商标类别不能为空', trigger: 'blur' },
          ]">
            <el-select class="dialogBrandType" popper-class="dropdownTen" v-model="addTagForm.type" filterable remote
              reserve-keyword placeholder="请选择或输入选择对应商标类别" :loading="loading">
              <el-option v-for="(item,index) in intClsListCy" :key="index" :label="item.fullName" :value="item.id">
              </el-option>
            </el-select>
            <el-tooltip class="dialogTooltip" effect="light" content="可通过输入快速查找商标类别" placement="bottom">
              <i class="el-icon-warning-outline"></i>
            </el-tooltip>
          </el-form-item>
          <el-form-item label="适用范围：" prop="type">
            <el-input style="margin-top: 8px;" type="textarea" :rows="6" placeholder="请按群组+商品方式填写适用范围，如4301咖啡馆..."
              v-model="addTagForm.labelScope">
            </el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="saveBaseLabel('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 删除员工 -->
    <el-dialog :visible.sync="removeTagFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除标签</div>
          <div class="text">此操作将删除当前所选的标签，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlag = false">取 消</div>
        <div class="btn" @click="deleteById()">确 认</div>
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
  import {
    getBaseLabelList,
    saveBaseLabel,
    deleteById
  } from '@/apis/basicSetting/basicSetting';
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
          type: '',
          labelScope: '',
        },
        editFlag: false,
        delId: '',
        value: null,
        showCloseIcon: false,
        loading: false,
        typeOptions: [],
        intClsListCy: [],
        checkedSmallType: [],
        belongLabelLoading: false,
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        input: '',
        visible: false,
        searchName: '',
        currentPage4: 4,
        tableData: [],
        intClsListCyKey: 0,
        duankou: '',
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.intClsListCy = intClsList;
      this.getBaseLabelList()
    },

    methods: {
      async getBaseLabelList() {
        this.belongLabelLoading = true;
        let params = {
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
        }
        if (this.searchName.length > 0) {
          params['name'] = this.searchName
        }
        if (this.checkedSmallType.length > 0) {
          params['brandCategoryNum'] = this.checkedSmallType.join(',')
        }
        await getBaseLabelList(params).then(res => {
          let num = 1
          res.data.records.forEach(element => {
            element['idNum'] = num++
          });
          this.tableData = res.data.records
          this.labelPagination.total = res.data.total
          this.belongLabelLoading = false;
          this.searchName = ''
        })
      },
      resetPagination() {
        this.labelPagination = {
          pageSize: 100,
          pageNo: 1,
          total: 0
        };
      },
      async saveBaseLabel(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            this.belongLabelLoading = true;
            let name = ''
            this.intClsListCy.forEach(element => {
              if (this.addTagForm.type == element.id) {
                name = element.value
              }
            });
            let params = {
              name: this.addTagForm.name,
              brandCategoryName: name,
              brandCategoryNum: (Number(this.addTagForm.type) < 10 ? "0" + this.addTagForm.type : this
                .addTagForm.type) || '',
              labelScope: this.addTagForm.labelScope,
            }
            if (this.addTagForm.idStr) {
              params['idStr'] = this.addTagForm.idStr
            }
            this.resetPagination()
            await saveBaseLabel(params).then(res => {
              this.getBaseLabelList()
              this.addTagFlag = false;
              this.belongLabelLoading = false;
              if (res.code === '00000') {
                this.$message.success('保存成功');
              }
            })
          } else {
            return false;
          }
        });
      },
      async deleteById() {
        this.belongLabelLoading = true;
        await deleteById({
          idStr: this.delId
        }).then(res => {
          if (res) {
            this.resetPagination()
            this.getBaseLabelList()
            this.removeTagFlag = false
            if (res.code === '00000') {
              this.$message.success("删除成功");
            }
            this.belongLabelLoading = false;
          }
        })
      },
      search() {
        this.searchName = this.input
        this.resetPagination()
        this.getBaseLabelList()
      },
      addTag(item) {
        this.editFlag = false
        this.addTagFlag = true
        this.addTagForm = {
          name: '',
          type: ''
        }
        if (item) {
          this.editFlag = true
          this.addTagForm = {
            name: item.name,
            type: Number(item.brandCategoryNum),
            idStr: item.idStr,
            labelScope: item.labelScope
          }
        }
      },
      deleteLabel(item) {
        this.delId = item.idStr
        this.removeTagFlag = true
      },
      handlePaginationChange(params) {
        this.getBaseLabelList()
      },
      niceClose() {
        this.checkedSmallType = []
        this.intClsListCy.forEach(element => {
          element.active = false
        });
        this.resetPagination()
        this.getBaseLabelList()
        this.intClsListCyKey++
        this.visible = false
      },
      niceCheck() {
        this.resetPagination()
        this.getBaseLabelList()
        this.intClsListCyKey++
        this.visible = false
      },
      editBrandAttrClose() {
        this.addTagFlag = false
        this.$refs['form'].clearValidate();
      },
      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let selectId = this.checkedSmallType.indexOf(String(item.id < 10 ? "0" + item.id : item.id));
          if (selectId !== -1) {
            this.checkedSmallType.splice(selectId, 1);
          }
        } else {
          item.active = true
          this.checkedSmallType = [...this.checkedSmallType]
          this.checkedSmallType.push(String(item.id < 10 ? "0" + item.id : item.id))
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
    height: calc(100% - 80px);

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
    }

    .label-pagination {
      text-align: right;
      margin: 12px 0;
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

  .dialogBrandType {
    width: calc(100% - 30px) !important;
  }

  .dialogTooltip {
    position: absolute;
    top: 13px;
    right: 0;
  }

  ::v-deep .el-table {
    width: 100%;

    .el-table__header-wrapper table,
    .el-table__body-wrapper table {
      width: 100% !important;
    }

    .el-table__body,
    .el-table__footer,
    .el-table__header {
      table-layout: auto;
    }
  }
</style>
<style>
  .dropdownTen .el-select-dropdown__wrap {
    max-height: 360px !important;
  }
</style>