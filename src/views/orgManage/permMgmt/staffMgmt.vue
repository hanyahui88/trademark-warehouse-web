<template>
  <div id="staffMgmt">
    <div class="container">
      <!-- 左侧菜单组件 -->
      <div class="menu">
        <div>
          <el-select v-model="searchValue" multiple filterable remote reserve-keyword placeholder="请输入员工姓名/登录账号"
            :remote-method="remoteMethod" :loading="loading">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-menu :default-active="defaultActive" class="el-menu-vertical-demo" @select="handleSelect">
            <el-menu-item :index="item.userIdStr" v-for="(item, index) in userPageList" :key="index">
              <div class="staffItem">
                <span class="name">{{ item.name }}</span>
                <span class="phone">{{ item.phone }}</span>
              </div>
            </el-menu-item>
          </el-menu>
        </div>
      </div>
      <!-- 右侧二级勾选框组件 -->
      <div class="content">
        <span
          style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">基本信息</span>
        <div>
          <p class="basicInfo">
            <span class="title">员工姓名：</span>
            <span class="info">{{ userCheckObj.name }}</span>
            <span class="title">所属岗位：</span>
            <span class="info">{{userCheckObj.roleName }}</span>
            <span class="title">所属部门：</span>
            <span class="info">{{userCheckObj.departmentName }}</span>
            <span class="title">手机号：</span>
            <span class="info">{{userCheckObj.phone }}</span>
          </p>
          <span
            style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">权限设置</span>
          <el-table :data="tableData" style="width: 100%" border>
            <el-table-column prop="menuPermission" label="菜单权限" width="120">
              <template slot-scope="scope">
                <div class="flex-container">
                  <el-checkbox v-model="tree" :label="scope.row.code">
                    {{ scope.row.name }}
                  </el-checkbox>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="operationPermission" label="操作权限">
              <template slot-scope="scope">
                <div class="flex-container lineB">
                  <el-checkbox v-model="tree" v-for="(item) in scope.row.children" :label="item.code" :key="item.code">
                    {{ item.name }}
                  </el-checkbox>
                  <span v-for="(itemA, indexA) in scope.row.children" :key="indexA">
                    <el-checkbox v-model="tree" v-for="(item) in itemA.children" :label="item.code" :key="item.code">
                      {{ item.name }}
                    </el-checkbox>
                  </span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="dataPermission" width="240">
              <template slot="header">
                <div class="flex-container">
                  <span>数据权限</span>
                  <span class="otherData" @click="otherData">批量设置</span>
                </div>
              </template>
              <template slot-scope="scope">
                <div class="flex-container lineC">
                  <el-checkbox v-model="tree" :disabled="true">
                    我的数据
                  </el-checkbox>
                  <span class="otherData" @click="otherData(scope.row)">他人数据</span>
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
  import {
    getUserPageList,
  } from '@/apis/basicSetting/basicSetting';
  import {
    getMenuTree,
    getUserMenuAndData,
    updateUserMenuAndData
  } from '@/apis/orgManage/orgManage';
  export default {
    name: 'staffMgmt',
    data() {
      return {
        showContextMenu: false,
        addPositionFlag: false,
        mustNeedClear: false,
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
        data: [{
          label: '一级 1',
          children: [{
            label: '二级 1-1',
            children: [{
              label: '三级 1-1-1'
            }]
          }]
        }, {
          label: '一级 2',
          children: [{
            label: '二级 2-1',
            children: [{
              label: '三级 2-1-1'
            }]
          }, {
            label: '二级 2-2',
            children: [{
              label: '三级 2-2-1'
            }]
          }]
        }, {
          label: '一级 3',
          children: [{
            label: '二级 3-1',
            children: [{
              label: '三级 3-1-1'
            }]
          }, {
            label: '二级 3-2',
            children: [{
              label: '三级 3-2-1'
            }]
          }]
        }],
        defaultProps: {
          children: 'children',
          label: 'label'
        },
        roleIdStr: '',
        tableData: [],
        tree: [],
      };
    },
    computed: {},
    watch: {
      tree(newValue, oldValue) {
        if (newValue.length > 0 && oldValue.length > 0 && !this.mustNeedClear) {
          this.$emit('treeChangeFn', true)
        }
      }
    },
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
      this.getUserPageList()
      this.getMenuTree()
    },
    methods: {
      async getUserPageList() {
        let params = {
          pageSize: 500,
          pageNo: 1,
        }
        await getUserPageList(params).then(res => {
          this.userPageList = res.data.records
          this.defaultActive = this.userPageList[0].userIdStr
          this.roleIdStr = this.defaultActive
          this.userCheckObj = this.userPageList[0]
          this.getUserMenuAndData()
        })
      },
      async getMenuTree() {
        let res = await getMenuTree({
          applicantIde: this.id
        });
        if (res) {
          console.log(res.data);
          this.tableData = res.data
        }
      },
      handleSelect(index, indexPath) {
        this.userPageList.forEach(element => {
          if (element.userIdStr === index) {
            this.userCheckObj = element
            this.roleIdStr = element.userIdStr
          }
        });
        this.getUserMenuAndData()
      },
      async remoteMethod(query) {
        console.log(query);
        if (query !== '') {
          this.loading = true;
          this.searchValue = query
          let params = {
            pageSize: 500,
            pageNo: 1,
            vague: query
          }
          await getUserPageList(params).then(res => {
            this.options = res.data.records
          })
        } else {
          this.options = []
        }
      },
      async getUserMenuAndData() {
        let res = await getUserMenuAndData({
          userIdStr: this.roleIdStr,
        });
        if (res) {
          this.tree = []
          res.data.menuList.forEach(element => {
            this.tree.push(element.code)
          });
        }
      },
      clearTree() {
        this.mustNeedClear = true
        this.getUserMenuAndData()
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
      otherData() {

      }
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  #staffMgmt {
    .container {
      height: calc(100vh - 110px);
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
          justify-content: space-around;
          align-items: center;
          cursor: pointer;
        }
      }

      ::v-deep .el-input,
      ::v-deep .el-input__inner {
        width: 100%;
      }
    }

    .content {
      flex: 1;
      padding: 20px;
      box-sizing: border-box;
      background-color: #fff;

      .basicInfo {
        margin-bottom: 24px;

        .title {
          font-size: 14px;
          font-family: MicrosoftYaHei;
          color: #666666;
          line-height: 18px;
        }

        .info {
          font-size: 14px;
          font-family: MicrosoftYaHei;
          color: #222222;
          line-height: 18px;
          margin-right: 40px;
        }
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
</style>