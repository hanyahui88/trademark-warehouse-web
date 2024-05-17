<template>
  <div id="staffMgmt">
    <div class="container">
      <!-- 左侧菜单组件 -->
      <div class="menu">
        <div style="height: 100%;">
          <el-input placeholder="请输入员工姓名/登录账号" @change="remoteMethod" v-model="searchValue" clearable
            suffix-icon="el-icon-search" style="margin-bottom: 10px;display: inline-block;">
          </el-input>
          <div style="height: calc(100% - 30px);overflow-y: auto;">
            <el-menu :default-active="defaultActive" class="el-menu-vertical-demo" @select="handleSelect">
              <el-menu-item :index="item.userIdStr" v-for="(item, index) in userPageList" :key="index">
                <div class="staffItem">
                  <el-tooltip v-if="item.name.length > 5" class="item" effect="light" :content="item.name"
                    placement="top-start">
                    <span class="name">{{ item.name }}</span>
                  </el-tooltip>
                  <span v-if="item.name.length <= 5" class="name">{{ item.name }}</span>
                  <span class="phone">{{ item.phone }}</span>
                </div>
              </el-menu-item>
            </el-menu>
          </div>
        </div>
      </div>
      <!-- 右侧二级勾选框组件 -->
      <div class="content">
        <span
          style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">基本信息</span>
        <div style="height: calc(100% - 110px); width: 100%;">
          <p class="basicInfo">
            <span class="basicInfoTitle">员工姓名：</span>
            <span class="basicInfoVal">{{ userCheckObj.name }}</span>
            <span class="basicInfoTitle">所属岗位：</span>
            <span class="basicInfoVal">{{userCheckObj.roleName }}</span>
            <span class="basicInfoTitle">所属部门：</span>
            <span class="basicInfoVal">{{userCheckObj.departmentName }}</span>
            <span class="basicInfoTitle">手机号：</span>
            <span class="basicInfoVal">{{userCheckObj.phone }}</span>
          </p>
          <span
            style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">权限设置</span>
          <el-table :data="tableData" height="100%" style="width: 100%" border>
            <el-table-column prop="menuPermission" label="菜单权限" width="120">
              <template slot-scope="scope">
                <div class="flex-container">
                  <el-checkbox v-model="tree" :label="scope.row.idStr"
                    @change="{tableClick(),anceCheck(scope.row.idStr)}">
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
            <el-table-column prop="dataPermission" width="240">
              <template slot="header">
                <div class="flex-container">
                  <span>数据权限</span>
                  <span class="otherData" @click="otherData('batch')">批量设置</span>
                </div>
              </template>
              <template slot-scope="scope">
                <div class="flex-container lineC">
                  <div v-if="scope.row.checkUserList && scope.row.checkUserList.length > 0">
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
    </div>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import store from "@/store/index";
  import {
    getUserPageList,
  } from '@/apis/basicSetting/basicSetting';
  import {
    getMenuTree,
    getUserMenuAndData,
    updateUserMenuAndData,
    getDepartmentByUserId,
  } from '@/apis/orgManage/orgManage';
  import {
    getRedisData
  } from '@/apis/common/common';
  export default {
    name: 'StaffMgmt',
    data() {
      return {
        checked: true,
        showContextMenu: false,
        addPositionFlag: false,
        mustNeedClear: false,
        batchPerm: false,
        menuPosition: {
          x: 0,
          y: 0
        },
        searchValue: '',
        defaultActive: '',
        loading: false,
        options: [],
        userCheckObj: {},
        userPageList: [],
        defaultProps: {
          children: 'children',
          label: 'label'
        },
        roleIdStr: '',
        tableData: [],
        tree: [],
        saveData: {},
        othersTree: [],
        menuTreeData: '',
        anceCheckList: [],
      };
    },
    computed: {},
    watch: {},
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
      this.getMenuTree()
      setTimeout(() => {
        this.getUserPageList()
      }, 500);
    },
    methods: {
      async getUserPageList() {
        this.$emit('changeLoading', true)
        let params = {
          pageSize: 500,
          pageNo: 1,
        }
        await getUserPageList(params).then(res => {
          this.userPageList = res.data.records
          this.defaultActive = this.userPageList[0].userIdStr
          this.saveData['userIdStr'] = res.data.records[0].userIdStr
          this.roleIdStr = this.defaultActive
          this.userCheckObj = this.userPageList[0]
          this.getUserMenuAndData()
          this.$emit('changeLoading', false)
        })
      },
      async getMenuTree() {
        this.$emit('changeLoading', true)
        let res = await getMenuTree({
          applicantIde: this.id
        });
        if (res) {
          this.menuTreeData = JSON.stringify(res.data)
          this.tableData = res.data
          this.$emit('changeLoading', false)
        }
      },
      handleSelect(index, indexPath) {
        this.userPageList.forEach(element => {
          if (element.userIdStr === index) {
            this.userCheckObj = element
            this.roleIdStr = element.userIdStr
            this.saveData.userIdStr = element.userIdStr
          }
        });
        this.getUserMenuAndData()
        this.getUserPageListAll()
      },

      async getUserPageListAll() {
        this.$emit('changeLoading', true)
        let params = {
          pageSize: 500,
          pageNo: 1,
        }
        await getUserPageList(params).then(res => {
          this.userPageList = res.data.records
          this.searchValue = ''
          this.$emit('changeLoading', false)
        })
      },
      async remoteMethod(query) {
        this.$emit('changeLoading', true)
        this.searchValue = query
        let params = {
          pageSize: 500,
          pageNo: 1,
          vague: query
        }
        await getUserPageList(params).then(res => {
          this.userPageList = res.data.records
          this.$emit('changeLoading', false)
        })
      },
      async getUserMenuAndData() {
        this.tableData = JSON.parse(this.menuTreeData)
        this.$emit('changeLoading', true)
        let res = await getUserMenuAndData({
          userIdStr: this.roleIdStr,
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
      handleCheckChange(data, checked, indeterminate) {
        console.log(data, checked, indeterminate);
      },
      handleNodeClick(data) {
        console.log(data);
      },
      addPosition() {
        this.addPositionFlag = true;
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
              idStr: this.userPageList[0].idStr,
              checkId: this.roleIdStr,
              othersTree: this.othersTree.length > 0 ? this.othersTree[0].userIdList : [],
              otherDataId: this.tableData[0].code,
              queryType: 2,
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
              queryType: 2,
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
        this.getUserMenuAndData()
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
              element.userList.push(this.roleIdStr)
              element.userList = [...new Set(element.userList)]
              element.userList.filter(item => item != 'null' && item != '' && item != undefined)
            });
          }
          await updateUserMenuAndData(this.saveData).then(res => {
            this.getUserMenuAndData()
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
              if (!element.userList) {
                element['userList'] = []
              }
              element.userList.push(this.roleIdStr)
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
          } else {
            if (this.saveData.dataList) {
              this.saveData.dataList = this.saveData.dataList.filter(elem => {
                return !(elem.userList.length === 1 && elem.userList[0] == store.state.userInfo
                  .warehouseLoginInfoOffice.userId);
              });
            }
          }
          await updateUserMenuAndData(this.saveData).then(res => {
            this.$emit('changeLoading', false)
            if (res.code === '00000') {
              this.$message.success('保存成功');
            }
          })
          localStorage.removeItem('sendUserList')
          this.getUserMenuAndData()
        }
      },
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  #staffMgmt {
    border-top: 1px solid #EFEFEF;

    .container {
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
        width: 200px;
        height: 34px;
        margin-left: 18px;
        margin-top: 10px;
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
        padding-left: 0 !important;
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

      .el-menu-vertical-demo {
        margin-top: 10px;

        .staffItem {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          cursor: pointer;

          .name {
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            width: 115px;
            margin-right: 10px;
          }
        }
      }

      ::v-deep .el-input,
      ::v-deep .el-input__inner {
        width: 100%;
        height: 32px;
      }

      ::v-deep .el-input__icon {
        position: relative;
        bottom: 4px;
      }
    }

    .content {
      flex: 1;
      width: calc(100% - 255px);
      padding: 20px;
      box-sizing: border-box;
      background-color: #fff;

      .basicInfo {
        margin-bottom: 24px;

        .basicInfoTitle {
          font-size: 14px;
          font-family: MicrosoftYaHei;
          color: #666666;
          line-height: 18px;
        }

        .basicInfoVal {
          font-size: 14px;
          font-family: MicrosoftYaHei;
          color: #222222;
          line-height: 18px;
          margin-right: 40px;
        }
      }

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

    ::v-deep .el-checkbox-group {
      margin-left: 20px;
    }

    .el-select {
      width: 100%;
    }

    .flex-container {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .otherData {
        font-size: 12px;
        color: #FF7200;
        line-height: 18px;
        cursor: pointer;
        text-decoration: underline;
      }
    }


    .tableTip {
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #999999;
      line-height: 18px;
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
      display: inline-block;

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
  }

  ::v-deep .el-table__body tr.hover-row>td.el-table__cell {
    background-color: #fff;
  }

  ::v-deep .el-table--enable-row-hover .el-table__body tr:hover>td.el-table__cell {
    background-color: #fff;
  }
</style>