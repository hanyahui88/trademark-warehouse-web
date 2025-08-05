<template>
  <div class="container">
    <!-- 左侧菜单组件 -->
    <div class="menu">
      <div class="addPosition" v-if="rolePermissionList.some(obj => obj.code == 'station_role_manage_add')"
        @click="addPosition">
        <img src="@/assets/images/common/add.png" alt="" />
        添加岗位
      </div>
      <div style="height: calc(100% - 30px);overflow-y: auto;">
        <el-menu default-active="0" class="el-menu-vertical-demo" @select="handleSelect">
          <el-menu-item :index="String(index)" v-for="(item, index) in menuList" :key="index">
            <el-tooltip v-if="item.name.length > 8" class="item" effect="light" :content="item.name"
              placement="top-start">
              <span class="nodeLabel">{{ item.name }}</span>
            </el-tooltip>
            <span v-if="item.name.length <= 8" class="nodeLabel">{{ item.name }}</span>
            <span class="more" @click.stop="more(item)"></span>
          </el-menu-item>
        </el-menu>
      </div>
    </div>
    <!-- 自定义的右键菜单 -->
    <div v-if="showContextMenu" class="custom-context-menu" :style="menuStyle">
      <ul>
        <li v-if="rolePermissionList.some(obj=>obj.code=='station_role_manage_add')" @click="doSomething('1')">添加岗位</li>
        <li v-if="rolePermissionList.some(obj=>obj.code=='station_role_manage_edit')" @click="doSomething('2')">编辑岗位
        </li>
        <li v-if="rolePermissionList.some(obj=>obj.code=='station_role_manage_delete')" @click="doSomething('3')">删除岗位
        </li>
      </ul>
    </div>
    <!-- 右侧二级勾选框组件 -->
    <div class="content">
      <span
        style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">权限设置</span>
      <div style="height: calc(100% - 30px); width: 100%;">
        <el-table :data="tableData" height="100%" style="width: 100%" border>
          <el-table-column prop="menuPermission" label="菜单权限" fixed width="120">
            <template slot-scope="scope">
              <div class="flex-container">
                <el-checkbox v-model="tree" :label="scope.row.idStr"
                  @change="{ tableClick(), anceCheck(scope.row.idStr) }">
                  {{ scope.row.name }}
                </el-checkbox>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="operationPermission" label="操作权限">
            <template slot-scope="scope">
              <div style="display: flex;overflow: auto;">
                <div style="padding: 0 10px;" v-for="(item, index) in scope.row.children" :key="index">
                  <el-checkbox v-model="tree" :label="item.idStr" @change="tableClick">
                    <span style=" color: #666666; line-height: 26px;">{{ item.name }}</span>
                  </el-checkbox>
                  <div style="padding-left: 25px;" v-for="(itemA, indexA) in item.children" :key="indexA">
                    <el-checkbox v-model="tree" :label="itemA.idStr" @change="tableClick">
                      <span style=" color: #666666; line-height: 26px;">{{ itemA.name }}</span>
                    </el-checkbox>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column fixed="right" prop="dataPermission" width="240">
            <template slot="header">
              <div class="flex-container">
                <span>数据权限</span>
                <span class="otherData" @click="otherData('batch')">批量设置</span>
              </div>
            </template>
            <template slot-scope="scope">
              <div class="flex-container lineC">
                <div v-if="scope.row.checkUserList&& scope.row.checkUserList.length>0">
                  <span style="display: flex;justify-content: space-between;">
                    <el-checkbox v-model="checked" :disabled="true">
                      我的数据
                    </el-checkbox>
                    <span class="otherData" @click="otherData(scope.row)">设置</span>
                  </span>
                  <span style="display: block;font-size: 12px;color: #999999;line-height: 18px;">
                    <img style="width: 12px;height: 12px;" src="@/assets/images/common/icon-warning.png" alt="" />
                    已设置{{ scope.row.checkDepList[0].name }}等{{ scope.row.checkDepList.length }}个部门下共{{ scope.row.checkUserList.length }}人
                  </span>
                </div>
                <div v-else style="width: 100%; display: flex;justify-content: space-between;">
                  <el-checkbox v-model="checked" :disabled="true">
                    我的数据
                  </el-checkbox>
                  <span class="otherData" @click="otherData(scope.row)">他人数据</span>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- dialog -->
    <!-- 添加岗位 -->
    <el-dialog :title="dialogAdd?'添加岗位':'编辑岗位'" :visible.sync="addPositionFlag" width="420px"
      :before-close="handleClose">
      <div>
        <el-form ref="form" :model="form" label-width="100px">
          <el-form-item label="岗位名称：" prop="name" :rules="[
            { required: true, message: '岗位名称不能为空', trigger: 'blur' },
          ]">
            <el-input v-model="form.name" placeholder="请输入15字以内" maxlength="15" show-word-limit></el-input>
          </el-form-item>
          <el-form-item label="所属组织：">
            <el-select v-model="form.org" placeholder="请选择所属组织">
              <el-option v-for="(item, index) in departmentList" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="addRole('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 删除组织 -->
    <el-dialog :visible.sync="delOrganizationFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">此操作将删除当前所选岗位，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="delOrganizationFlag = false">取 消</div>
        <div class="btn" @click="deleteRole()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import store from "@/store/index";
  import {
    mapState
  } from 'vuex';
  import {
    getRoleList,
    addRole,
    deleteRole,
    updateRole,
    getRoleMenuAndData,
    getMenuTree,
    updateRoleMenuAndData,
    getDepartmentByUserId,
  } from '@/apis/orgManage/orgManage';
  import {
    getDepartmentTree
  } from '@/apis/basicSetting/basicSetting';
  import {
    getRedisData
  } from '@/apis/common/common';
  export default {
    name: 'MenuCheckboxLayout',
    data() {
      return {
        dialogAdd: true,
        checked: true,
        roleIdStr: '',
        showContextMenu: false,
        addPositionFlag: false,
        delOrganizationFlag: false,
        batchPerm: false,
        mustNeedClear: false,
        checkData: {},
        menuPosition: {
          x: 0,
          y: 0
        },
        depList: [],
        menuList: [],
        selectedMenu: '',
        defaultProps: {
          children: 'children',
          label: 'label'
        },
        form: {
          name: '',
          org: '',
        },
        zyzcId: '',
        tableData: [],
        tree: [],
        othersTree: [],
        saveData: {},
        otherDataId: '',
        departmentList: [],
        menuTreeData: '',
        anceCheckList: [],
      };
    },
    computed: {
      menuStyle() {
        return {
          top: this.menuPosition.y + 'px',
          left: this.menuPosition.x + 'px'
        };
      },
      ...mapState('userInfo', {
        roleDepartmentId: state => state.roleDepartmentId,
        rolePermissionList: state => state.rolePermissionList,
      }),
    },
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
      this.getMenuTree()
      this.getDepartmentTree()
    },
    watch: {},
    methods: {
      async getDepartmentTree() { //组织员工管理-查找部门树
        this.belongLabelLoading = true;
        await getDepartmentTree({
          queryType: 1
        }).then(res => {
          this.departmentList = this.extractIdsAndNames(res.data)
          this.zyzcId = res.data[0].idStr
          this.form.org = res.data[0].idStr
        })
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
      async getRoleList() {
        this.$emit('changeLoading', true)
        let res = await getRoleList();
        if (res.data.length > 0) {
          this.menuList = res.data
          this.saveData['roleIdStr'] = res.data[0].idStr
          this.roleIdStr = res.data[0].idStr
          this.getRoleMenuAndData()
          this.$emit('changeLoading', false)
        }
      },
      async getMenuTree() {
        this.$emit('changeLoading', true)
        let res = await getMenuTree();
        if (res) {
          this.menuTreeData = JSON.stringify(res.data)
          this.tableData = res.data
          this.$emit('changeLoading', false)
          this.getRoleList()
        }
      },
      doSomething(action) {
        if (action == 1) {
          this.addPositionFlag = true
          this.dialogAdd = true
          this.organizationTitle = '添加岗位'
          delete this.checkData.idStr
          this.form.name = ''
        } else if (action == 2) {
          this.dialogAdd = false
          this.addPositionFlag = true
          this.organizationTitle = '编辑岗位'
        } else if (action == 3) {
          this.delOrganizationFlag = true
        }
        this.showContextMenu = false;
      },
      handleSelect(index, indexPath) {
        this.roleIdStr = this.menuList[index].idStr
        this.saveData['roleIdStr'] = this.roleIdStr
        this.getRoleMenuAndData()
      },
      async getRoleMenuAndData() {
        this.tableData = JSON.parse(this.menuTreeData)
        this.$emit('changeLoading', true)
        let res = await getRoleMenuAndData({
          roleIdStr: this.roleIdStr,
        });
        if (res) {
          this.tree = []
          if (res.data.menuList.length > 0) {
            res.data.menuList.forEach(element => {
              this.tree.push(element.idStr)
            });
          }
          this.othersTree = res.data.dataPermissionList
          this.saveData['menuIdList'] = this.tree
          this.$emit('changeLoading', false)
          this.othersTree.forEach(element => {
            this.getDepartmentByUserId(element.userIdList, element.menuCode)
          });
        }
      },
      async getDepartmentByUserId(idList, code) {
        await getDepartmentByUserId({
          userIdList: idList
        }).then(res => {
          this.tableData.forEach((element, index) => {
            if (element.code == code) {
              element['checkDepList'] = res.data
              element['checkUserList'] = idList
            }
            this.$set(this.tableData, index, element);
          });
          this.tableData = JSON.parse(JSON.stringify(this.tableData))
        })
      },
      async addRole(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let params = {
              departmentId: this.form.org,
              name: this.form.name

            }
            this.$emit('changeLoading', true)
            if (this.checkData && this.checkData.idStr) {
              params['idStr'] = this.checkData.idStr
              await updateRole(params).then(res => {
                this.getRoleList()
                this.addPositionFlag = false
                if (res.code === '00000') {
                  this.$message.success('保存成功');
                }
              })
            } else {
              await addRole(params).then(res => {
                this.getRoleList()
                this.addPositionFlag = false
                if (res.code === '00000') {
                  this.$message.success('保存成功');
                }
              })
            }
            this.$emit('changeLoading', false)
          } else {
            return false;
          }
        });
      },
      async deleteRole() {
        this.$emit('changeLoading', true)
        await deleteRole({
          idStr: this.checkData.idStr
        }).then(res => {
          this.getRoleList()
          this.delOrganizationFlag = false
          this.$emit('changeLoading', false)
          if (res.code === '00000') {
            this.$message.success("删除成功");
          }
        })
      },
      tableClick() {
        this.$emit('treeChangeFn', true)
        this.saveData['menuIdList'] = this.tree
      },
      anceCheck(row) {
        let idMap = {}
        this.tableData.forEach(element => {
          idMap[element.idStr] = element.code
        });
        if (this.tree.indexOf(row) > -1) {
          this.anceCheckList.push(idMap[row])
        } else {
          this.anceCheckList.splice(this.anceCheckList.indexOf(idMap[row]), 1)
        }
      },
      addPosition() {
        this.addPositionFlag = true;
        this.dialogAdd = true
      },
      more(data) {
        this.menuPosition.x = event.clientX;
        this.menuPosition.y = event.clientY - 60;
        this.showContextMenu = true;
        this.checkData = data
        this.form.name = data.name
        this.form.org = data.departmentId
      },
      handleClose() {
        this.form = {
          name: '',
          org: this.zyzcId,
        }
        this.$refs['form'].clearValidate();
        this.addPositionFlag = false
      },
      async otherData(row) {
        if (row === 'batch') {
          this.batchPerm = true
          this.$emit('treeChangeFn', true)
          const {
            href
          } = this.$router.resolve({
            path: `/otherData`,
            query: {
              qdsToken: base.localStorageGet('whTokenValue'),
              satoken: localStorage.getItem('storageWhSaToken'),
              idStr: this.menuList[0].idStr,
              checkId: this.roleIdStr,
              othersTree: this.othersTree.length > 0 ? this.othersTree[0].userIdList : [],
              otherDataId: this.tableData[0].code,
              queryType: 1,
              userIde: store.state.userInfo.warehouseLoginInfoOffice.userId || '',
              userName: store.state.userInfo.warehouseLoginInfoOffice.userName || '',
              userPhone: store.state.userInfo.warehouseLoginInfoOffice.userPhone || '',
              agencyId: localStorage.getItem('storageWhAgencyId') || '',
              agencyName: localStorage.getItem('storageWhAgencyName') || '',
            }
          });
          window.open(href, "_blank",
            "width=1250,height=760,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes");
        } else {
          this.batchPerm = false
          let clickThisOtherTree = []
          this.otherDataId = row.code
          await this.othersTree.forEach(element => {
            if (element.menuCode === row.code) {
              clickThisOtherTree = element.userIdList
            }
          });
          if (clickThisOtherTree.length > 0) {
            if (this.saveData['dataList'] && this.saveData['dataList'].length > 0) {
              let index = this.saveData.dataList.findIndex(item => item.code === row.code);
              if (index !== -1) {
                this.saveData.dataList[index].userList = clickThisOtherTree;
              } else {
                this.saveData.dataList.push({
                  code: row.code,
                  userList: clickThisOtherTree
                });
              }
            } else {
              this.saveData['dataList'] = []
              this.saveData.dataList = [{
                code: row.code,
                userList: clickThisOtherTree
              }]
            }
          } else {
            this.saveData['dataList'] = []
            this.saveData.dataList = [{
              code: row.code,
              userList: clickThisOtherTree
            }]
          }
          this.$emit('treeChangeFn', true)
          const {
            href
          } = this.$router.resolve({
            path: `/otherData`,
            query: {
              qdsToken: base.localStorageGet('whTokenValue'),
              satoken: localStorage.getItem('storageWhSaToken'),
              idStr: row.idStr,
              checkId: this.roleIdStr,
              othersTree: clickThisOtherTree,
              otherDataId: this.otherDataId,
              queryType: 1,
              userIde: store.state.userInfo.warehouseLoginInfoOffice.userId || '',
              userName: store.state.userInfo.warehouseLoginInfoOffice.userName || '',
              userPhone: store.state.userInfo.warehouseLoginInfoOffice.userPhone || '',
              agencyId: localStorage.getItem('storageWhAgencyId') || '',
              agencyName: localStorage.getItem('storageWhAgencyName') || '',
            }
          });
          window.open(href, "_blank",
            "width=1250,height=760,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes");
        }
      },
      clearTree() {
        this.mustNeedClear = true
        this.getRoleMenuAndData()
      },
      async saveTree() {
        let sendUserList = [];
        await getRedisData({
          type: 'sendUserList'
        }).then(res => {
          if (res.code === '00000') {
            sendUserList = res.data;
          }
        })
        if (this.batchPerm) {
          this.$emit('changeLoading', true)
          this.saveData.dataList = []
          this.tableData.forEach(element => {
            this.saveData.dataList.push({
              code: element.code,
              userList: JSON.parse(sendUserList)[0].otherData
            })
          });
          if (this.saveData.dataList) {
            this.saveData.dataList.forEach(element => {
              element.userList = [...new Set(element.userList)]
              element.userList.filter(item => item != 'null' && item != '' && item != undefined)
            });
          }
          await updateRoleMenuAndData(this.saveData).then(res => {
            this.getRoleMenuAndData()
            this.$emit('changeLoading', false)
            if (res.code === '00000') {
              this.$message.success('保存成功');
            }
          })
          localStorage.removeItem('sendUserList')
        } else {
          this.$emit('changeLoading', true)
          let userList = ''
          if (sendUserList) {
            let userList = JSON.parse(sendUserList)
            if (userList && userList.length > 0) {
              if (this.saveData.dataList) {
                userList.forEach(item => {
                  if (JSON.stringify(this.saveData.dataList).indexOf(item.otherDataId) != -1) {
                    this.saveData.dataList.forEach(element => {
                      if (element.code == item.otherDataId) {
                        element.userList = item.otherData
                      }
                    })
                  } else {
                    this.saveData.dataList.push({
                      code: item.otherDataId,
                      userList: item.otherData
                    })
                  }
                })
              }
            }
          }
          if (this.saveData.dataList) {
            this.saveData.dataList.forEach(element => {
              element.userList = [...new Set(element.userList)]
              element.userList.filter(item => item != 'null' && item != '' && item != undefined)
            });
          }
          if (this.anceCheckList.length > 0) {
            this.anceCheckList.forEach(element => {
              if (this.saveData.dataList && this.saveData.dataList.length > 0) {
                let hasAnceCode = this.saveData.dataList.some(item => {
                  return item.code == element
                })
                if (!hasAnceCode) {
                  this.saveData.dataList.push({
                    code: element,
                    userList: [store.state.userInfo.warehouseLoginInfoOffice.userId]
                  })
                }
              } else {
                this.saveData['dataList'] = []
                this.saveData.dataList.push({
                  code: element,
                  userList: [store.state.userInfo.warehouseLoginInfoOffice.userId]
                })
              }
            });
          }
          await updateRoleMenuAndData(this.saveData).then(res => {
            this.getRoleMenuAndData()
            this.$emit('changeLoading', false)
            if (res.code === '00000') {
              this.$message.success('保存成功');
            }
          })
          localStorage.removeItem('sendUserList')
        }
      },
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  .container {
    border-top: 1px solid #EFEFEF;
    height: calc(100vh - 160px);
    display: flex;
  }

  .menu {
    width: 260px;
    background-color: #fff;
    padding: 20px;
    box-sizing: border-box;
    border-right: 1px solid #EFEFEF;

    .addPosition {
      width: 100%;
      height: 34px;
      border-radius: 3px;
      border: 1px solid #FF7200;
      font-size: 14px;
      color: #FF7200;
      cursor: pointer;
      line-height: 34px;
      text-align: center;
      margin-bottom: 10px;

      img {
        width: 12px;
        height: 12px;
        margin-right: 8px;
      }
    }

    .el-menu-item {
      height: 36px;
      line-height: 36px;
      padding: 0 !important;
    }

    .el-menu-item:hover {
      .more {
        display: inline-block;
      }
    }

    .el-menu-item:hover,
    .el-menu-item:focus {
      outline: none;
      background-color: #F8F9FA;
    }

    .el-menu {
      border: none;
      box-sizing: border-box;
    }

    .nodeLabel {
      display: inline-block;
      font-size: 14px;
      max-width: 160px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .more {
      display: none;
      float: right;
      width: 20px;
      height: 20px;
      padding-top: 16px;
      text-align: center;
      background: url('@/assets/images/common/more.png') no-repeat center;
      background-size: 20px 20px;
    }

    .more:hover {
      background: url('@/assets/images/common/more-hover.png') no-repeat center;
      background-size: 20px 20px;
    }

  }

  .content {
    width: calc(100% - 255px);
    flex: 1;
    padding: 20px;
    box-sizing: border-box;
    background-color: #fff;


      .operaPerm {
        display: flex;
        overflow: auto;
      }

      /*滑动条*/
      .operaPerm::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }

      .operaPerm::-webkit-scrollbar-track {
        background-color: #fefefe;
      }

      .operaPerm::-webkit-scrollbar-thumb {
        background-color: #EBECED;
        border-radius: 4px;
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


  ::v-deep .el-checkbox-group {
    margin-left: 20px;
  }

  .el-select {
    width: 100%;
  }

  .flex-container {
    display: flex;
    justify-content: space-between;

    .otherData {
      font-size: 12px;
      color: #FF7200;
      line-height: 18px;
      cursor: pointer;
      text-decoration: underline;
    }
  }

  ::v-deep .lineC {
    .is-disabled .el-checkbox__inner {
      background-color: #CDCDCD;
      border-color: #CDCDCD;

      &::after {
        border-color: #E4E4E4;
      }
    }
  }

  ::v-deep .lineB {
    // display: inline-block;

    .is-checked .el-checkbox__inner {
      background: rgba(255, 114, 0, 0.15);
      border-color: rgba(255, 114, 0, 0.15);

      &::after {
        border-color: #FF7200;
      }
    }

    .el-checkbox {
      margin-right: 60px;
    }

    .el-checkbox:last-of-type {
      margin-right: 60px;
    }
  }

  ::v-deep .el-table__body tr.hover-row>td.el-table__cell {
    background-color: #fff;
  }

  ::v-deep .el-table__body tr:hover>td.el-table__cell {
    background-color: #fff;
  }
</style>