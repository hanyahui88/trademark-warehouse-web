<template>
  <div class="fontLibProp">
    <el-button class="tableAdd" type="primary" @click="addRepository()">
      <img src="@/assets/images/common/addA.png" alt="" />
      添加
    </el-button>
    <el-table class="tableInfo" :data="tableData" height="calc(100% - 30px)">
      <el-table-column prop="idNum" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="departmentNames" label="负责部门"></el-table-column>
      <el-table-column prop="createTime" label="创建时间"></el-table-column>
      <el-table-column prop="address" label="操作" width="120">
        <template slot-scope="scope">
          <span @click="addRepository(scope.row)"
            style="cursor: pointer;color: #ff7200;padding-right: 20px;vertical-align: middle;font-size: 12px;">编辑</span>
          <img style="width: 16px;height: 16px;cursor: pointer;position: relative;top: 5px;"
            @click="deleteLabel(scope.row)" src="@/assets/images/common/icon-delete.png" alt="" />
        </template>
      </el-table-column>
    </el-table>
    <!-- dialog -->
    <!-- 编辑仓库 -->
    <el-dialog :title="editFlag ? '编辑仓库' : '添加仓库'" :visible.sync="editRepositoryFlag" width="30%"
      :before-close="editBrandAttrClose">
      <div>
        <el-form ref="form" :model="editRepositoryForm" label-width="100px">
          <el-form-item label="仓库名称：" prop="name" :rules="[
            { required: true, message: '仓库名称不能为空', trigger: 'blur' },
          ]">
            <el-input v-model="editRepositoryForm.name" placeholder="请输入15字以内" maxlength="15" show-word-limit>
            </el-input>
          </el-form-item>
          <el-form-item label="所属部门：">
            <el-select class="fontDep" v-model="editRepositoryForm.department" multiple placeholder="请选择所属部门">
              <el-option v-for="(item, index) in depList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="saveBaseWarehouse('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 删除仓库 -->
    <el-dialog :visible.sync="deleteRepositoryFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除仓库</div>
          <div class="text">此操作删除当前仓库后，该仓库下商标默认重置为空，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="deleteRepositoryFlag = false">取 消</div>
        <div class="btn" @click="deleteById()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getDepartmentList,
    getBaseWarehouseList,
    saveBaseWarehouse,
    BWdeleteById
  } from '@/apis/basicSetting/basicSetting';
  export default {
    name: '',
    components: {},
    data() {
      return {
        addTypeFlag: false,
        editRepositoryFlag: false,
        deleteRepositoryFlag: false,
        editFlag: false,
        editRepositoryForm: {
          name: '',
          department: [],
          idStr: '',
        },
        tableData: [],
        depList: [],
        delIds: '',
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.getBaseWarehouseList()
      this.getDepartmentList()
    },

    methods: {
      async getDepartmentList() {
        await getDepartmentList({
          queryType: 1 //查询类型（1.岗位数据权限，2、员工数据权限）
        }).then(res => {
          this.depList = res.data
        })
      },
      async getBaseWarehouseList() {
        await getBaseWarehouseList({
          pageNo: 1,
          pageSize: 500,
        }).then(res => {
          let num = 1
          res.data.records.forEach(element => {
            element['idNum'] = num++
          });
          this.tableData = res.data.records
        })
      },
      async saveBaseWarehouse(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let params = {
              name: this.editRepositoryForm.name,
              departmentIds: this.editRepositoryForm.department.join(',')
            }
            if (this.editRepositoryForm.idStr.length > 0) {
              params['idStr'] = this.editRepositoryForm.idStr
            }
            await saveBaseWarehouse(params).then(res => {
              this.getBaseWarehouseList()
              this.editRepositoryFlag = false
              this.editRepositoryForm = {
                name: '',
                department: [],
                idStr: '',
              }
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
        await BWdeleteById({
          idStr: this.delIds
        }).then(res => {
          if (res) {
            if (res.code === '00000') {
              this.$message.success("删除成功");
            }
            this.getBaseWarehouseList()
            this.deleteRepositoryFlag = false
          }
        })
      },
      tableAdd() {
        this.addTypeFlag = true
      },
      addRepository(item) {
        this.editRepositoryFlag = true
        this.editFlag = false
        this.editRepositoryForm = {
          name: '',
          department: [],
          idStr: '',
        }
        if (item) {
          this.editFlag = true
          this.editRepositoryForm = {
            idStr: item.idStr,
            name: item.name,
            department: item.departmentIds ? item.departmentIds.split(',') : []
          }
        }
      },
      deleteLabel(item) {
        this.deleteRepositoryFlag = true
        this.delIds = item.idStr
      },
      editBrandAttrClose() {
        this.editRepositoryFlag = false
        this.$refs['form'].clearValidate();
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  .fontLibProp {
    height: calc(100% - 20px);

    .tableAdd {
      float: right;

      img {
        width: 12px;
        height: 12px;
        position: relative;
        top: 1px;
      }
    }

    .tableInfo {
      padding-top: 10px;
    }
  }

  .el-select {
    width: 100%;
  }

  ::v-deep .fontDep {
    .el-input {
      display: inline;
    }

    .el-input__icon {
      display: none;
    }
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