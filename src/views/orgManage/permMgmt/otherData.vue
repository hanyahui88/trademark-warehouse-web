<template>
  <div id="otherData" v-loading="belongLabelLoading">
    <div class="header">
      <div class="left-part">
        <span class="left-part-title">选择可查看的部门</span>
        <div
          style="display: inline-block;height: 100%;width: 100%;box-sizing: border-box;overflow: auto;padding-right: 10px;">
          <el-tree :data="treeData" node-key="idStr" :props="defaultProps" show-checkbox
            @check-change="handleCheckChange" :default-checked-keys="checkKeys" @node-click="handleNodeClick"
            default-expand-all :expand-on-click-node="false"></el-tree>
        </div>
      </div>
      <div class="right-part">
        <div>
          <span class="right-part-title">选择可查看的员工</span>
          <span class="SNOP">已选 <span>{{ selectedRows?selectedRows.length:0 }}</span> 人</span>
        </div>
          <el-checkbox style="position: relative;z-index: 10;top: 32px;left: 10px;" v-model="tableAllSelect" @change="(checked) => tableAllSelectFn(checked)"></el-checkbox>
          <el-table :data="tableData" height="calc(100vh - 140px)" style="width: 100%" ref="multipleTable">
          <el-table-column width="55">
            <template slot-scope="scope">
              <el-checkbox v-model="selectedStatus[scope.row.userIdStr]" :disabled="scope.row.userIdStr === checkId" @change="(checked) => tableSelect(checked,scope.row.userIdStr)"></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="员工姓名"></el-table-column>
          <el-table-column prop="departmentName" label="所属部门"></el-table-column>
          <el-table-column prop="roleName" label="所属岗位"></el-table-column>
          <el-table-column prop="phone" label="登录账号"></el-table-column>
        </el-table>
      </div>
    </div>
    <div class="footer" style="height: 56px; position: fixed; bottom: 0; left: 0; right: 0;">
      <el-button @click="windowClose">取消</el-button>
      <el-button type="primary" v-preventReClick="2000" @click="closeWindow">保存设置</el-button>
    </div>
  </div>
</template>

