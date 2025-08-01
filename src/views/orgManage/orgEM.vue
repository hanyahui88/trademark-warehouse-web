<template>
  <div class="container orgEM" v-loading="belongLabelLoading">
    <!-- 左侧树形组件 -->
    <div class="sidebar">
      <el-input style="display: inline-block;margin-bottom: 20px;" placeholder="输入组织关键字" v-model="filterText">
      </el-input>
      <el-tree class="tree" :data="treeData" :filter-node-method="filterNode"
        :props="defaultProps" node-key="idStr" ref="tree" highlight-current default-expand-all
        :expand-on-click-node="false" @node-click="handleNodeClick">
        <span class="custom-tree-node" slot-scope="{ node, data }">
          <el-tooltip v-if="node.label.length > 6" class="item" effect="light" :content="node.label"
            placement="top-start">
            <span class="nodeLabel">{{ node.label }}</span>
          </el-tooltip>
          <span v-else class="nodeLabel">{{ node.label }}</span>
          <span class="more" @click.stop="more(data)"></span>
        </span>
      </el-tree>
    </div>
    <!-- 自定义的右键菜单 -->
    <div v-if="showContextMenu" @mouseleave="showContextMenu=false" class="custom-context-menu" :style="menuStyle">
      <ul>
        <li v-if="rolePermissionList.some(obj=>obj.code=='org_staff_manage_add_org')" @click="doSomething('1')">添加组织
        </li>
        <li v-if="rolePermissionList.some(obj=>obj.code=='org_staff_manage_edit_org')" @click="doSomething('2')">编辑组织
        </li>
        <li v-if="!isRootNode&& rolePermissionList.some(obj => obj.code == 'org_staff_manage_delete_org')"
          @click="doSomething('3')">删除组织</li>
      </ul>
    </div>
    <!-- 右侧表格组件 -->
    <div class="main-content">
      <div class="toolBox">
        <div class="selectPath">
          已选：{{ allParentNames }}
        </div>
        <div class="tool">
          <el-input placeholder="请输入员工姓名/账号/邮箱" @change="goSearch" v-model="tabelSearchText" @focus.stop="inputHover"
            clearable suffix-icon="el-icon-search">
          </el-input>
          <div v-if="hisSearchRecFlag&& hisSearchitem.length" class="hisSearchRec">
            <p class="title">最近搜索</p>
            <span v-for="(item, index) in hisSearchitem.split(',')" @click="clickHis(item)"
              :key="index">{{ item }}</span>
          </div>
          <el-dropdown @command="handleCommand"
            v-if="rolePermissionList.some(obj => obj.code == 'org_staff_manage_batch')">
            <el-button type="primary yellowIcon">
              批量操作<i class="el-icon-arrow-down el-icon--right"></i>
            </el-button>
            <el-dropdown-menu slot="dropdown" style="width: 100px;">
              <el-dropdown-item command="move">移动员工</el-dropdown-item>
              <el-dropdown-item command="delete">删除员工</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <el-button type="primary" class="addEmployee"
            v-if="rolePermissionList.some(obj => obj.code == 'org_staff_manage_add_preson')" @click="addEmployee()"
            icon="el-icon-plus">添加员工</el-button>
        </div>
      </div>
      <el-table height="calc(100% - 30px)" :data="tableData" @selection-change="handleSelectionChange"
        :default-sort="{ prop: 'date', order: 'descending' }">
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="name" label="员工姓名"></el-table-column>
        <el-table-column prop="departmentName" label="所属部门"></el-table-column>
        <el-table-column prop="roleName" label="所属岗位"></el-table-column>
        <el-table-column prop="phone" label="登录账号"></el-table-column>
        <el-table-column prop="email" label="邮箱"></el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <span v-if="rolePermissionList.some(obj => obj.code == 'org_staff_manage_edit')"
              @click="addEmployee(scope.row)"
              style="cursor: pointer;color: #ff7200;padding-right: 20px;vertical-align: middle;font-size: 12px;">编辑</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- dialog -->
    <!-- 添加员工 -->
    <el-dialog :title="addEmployeeTitle" :visible.sync="addEmployeeFlag" width="30%" :before-close="handleClose">
      <div>
        <el-form label-position="left" ref="form" :model="addEmployeeForm" label-width="100px">
          <el-form-item label="员工姓名：" prop="employeeName" :rules="[
              { required: true, message: '员工姓名不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="addEmployeeForm.employeeName"></el-input>
          </el-form-item>
          <el-form-item label="登录账号：" prop="loginAccount" :rules="[
              { required: true, message: '登录账号不能为空', trigger: 'blur' },
            ]">
            <el-input :disabled="editFlag" v-model="addEmployeeForm.loginAccount"></el-input>
          </el-form-item>
          <el-form-item label="登录密码：" prop="loginPassword" :rules="[
              { required: true, message: '登录密码不能为空', trigger: 'blur' },
            ]">
            <el-input type="password" v-model="addEmployeeForm.loginPassword"></el-input>
          </el-form-item>
          <el-form-item label="确认密码：" prop="confirmPassword" :rules="[
              { required: true, message: '确认密码不能为空', trigger: 'blur' },
            ]">
            <el-input type="password" v-model="addEmployeeForm.confirmPassword"></el-input>
          </el-form-item>
          <el-form-item class="addMargin" label="邮箱：" prop="email" :rules="[
            { type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] },
          ]">
            <el-input v-model="addEmployeeForm.email"></el-input>
          </el-form-item>
          <el-form-item label="所属部门：" :rules="[
            { required: true, message: '所属部门不能为空', trigger: 'blur' },
          ]">
            <el-select v-model="addEmployeeForm.department" placeholder="请选择所属部门">
              <el-option v-for="(item, index) in departmentList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item class="addMargin" label="所属岗位：">
            <el-select v-model="addEmployeeForm.position" placeholder="请选择所属岗位">
              <el-option v-for="(item, index) in menuList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="saveUser('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 添加/编辑组织 -->
    <el-dialog :title="organizationTitle" :visible.sync="organizationFlag" width="30%">
      <div>
        <el-form ref="form" :model="organizationForm" label-width="100px">
          <el-form-item label="组织名称：" prop="name" :rules="[
              { required: true, message: '组织名称不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="organizationForm.name" placeholder="请输入15字以内" maxlength="15" show-word-limit></el-input>
          </el-form-item>
          <el-form-item label="所属组别：">
            <span v-if="organizationTitle === '添加组织'">{{ findNodeByName(treeData,checkTree.idStr) }}</span>
            <span v-if="organizationTitle === '编辑组织'">{{ findNodeByName(treeData, checkTree.parentIdStr) }}</span>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="saveUpdateDepartment('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 移动员工 -->
    <el-dialog title="移动员工" :visible.sync="moveEmployeeFlag" width="30%">
      <div>
        <el-form ref="form" :model="moveEmployeeForm" label-width="100px">
          <el-form-item label="所选员工：">
            <span>{{ selectedRows.length }}</span>名
          </el-form-item>
          <el-form-item label="所属部门：" prop="department" :rules="[
            { required: true, message: '所属部门不能为空', trigger: 'blur' },
          ]">
            <el-select v-model="moveEmployeeForm.department" placeholder="请选择所属部门">
              <el-option v-for="(item, index) in departmentList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属岗位：" prop="position" :rules="[
            { required: true, message: '所属岗位不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                if (value === 'none') {
                  callback('所属岗位不能为空');
                } else {
                  callback();
                }
              },
              trigger: 'blur'
              },
          ]">
            <el-select v-model="moveEmployeeForm.position" placeholder="请选择所属岗位">
              <el-option v-for="(item, index) in menuList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="batchMoveUser('form')">确认移动</el-button>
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
        <div class="btn" @click="batchDeleteUser()">确 认</div>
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
    getUserPageList,
    saveUser,
    batchDeleteUser,
    batchMoveUser,
    getDepartmentList,
    getDepartmentTree, //组织员工管理-查找部门树
    saveDepartment,
    updateDepartmentById,
    deleteDepartmentById,
  } from '@/apis/basicSetting/basicSetting';
  import {
    getRoleList,
  } from '@/apis/orgManage/orgManage';
  import {
    mapState
  } from 'vuex';
  export default {
    name: 'MyComponent',
    data() {
      return {
        allParentNames: '中圆知产',
        filterText: '',
        tabelSearchText: '',
        addEmployeeFlag: false,
        addEmployeeTitle: '',
        moveEmployeeFlag: false,
        delEmployeeFlag: false,
        organizationFlag: false,
        delOrganizationFlag: false,
        showContextMenu: false,
        hisSearchRecFlag: false,
        belongLabelLoading: false,
        hisSearchitem: '',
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
          idStr: '',
          employeeName: '',
          loginAccount: '',
          loginPassword: '',
          confirmPassword: '',
          email: '',
          department: '',
          position: 'none',
        },
        moveEmployeeForm: {
          department: '',
          position: '',
        },
        isRootNode: false,
        treeData: [],
        tableData: [],
        selectedRows: [],
        departmentList: [],
        menuList: [],
        editFlag: false,
        defaultProps: {
          children: 'children',
          label: 'name',
          isLeaf: (data, node) => {
            if (node.level === 2) {
              return true
            }
          }
        },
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
        this.hisSearchRecFlag = false;
      });
      this.getDepartmentTree()
      this.getRoleList()
    },
    computed: {
      menuStyle() {
        return {
          top: this.menuPosition.y - 5 + 'px',
          left: this.menuPosition.x - 5 + 'px'
        };
      },
      ...mapState("userInfo", {
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    methods: {
      async getRoleList() {
        this.belongLabelLoading = true;
        let res = await getRoleList({
          applicantIde: this.id
        });
        if (res) {
          this.menuList = res.data
          this.menuList.unshift({
            name: '请选择...',
            idStr: 'none'
          })
        }
        this.belongLabelLoading = false;
      },
      async getDepartmentTree() { //组织员工管理-查找部门树
        this.belongLabelLoading = true;
        await getDepartmentTree({
          queryType: 1
        }).then(res => {
          this.treeData = res.data;
          this.checkTree = this.treeData[0]
          this.departmentList = this.extractIdsAndNames(this.treeData)
          this.addEmployeeForm.department = this.treeData[0].idStr
          this.getUserPageList()
          this.belongLabelLoading = false;
        })
        this.$refs.tree.setCurrentKey(this.treeData[0].idStr)
      },
      async saveUpdateDepartment(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            this.belongLabelLoading = true;
            if (this.doAction == '1') {
              await saveDepartment({
                name: this.organizationForm.name,
                parentId: this.checkTree.idStr,
              }).then(res => {
                if (res) {
                  this.belongLabelLoading = false;
                  if (res.code === '00000') {
                    this.$message.success('保存成功');
                  }
                }
              })
            } else if (this.doAction == '2') {
              await updateDepartmentById({
                name: this.organizationForm.name,
                idStr: this.checkTree.idStr,
              }).then(res => {
                if (res) {
                  this.belongLabelLoading = false;
                  if (res.code === '00000') {
                    this.$message.success('保存成功');
                  }
                }
              })
            }
            this.getDepartmentTree()
            this.organizationFlag = false
            this.organizationForm = {
              name: '',
            }
            this.checkTree = {}
          } else {
            return false;
          }
        });
      },
      handleClose() {
        this.addEmployeeFlag = false
        this.editFlag = false
        this.$refs['form'].clearValidate();
      },
      async deleteDepartmentById() {
        this.belongLabelLoading = true;
        await deleteDepartmentById({
          idStr: this.checkTree.idStr
        }).then(res => {
          if (res) {
            this.getDepartmentTree()
            this.delOrganizationFlag = false
            if (res.code === '00000') {
              this.$message.success("删除成功");
            }
          }
          this.belongLabelLoading = false;
        })
      },
      async getUserPageList() {
        this.belongLabelLoading = true;
        await getUserPageList({
          pageSize: 500,
          pageNo: 1,
          departmentId: this.checkTree.idStr,
          vague: this.tabelSearchText
        }).then(res => {
          this.tableData = res.data.records
          this.belongLabelLoading = false;
        })
      },
      async saveUser(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            if (this.addEmployeeForm.loginPassword != this.addEmployeeForm.confirmPassword) {
              this.$message.warning("两次输入密码不一致");
              return
            }
            let params = {
              name: this.addEmployeeForm.employeeName,
              phone: this.addEmployeeForm.loginAccount,
              password: this.addEmployeeForm.loginPassword,
              rePassword: this.addEmployeeForm.confirmPassword,
              email: this.addEmployeeForm.email,
              departmentId: this.addEmployeeForm.department,
            }
            if (this.addEmployeeForm.position.length > 0 && this.addEmployeeForm.position != 'none') {
              params['roleId'] = this.addEmployeeForm.position
            }
            if (this.addEmployeeForm.idStr && this.addEmployeeForm.idStr.length > 0) {
              params['idStr'] = this.addEmployeeForm.idStr
            }
            if (localStorage.getItem('storageWhSaToken')) {
              params['satoken'] = localStorage.getItem('storageWhSaToken')
            }
            await saveUser(params).then(res => {
              if (res.code === '00000') {
                this.$message.success('保存成功');
              }
            })
            this.getUserPageList()
            this.addEmployeeFlag = false
            this.addEmployeeForm = {
              idStr: '',
              employeeName: '',
              loginAccount: '',
              loginPassword: '',
              confirmPassword: '',
              email: '',
              department: '',
              position: 'none',
            }
            this.addEmployeeForm.department = this.treeData[0].idStr
          } else {
            return false;
          }
        });
      },
      async batchMoveUser(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let params = {
              departmentId: this.moveEmployeeForm.department,
              idStrList: []
            }
            if (this.moveEmployeeForm.position.length > 0 && this.moveEmployeeForm.position != 'none') {
              params['roleId'] = this.moveEmployeeForm.position
            }
            if (localStorage.getItem('storageWhSaToken')) {
              params['satoken'] = localStorage.getItem('storageWhSaToken')
            }
            this.selectedRows.forEach(element => {
              params.idStrList.push(element.userIdStr)
            });
            this.belongLabelLoading = true;
            await batchMoveUser(params).then(res => {
              if (res.code === '00000') {
                this.$message.success('保存成功');
              }
              this.getUserPageList()
            })
            this.moveEmployeeFlag = false
            this.moveEmployeeForm = {
              department: this.treeData[0].idStr,
              position: 'none',
            }
          } else {
            return false;
          }
        });
      },
      async batchDeleteUser() {
        let params = {
          idStrList: []
        }
        if (localStorage.getItem('storageWhSaToken')) {
          params['satoken'] = localStorage.getItem('storageWhSaToken')
        }
        this.selectedRows.forEach(element => {
          params.idStrList.push(element.userIdStr)
        });
        this.belongLabelLoading = true;
        await batchDeleteUser(params).then(res => {
          if (res.code === '00000') {
            this.$message.success("删除成功");
          }
        })
        this.getUserPageList()
        this.delEmployeeFlag = false
      },
      inputHover() {
        if (localStorage.getItem('hisSearchitem')) {
          this.hisSearchitem = localStorage.getItem('hisSearchitem')
        }
        setTimeout(() => {
          this.hisSearchRecFlag = true
        }, 200);
      },
      clickHis(item) {
        this.tabelSearchText = item
        this.goSearch()
      },
      goSearch() {
        this.hisSearchRecFlag = false
        this.getUserPageList()
        if (localStorage.getItem('hisSearchitem')) {
          this.hisSearchitem = localStorage.getItem('hisSearchitem')
        }
        this.hisSearchitem += this.hisSearchitem.length ? ',' + this.tabelSearchText : this.tabelSearchText
        localStorage.setItem('hisSearchitem', this.uniqueAndLimitSearchItems(this.hisSearchitem))
      },

      uniqueAndLimitSearchItems(searchItems) {
        let items = searchItems.split(',');
        let uniqueItems = [...new Set(items)];
        uniqueItems = uniqueItems.filter(element => element !== this.tabelSearchText);
        uniqueItems.unshift(this.tabelSearchText)
        uniqueItems = uniqueItems.filter(item => item && item.trim() !== '');
        uniqueItems = uniqueItems.slice(0, 5);
        return uniqueItems.join(',');
      },
      extractIdsAndNames(data) {
        const result = [];
        data.forEach(node => {
          result.push({
            idStr: node.idStr,
            name: node.name
          });
          if (node.children) {
            result.push(...this.extractIdsAndNames(node.children)); // 递归提取子节点的数据
          }
        });
        return result;
      },
      filterNode(value, data) {
        if (!value) return true;
        return data.name.split('(')[0].indexOf(value) !== -1;
      },
      handleSelectionChange(val) {
        this.selectedRows = val;
      },
      addEmployee(item) {
        this.addEmployeeForm = {
          employeeName: '',
          loginAccount: '',
          loginPassword: '',
          confirmPassword: '',
          email: '',
          department: this.treeData[0].idStr,
          position: 'none',
        }
        if (item) {
          this.addEmployeeForm.idStr = item.userIdStr
          this.addEmployeeForm.employeeName = item.name
          this.addEmployeeForm.loginAccount = item.phone
          this.addEmployeeForm.email = item.email
          this.addEmployeeForm.loginPassword = item.password
          this.addEmployeeForm.confirmPassword = item.password
          this.addEmployeeForm.department = item.departmentId
          this.addEmployeeForm.position = item.roleId || 'none'
          this.editFlag = true
        }
        if (item) {
          this.addEmployeeTitle = '编辑员工'
        } else {
          this.addEmployeeTitle = '添加员工'
        }
        this.addEmployeeFlag = true
      },
      handleNodeClick(data) {
        this.findParentNames(data.idStr, this.treeData)
        this.checkTree = data
        this.getUserPageList()
      },
      // 遍历找所有父级
      findParentNames(idStr, treeData, names = []) {
        function findNode(id, data) {
          for (let i = 0; i < data.length; i++) {
            if (data[i].idStr === id) {
              return data[i];
            }
            if (data[i].children.length > 0) {
              const foundNode = findNode(id, data[i].children);
              if (foundNode) {
                return foundNode;
              }
            }
          }
          return null;
        }
        const node = findNode(idStr, treeData);
        if (node) {
          names.unshift(node.name);
          if (node.parentIdStr !== "") {
            this.findParentNames(node.parentIdStr, treeData, names);
          }
        }
        this.allParentNames = names.join(" > ");
      },
      // 遍历找name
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
        if (this.selectedRows.length) {
          if (command === 'delete') {
            this.delEmployeeFlag = true
          } else if (command === 'move') {
            this.moveEmployeeFlag = true
            this.moveEmployeeForm = {
              department: this.treeData[0].idStr,
              position: 'none',
            }
          }
        } else {
          this.$message.warning("请选择员工");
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
    padding-bottom: 30px;
    box-sizing: border-box;
    display: flex;
    height: calc(100vh - 60px);
    background-color: #ffff;
  }

  .sidebar {
    width: 260px;
    background-color: #fff;
    padding: 10px;
    padding-left: 30px;
    box-sizing: border-box;
    border-right: 1px solid #e6e6e6;

    .tree {
      display: inline-block;
      height: calc(100% - 80px);
      width: 100%;
      overflow-y: auto;
    }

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
      height: 32px;
    }

    ::v-deep .el-input {
      margin-bottom: 10px;
    }
  }

  .custom-context-menu {
    position: absolute;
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
    font-size: 14px;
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
    width: calc(100% - 260px);
    padding: 10px;
    padding-right: 40px;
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

          ::v-deep .el-icon-search,
          ::v-deep .el-icon-circle-close {
            position: relative;
            bottom: 4px;
          }
        }

        .hisSearchRec {
          position: absolute;
          top: 50px;
          z-index: 2;
          width: 240px;
          max-height: 230px;
          background: #FFFFFF;
          box-shadow: 0px 2px 6px 2px rgba(12, 27, 50, 0.1);
          border-radius: 2px;

          p {
            cursor: pointer;
            font-size: 12px;
            color: #999999;
            padding: 20px 0 5px 10px;
          }

          span {
            width: 240px;
            height: 36px;
            line-height: 36px;
            background: #fff;
            display: inline-block;
            font-size: 12px;
            color: #222222;
            box-sizing: border-box;
            padding-left: 10px;
            cursor: pointer;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }

          span:hover {
            background: #F6F6F6;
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

  ::v-deep .addEmployee {
    span {
      margin-left: 2px;
    }
  }

  ::v-deep .yellowIcon {
    .el-icon-arrow-down {
      transform: rotate(0deg);
    }

    .el-icon--right {
      margin-left: 2px;
    }
  }

  .orgEM {
    ::v-deep .el-tree-node.is-current {
      .el-tree-node__children {
        .el-tree-node__content {
          color: #333;
        }

        .el-tree-node__expand-icon {
          color: #c0c4cc;
        }
      }
    }
  }
  ::v-deep .is-leaf::before {
    opacity: 0;
  }
  ::v-deep .addMargin .el-form-item__label {
    padding-left: 10px;
  }
</style>