<template>
  <div class="container">
    <!-- 左侧树形组件 -->
    <div class="sidebar">
      <el-input style="display: inline-block;margin-bottom: 20px;" placeholder="输入组织关键字" v-model="filterText">
      </el-input>
      <el-tree :data="treeData" :props="{ label: 'name' }" :filter-node-method="filterNode" node-key="id" ref="tree"
        highlight-current default-expand-all>
        <span class="custom-tree-node" slot-scope="{ node, data }">
          <span class="nodeLabel">{{ node.label }}</span>
          <span class="more" @click.stop="more(data)"></span>
        </span>
      </el-tree>
    </div>
    <!-- 自定义的右键菜单 -->
    <div v-if="showContextMenu" class="custom-context-menu" :style="menuStyle">
      <ul>
        <li v-if="!isRootNode" @click="doSomething('1')">添加组织</li>
        <li @click="doSomething('2')">编辑组织</li>
        <li @click="doSomething('3')">删除组织</li>
      </ul>
    </div>
    <!-- 右侧表格组件 -->
    <div class="main-content">
      <div class="toolBox">
        <div class="selectPath">
          已选：中圆知产 >> 商务部 >> 商务一部
        </div>
        <div class="tool">
          <el-input placeholder="输入员工姓名/账号/邮箱..." v-model="tabelSearchText" clearable suffix-icon="el-icon-search">
          </el-input>
          <el-dropdown @command="handleCommand">
            <el-button type="primary">
              批量操作<i class="el-icon-arrow-down el-icon--right"></i>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="move">移动员工</el-dropdown-item>
              <el-dropdown-item command="delete">删除员工</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <el-button type="primary" @click="addEmployee()" icon="el-icon-plus">添加员工</el-button>
        </div>
      </div>
      <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange" stripe
        :default-sort="{ prop: 'date', order: 'descending' }">
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="date" label="员工姓名"></el-table-column>
        <el-table-column prop="name" label="所属部门"></el-table-column>
        <el-table-column prop="name" label="所属岗位"></el-table-column>
        <el-table-column prop="name" label="登录账号"></el-table-column>
        <el-table-column prop="name" label="手机号"></el-table-column>
        <el-table-column prop="name" label="邮箱"></el-table-column>
        <el-table-column prop="name" label="操作邮箱">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="addEmployee(scope)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- dialog -->
    <!-- 添加员工 -->
    <el-dialog :title="addEmployeeTitle" :visible.sync="addEmployeeFlag" width="30%">
      <div>
        <el-form ref="form" :model="addEmployeeForm" label-width="100px">
          <el-form-item label="员工姓名：" prop="employeeName" :rules="[
              { required: true, message: '员工姓名不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="addEmployeeForm.employeeName"></el-input>
          </el-form-item>
          <el-form-item label="登录账号：" prop="loginAccount" :rules="[
              { required: true, message: '登录账号不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="addEmployeeForm.loginAccount"></el-input>
          </el-form-item>
          <el-form-item label="登录密码：" prop="loginPassword" :rules="[
              { required: true, message: '登录密码不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="addEmployeeForm.loginPassword"></el-input>
          </el-form-item>
          <el-form-item label="确认密码：" prop="confirmPassword" :rules="[
              { required: true, message: '确认密码不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="addEmployeeForm.confirmPassword"></el-input>
          </el-form-item>
          <el-form-item label="邮箱：">
            <el-input v-model="addEmployeeForm.email"></el-input>
          </el-form-item>
          <el-form-item label="所属部门：">
            <el-select v-model="addEmployeeForm.department" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属岗位：">
            <el-select v-model="addEmployeeForm.position" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="addEmployeeFlag = false">确认添加</el-button>
      </span>
    </el-dialog>
    <!-- 添加/编辑组织 -->
    <el-dialog :title="organizationTitle" :visible.sync="organizationFlag" width="30%">
      <div>
        <el-form ref="form" :model="organizationForm" label-width="100px">
          <el-form-item label="组织名称：" prop="name" :rules="[
              { required: true, message: '组织名称不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="organizationForm.name" maxlength="15" show-word-limit></el-input>
          </el-form-item>
          <el-form-item v-if="!isRootNode" label="所属组别：">
            <span>{{ findNodeByName(treeData,checkTree.parentIdStr) }}</span>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="saveUpdateDepartment()">确认添加</el-button>
      </span>
    </el-dialog>
    <!-- 移动员工 -->
    <el-dialog title="移动员工" :visible.sync="moveEmployeeFlag" width="30%">
      <div>
        <el-form ref="form" :model="moveEmployeeForm" label-width="100px">
          <el-form-item label="所选员工：">
            <span>20</span>名
          </el-form-item>
          <el-form-item label="所属部门：">
            <el-select v-model="moveEmployeeForm.department" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属岗位：">
            <el-select v-model="moveEmployeeForm.position" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="moveEmployeeForm = false">确认移动</el-button>
      </span>
    </el-dialog>
    <!-- 删除员工 -->
    <el-dialog :visible.sync="delEmployeeFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">此操作将删除当前所选员工，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="delEmployeeFlag = false">取 消</div>
        <div class="btn" @click="delEmployeeFlag = false">确 认</div>
      </div>
    </el-dialog>
    <!-- 删除组织 -->
    <el-dialog :visible.sync="delOrganizationFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">组织删除后，该组织下员工将归属到【中圆知产】下，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="delOrganizationFlag = false">取 消</div>
        <div class="btn" @click="deleteDepartmentById()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    findUserById,
    userPage,
    userSave,
    batchDeleteUser,
    batchMoveUser,
    getDepartmentList,
    getDepartmentTree, //组织员工管理-查找部门树
    saveDepartment,
    updateDepartmentById,
    deleteDepartmentById,
  } from '@/apis/basicSetting/basicSetting';
  export default {
    name: 'MyComponent',
    data() {
      return {
        filterText: '',
        tabelSearchText: '',
        addEmployeeFlag: false,
        addEmployeeTitle: '',
        moveEmployeeFlag: false,
        delEmployeeFlag: false,
        organizationFlag: false,
        delOrganizationFlag: false,
        showContextMenu: false,
        organizationTitle: '',
        checkTree: {},
        doAction: 0,
        menuPosition: {
          x: 0,
          y: 0
        },
        organizationForm: {
          name: '',
        },
        addEmployeeForm: {
          employeeName: '',
          loginAccount: '',
          loginPassword: '',
          confirmPassword: '',
          email: '',
          department: '',
          position: '',
        },
        moveEmployeeForm: {
          department: '',
          position: '',
        },
        isRootNode: false,
        treeData: [],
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
        }],
        selectedRows: []
      };
    },
    watch: {
      filterText(val) {
        this.$refs.tree.filter(val);
      }
    },
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
      this.getDepartmentTree()
    },
    computed: {
      menuStyle() {
        return {
          top: this.menuPosition.y + 'px',
          left: this.menuPosition.x + 'px'
        };
      }
    },
    methods: {
      async getDepartmentTree() { //组织员工管理-查找部门树
        await getDepartmentTree({
          queryType: 1
        }).then(res => {
          this.treeData = res.data;
        })
      },
      async saveUpdateDepartment() {
        if (this.doAction == '1') {
          await saveDepartment({
            name: this.organizationForm.name,
            parentId: this.checkTree.idStr,
          }).then(res => {
            if (res) {}
          })
        } else if (this.doAction == '2') {
          await updateDepartmentById({
            name: this.organizationForm.name,
            idStr: this.checkTree.idStr,
          }).then(res => {
            if (res) {}
          })
        }
        this.getDepartmentTree()
        this.organizationFlag = false
        this.organizationForm = {
          name: '',
        }
        this.checkTree = {}
      },
      async deleteDepartmentById() {
        await deleteDepartmentById({
          idStr: this.checkTree.idStr
        }).then(res => {
          if (res) {
            this.getDepartmentTree()
            this.delOrganizationFlag = false
            this.$message.success("删除成功");
          }
        })
      },
      filterNode(value, data) {
        if (!value) return true;
        return data.name.split('(')[0].indexOf(value) !== -1;
      },
      handleSelectionChange(val) {
        this.selectedRows = val;
      },
      addEmployee(item) {
        console.log(item);
        if (item) {
          this.addEmployeeTitle = '编辑员工'
        } else {
          this.addEmployeeTitle = '添加员工'
        }
        this.addEmployeeFlag = true
      },
      findNodeByName(treeData, idStr) {
        for (let i = 0; i < treeData.length; i++) {
          if (treeData[i].idStr === idStr) {
            return treeData[i].name;
          }
          if (treeData[i].children) {
            let result = this.findNodeByName(treeData[i].children, idStr);
            if (result) {
              return result;
            }
          }
        }
        return null;
      },
      more(data) {
        this.checkTree = data
        this.isRootNode = false
        if (data.name === "中圆知产") {
          this.isRootNode = true
        }
        this.menuPosition.x = event.clientX;
        this.menuPosition.y = event.clientY - 60;
        this.showContextMenu = true;
      },
      handleCommand(command) {
        console.log(command);
        if (command === 'delete') {
          this.delEmployeeFlag = true
        } else if (command === 'move') {
          this.moveEmployeeFlag = true
        }
      },
      doSomething(action) {
        this.doAction = action
        if (action == 1) {
          this.organizationForm.name = ''
          this.organizationFlag = true
          this.organizationTitle = '添加组织'
        } else if (action == 2) {
          this.organizationFlag = true
          this.organizationTitle = '编辑组织'
          this.organizationForm.name = this.checkTree.name

        } else if (action == 3) {
          this.delOrganizationFlag = true
        }
      },
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  .container {
    display: flex;
    height: calc(100vh - 110px);
  }

  .sidebar {
    width: 20%;
    background-color: #fff;
    padding: 10px;
    box-sizing: border-box;

    .custom-tree-node {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      padding-right: 8px;

      .nodeLabel {
        font-size: 14px;
        max-width: 120px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      .more {
        display: none;
        width: 20px;
        height: 20px;
        text-align: center;
        background: url('@/assets/images/common/more.png') no-repeat center;
        background-size: 20px 20px;
      }

      .more:hover {
        background: url('@/assets/images/common/more-hover.png') no-repeat center;
        background-size: 20px 20px;
      }
    }

    .custom-tree-node:hover {
      .more {
        display: inline-block;
      }
    }

    ::v-deep .el-input,
    ::v-deep .el-input__inner {
      width: 100%;
    }

    ::v-deep .el-input {
      margin-bottom: 10px;
    }
  }

  .custom-context-menu {
    position: absolute;
    border: 1px solid #ccc;
    background-color: #fff;
    z-index: 1000;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .custom-context-menu ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .custom-context-menu li {
    cursor: pointer;
    width: 89px;
    line-height: 36px;
    box-sizing: border-box;
    padding-left: 10px;
    font-size: 12px;
    font-family: MicrosoftYaHei;
  }

  .custom-context-menu li:hover {
    background: #F6F6F6;
    color: #FF7200;
  }

  .custom-context-menu li:hover {
    background-color: #f5f5f5;
  }


  .main-content {
    flex: 1;
    padding: 10px;
    box-sizing: border-box;

    .toolBox {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;

      .selectPath {
        font-size: 12px;
        color: #999999;
      }

      ::v-deep .el-dropdown {
        margin-right: 16px;

        .el-dropdown-selfdefine {
          width: 80px;
          height: 32px;
          border: 1px solid #FF7200;
          border-radius: 2px;
          background: #fff;
          font-size: 12px;
          color: #FF7200;
          padding: 0;
          box-sizing: border-box;
        }

        .el-dropdown-selfdefine:hover {
          background: rgba(255, 114, 0, 0.1);
        }
      }

      .tool {
        .el-input {
          margin-right: 24px;
          width: 240px;

          ::v-deep .el-input__inner {
            height: 32px;
          }
        }
      }
    }

    &::v-deep .el-table {
      font-size: $font-size-small;

      thead th {
        background-color: #ffffff;
      }

      .el-table__body-wrapper::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }

      .el-table__body-wrapper::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 6px;
      }
    }
  }

  .el-select {
    width: 100%;
  }
</style>