<script>
  import { resolveUserId, acceptTokenFromQuery } from '@/utils/session';
  import store from "@/store/index";
  import {
    getDepartmentDataTreeNoStore
  } from '@/apis/orgManage/orgManage';
  import {
    getUserPageListNoStore,
  } from '@/apis/basicSetting/basicSetting';
  import {
    getRedisDataNoStore,
    addRedisDataNoStore
  } from '@/apis/common/common';
  export default {
    name: '',
    components: {},
    data() {
      return {
        belongLabelLoading: false,
        treeData: [],
        tableData: [],
        selectedRows: [],
        idStr: '',
        agencyId: '',
        othersTree: [],
        queryType: 1,
        checkKeys: [],
        checkId: '',
        userIde: '',
        userName: '',
        userPhone: '',
        agencyName: '',
        otherDataId: '',
        defaultProps: {
          children: 'children',
          label: 'name',
          isLeaf: (data, node) => {
            if (node.level === 2) {
              return true
            }
          }
        },
        selectedStatus:{},
        tableAllSelect:false,
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      // 本页是弹窗专用页：只有 URL 确实带了有效 qdsToken 才允许覆盖本地会话。
      // 之前无条件写入会在菜单直连/刷新时把有效 token 覆盖成 undefined，
      // 导致后续请求全部 S0202、守卫清空会话，整个应用（含其它标签页）被登出。
      acceptTokenFromQuery(this.$route.query.qdsToken);
      this.userIde = this.$route.query.userIde || resolveUserId()
      this.userName = this.$route.query.userName
      this.userPhone = this.$route.query.userPhone

      this.checkId = this.$route.query.checkId
      this.agencyId = this.$route.query.agencyId
      this.agencyName = this.$route.query.agencyName
      this.queryType = this.$route.query.queryType
      this.idStr = this.$route.query.idStr
      this.selectedRows = Array.isArray(this.$route.query.othersTree) ? this.$route.query.othersTree : [this.$route
        .query
        .othersTree
      ]
      this.otherDataId = this.$route.query.otherDataId
      this.initSelectedStatus(this.selectedRows)
      this.getDepartmentDataTree()
    },
    methods: {
      selectableFunc(row) {
        return row.userIdStr !== this.checkId;
      },
      disabledFunc(row) {
        return row.userIdStr === this.checkId;
      },
      async getDepartmentDataTree() {
        this.belongLabelLoading = true;
        let params = {
          menuCode: this.otherDataId,
          queryType: Number(this.queryType),
          userIde: this.userIde,
          userIdStr: this.userIde,
          userName: this.userName,
          userPhone: this.userPhone,
          agencyId: this.agencyId,
          agencyName: this.agencyName,
        }
        if (params.queryType == '1') {
          params['roleIdStr'] = this.checkId
        } else if (params.queryType == '2') {
          params['userIdStr'] = this.checkId
        }
        let res = await getDepartmentDataTreeNoStore(params);
        if (res) {
          this.treeData = res.data
          if (this.treeData && this.treeData.length > 0) {
            this.treeData.forEach(element => {
              this.traverseTree(element)
            });
            this.checkTree = this.treeData[0]
          }
          if (this.checkTree) {
            this.getUserPageList()
          }
          this.belongLabelLoading = false;
        }
      },
      traverseTree(node) {
        if (node.selectType == '2') {
          this.checkKeys.push(node.idStr);
        }
        if (node.children && node.children.length > 0) {
          for (let i = 0; i < node.children.length; i++) {
            this.traverseTree(node.children[i]);
          }
        }
      },
      async getUserPageList() {
        this.belongLabelLoading = true;
        await getUserPageListNoStore({
          pageSize: 500,
          pageNo: 1,
          departmentId: this.checkTree.idStr,
          userIde: this.userIde,
          userIdStr: this.userIde,
          userName: this.userName,
          userPhone: this.userPhone,
          agencyId: this.agencyId,
          agencyName: this.agencyName,
        }).then(res => {
          this.tableData = res.data.records
          if (this.selectedRows) {
            this.$refs.multipleTable.clearSelection()
            this.$nextTick(_ => {
                let selectedRows = Array.isArray(this.$route.query.othersTree) ? this.$route.query.othersTree : [this.$route.query.othersTree]
                selectedRows.forEach(row => {
                this.tableData.forEach(item => {
                  if (row == item.userIdStr) {
                    this.$refs.multipleTable.toggleRowSelection(item, true);
                  }
                })
              });
            })
          }
          const isAllSelected = this.checkTableAllRowsSelected();
          this.tableAllSelect = isAllSelected;
          this.belongLabelLoading = false;
        })
      },
      tableAllSelectFn(type){
        this.tableData.forEach(item => {
          this.selectedStatus[item.userIdStr] = type;
          this.$refs.multipleTable.toggleRowSelection(item, type);
        })
        console.log("🚀 ~ tableAllSelectFn ~ this.selectedStatus:", this.selectedStatus)
      },
      checkTableAllRowsSelected() {
        if (!Array.isArray(this.tableData) || this.tableData.length === 0) {
          return false;
        }
        return this.tableData.every(item => {
          const rowId = item?.userIdStr;
          return rowId ? !!this.selectedStatus[rowId] : false;
        });
      },
      tableSelect(type,id){
        this.selectedStatus[id] = type;
        this.tableData.forEach(item => {
          if (id == item.userIdStr) {
            this.$refs.multipleTable.toggleRowSelection(item, type);
          }
        })
        const isAllSelected = this.checkTableAllRowsSelected();
        this.tableAllSelect = isAllSelected;
      },
      getSelectedRows() {
        return Object.keys(this.selectedStatus).filter(userId => this.selectedStatus[userId]);
      },
      initSelectedStatus(initSelectedIds) {
        this.selectedStatus = {};
        initSelectedIds.forEach(id => {
          this.selectedStatus[id] = true;
        });
      },
      handleNodeClick(data) {
        this.checkTree = data
        this.getUserPageList()
      },
      handleCheckChange(data, checked, indeterminate) {
        console.log(data, checked, indeterminate);
      },
      windowClose() {
        window.close()
      },
      async closeWindow() {
        let saveArr = []
        for (const key in this.selectedStatus) {
          if (Object.hasOwnProperty.call(this.selectedStatus, key)) {
            const element = this.selectedStatus[key];
            if(element){
              saveArr.push(key)
            }
          }
        }
        let idStrArr = []
        if (saveArr && saveArr.length > 0) {
          saveArr.forEach(element => {
            if (element) {
              idStrArr.push(element)
            }
          });
        }
        let userList = [];
        await getRedisDataNoStore({
          userIde: this.userIde,
          userIdStr: this.userIde,
          userName: this.userName,
          userPhone: this.userPhone,
          agencyId: this.agencyId,
          agencyName: this.agencyName,
          type: 'sendUserList'
        }).then(res => {
          if (res.code === '00000' && res.data.length > 0) {
            userList = JSON.parse(res.data);
          }
        })
        if (userList && userList.length > 0) {
          if (JSON.stringify(userList).indexOf(this.otherDataId) != -1) {
            userList.forEach(element => {
              if (element.otherDataId == this.otherDataId) {
                element.otherData = idStrArr
              }
            });
          } else {
            userList.push({
              otherDataId: this.otherDataId,
              otherData: idStrArr
            })
          }
          await addRedisDataNoStore({
            userIde: this.userIde,
            userIdStr: this.userIde,
            userName: this.userName,
            userPhone: this.userPhone,
            agencyId: this.agencyId,
            agencyName: this.agencyName,
            type: 'sendUserList',
            content: JSON.stringify(userList)
          }).then(res => {
            if (res.code === '00000') {
              window.close();
            }
          })
        } else {
          let saveData = {}
          saveData['otherDataId'] = this.otherDataId
          saveData['otherData'] = idStrArr
          await addRedisDataNoStore({
            userIde: this.userIde,
            userIdStr: this.userIde,
            userName: this.userName,
            userPhone: this.userPhone,
            agencyId: this.agencyId,
            agencyName: this.agencyName,
            type: 'sendUserList',
            content: JSON.stringify([saveData])
          }).then(res => {
            if (res.code === '00000') {
              window.close();
            }
          })
        }
      }
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #otherData {
    padding: 10px;
    box-sizing: border-box;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .header {
    flex: 1;
    display: flex;
    justify-content: space-between;
  }

  .left-part {
    margin-right: 10px;
    width: 260px;
    background: #FFFFFF;
    box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
    border-radius: 4px;
    box-sizing: border-box;
    padding: 20px 10px;
    padding-bottom: 56px;
    height: calc(100vh - 56px);
  }

  .right-part {
    flex-grow: 1;
    background: #FFFFFF;
    box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
    border-radius: 4px;
    box-sizing: border-box;
    padding: 20px;
    width: calc(100% - 300px);

    .SNOP {
      font-size: 12px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: 400;
      color: #373737;
      margin-left: 16px;

      span {
        color: #ff7200;
      }
    }
  }

  .left-part-title,
  .right-part-title {
    display: inline-block;
    font-size: 14px;
    font-family: MicrosoftYaHei, MicrosoftYaHei;
    font-weight: bold;
    color: #373737;
    line-height: 19px;
    margin-bottom: 20px;
  }

  .footer {
    position: fixed;
    background: #FFFFFF;
    box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
    padding: 12px 30px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    z-index: 2;

    .el-button {
      margin-left: 24px;
      font-size: 14px;
    }
  }

  ::v-deep .is-disabled .el-checkbox__inner {
    background-color: #CDCDCD !important;
    border-color: #CDCDCD !important;

    &::after {
      border-color: #fff !important;
    }
  }

  #otherData {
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
</style>