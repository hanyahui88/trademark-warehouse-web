<template>
  <div class="container">
    <!-- 左侧树形组件 -->
    <div class="sidebar">
      <el-input placeholder="输入组织关键字" v-model="filterText"></el-input>
      <div style="font-size: 12px;color: #aaa;padding: 10px 0;">注：鼠标右击组织节点可管理组织及员工</div>
      <el-tree :data="treeData" :props="defaultProps" :filter-node-method="filterNode" node-key="id" ref="tree"
        highlight-current default-expand-all></el-tree>
    </div>

    <!-- 右侧表格组件 -->
    <div class="main-content">
      <div class="toolBox">
        <div class="selectPath">
          已选：中圆知产 >> 商务部 >> 商务一部
        </div>
        <div class="tool">
          <el-input placeholder="输入员工姓名/账号/邮箱..." v-model="tabelSearchText" style="width: 300px;"></el-input>
          <el-button type="primary" @click="addEmployee()">添加员工</el-button>
          <el-button type="primary" @click="delEmployee">批量操作</el-button>
        </div>
      </div>
      <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange" border stripe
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
    <el-dialog title="添加员工" :visible.sync="addEmployeeFlag" width="30%">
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
    <el-dialog title="删除员工" :visible.sync="delEmployeeFlag" width="30%">
      <div>此操作将删除当前所选员工，确认删除？</div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="delEmployeeFlag = false">确认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  export default {
    name: 'MyComponent',
    data() {
      return {
        filterText: '',
        tabelSearchText: '',
        addEmployeeFlag: false,
        moveEmployeeFlag: false,
        delEmployeeFlag: false,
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
        treeData: [{
          id: 1,
          label: '一级 1',
          children: [{
            id: 4,
            label: '二级 1-1',
            children: [{
              id: 9,
              label: '三级 1-1-1'
            }, {
              id: 10,
              label: '三级 1-1-2'
            }]
          }]
        }, {
          id: 2,
          label: '一级 2',
          children: [{
            id: 5,
            label: '二级 2-1'
          }, {
            id: 6,
            label: '二级 2-2'
          }]
        }, {
          id: 3,
          label: '一级 3',
          children: [{
            id: 7,
            label: '二级 3-1'
          }, {
            id: 8,
            label: '二级 3-2',
            children: [{
              id: 11,
              label: '三级 3-2-1'
            }, {
              id: 12,
              label: '三级 3-2-2'
            }, {
              id: 13,
              label: '三级 3-2-3'
            }]
          }]
        }],
        defaultProps: {
          children: 'children',
          label: 'label'
        },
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
    methods: {
      filterNode(value, data) {
        if (!value) return true;
        return data.label.indexOf(value) !== -1;
      },
      handleSelectionChange(val) {
        this.selectedRows = val;
      },
      addEmployee(item) {
        console.log(item);
        this.addEmployeeFlag = true
      },
      bulkOperation() {
        this.moveEmployeeFlag = true
      },
      delEmployee() {
        this.delEmployeeFlag = true
      },
    }
  };
</script>

<style scoped lang="scss">
  .container {
    display: flex;
    height: calc(100vh - 110px);
  }

  .sidebar {
    width: 20%;
    background-color: #fff;
    padding: 10px;
    box-sizing: border-box;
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
    }
  }

  .el-select {
    width: 100%;
  }
</style>