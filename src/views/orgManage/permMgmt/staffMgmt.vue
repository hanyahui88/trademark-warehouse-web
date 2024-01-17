<template>
  <div id="staffMgmt">
    <div class="container">
      <!-- 左侧菜单组件 -->
      <div class="menu">
        <div>
          <el-select v-model="value" multiple filterable remote reserve-keyword placeholder="请输入员工姓名/登录账号"
            :remote-method="remoteMethod" :loading="loading">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-menu default-active="1" class="el-menu-vertical-demo" @select="handleSelect">
            <el-menu-item index="1">
              <div class="staffItem">
                <span class="name">张三</span>
                <span class="phone">12312312312</span>
              </div>
            </el-menu-item>
            <el-menu-item index="2">
              <div class="staffItem">
                <span class="name">张三</span>
                <span class="phone">12312312312</span>
              </div>
            </el-menu-item>
            <el-menu-item index="3">
              <div class="staffItem">
                <span class="name">张三</span>
                <span class="phone">12312312312</span>
              </div>
            </el-menu-item>
            <el-menu-item index="4">
              <div class="staffItem">
                <span class="name">张三</span>
                <span class="phone">12312312312</span>
              </div>
            </el-menu-item>
            <el-menu-item index="5">
              <div class="staffItem">
                <span class="name">张三</span>
                <span class="phone">12312312312</span>
              </div>
            </el-menu-item>
            <!-- 更多菜单项 -->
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
            <span class="info">张飞</span>
            <span class="title">所属岗位：</span>
            <span class="info">策划师</span>
            <span class="title">所属部门：</span>
            <span class="info">策划一部</span>
            <span class="title">手机号：</span>
            <span class="info">15095388888</span>
          </p>
          <span
            style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">权限设置</span>
          <el-table :data="tableData" style="width: 100%" border>
            <el-table-column prop="menuPermission" label="菜单权限" width="120">
              <template slot-scope="scope">
                <div class="flex-container">
                  <el-checkbox v-model="scope.row.menuPermission.checked"
                    :disabled="scope.$index === 0 || scope.$index === 2 || scope.$index === 3 || scope.$index === 4">
                    {{ scope.row.menuPermission.text }}
                  </el-checkbox>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="operationPermission" label="操作权限">
              <template slot-scope="scope">
                <div class="flex-container lineB">
                  <el-checkbox-group v-model="scope.row.operationPermission">
                    <el-checkbox label="操作1"></el-checkbox>
                    <el-checkbox label="操作2"></el-checkbox>
                    <el-checkbox label="操作3"></el-checkbox>
                    <el-checkbox label="操作1"></el-checkbox>
                    <el-checkbox label="操作2"></el-checkbox>
                    <el-checkbox label="操作3"></el-checkbox>
                    <el-checkbox label="操作1"></el-checkbox>
                    <el-checkbox label="操作2"></el-checkbox>
                    <el-checkbox label="操作3"></el-checkbox>
                    <el-checkbox label="操作1"></el-checkbox>
                    <el-checkbox label="操作2"></el-checkbox>
                    <el-checkbox label="操作3"></el-checkbox>
                  </el-checkbox-group>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="dataPermission" width="240">
              <template slot="header">
                <div class="flex-container">
                  <span>数据权限</span>
                  <span class="otherData">批量设置</span>
                </div>
              </template>
              <template slot-scope="scope">
                <div class="flex-container lineC">
                  <el-checkbox v-model="scope.row.dataPermission.checked" :disabled="true">
                    {{ scope.row.menuPermission.text }}
                  </el-checkbox>
                  <span class="otherData" @click="otherData">他人数据</span>
                </div>
                <span class="tableTip" v-if="scope.row.menuPermission.text === '菜单1'">
                  <i class="el-icon-warning-outline"></i>
                  已设置策划一部等2个部门下共10人
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <el-dialog title="添加岗位" :visible.sync="addPositionFlag" width="30%">
        <div>
          <el-form ref="form" :model="form" label-width="100px">
            <el-form-item label="岗位名称：">
              <el-input v-model="form.name"></el-input>
            </el-form-item>
            <el-form-item label="所属组织：">
              <el-select v-model="form.org" placeholder="请选择活动区域">
                <el-option label="区域一" value="shanghai"></el-option>
                <el-option label="区域二" value="beijing"></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button type="primary" @click="addPositionFlag = false">确认添加</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'staffMgmt',
    data() {
      return {
        showContextMenu: false,
        addPositionFlag: false,
        menuPosition: {
          x: 0,
          y: 0
        },
        selectedMenu: '',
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
        form: {
          name: '',
          org: '',
        },
        tableData: [{
            menuPermission: {
              checked: false,
              text: '菜单1'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据1'
            },
          },
          {
            menuPermission: {
              checked: false,
              text: '菜单2'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据2'
            },
          },
          {
            menuPermission: {
              checked: false,
              text: '菜单3'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据3'
            },
          },
          {
            menuPermission: {
              checked: false,
              text: '菜单4'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据4'
            },
          },
          {
            menuPermission: {
              checked: false,
              text: '菜单5'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据5'
            },
          },
          {
            menuPermission: {
              checked: false,
              text: '菜单6'
            },
            operationPermission: [],
            dataPermission: {
              checked: true,
              text: '数据6'
            },
          },
        ],
      };
    },
    computed: {},
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
    },
    methods: {
      handleSelect(index, indexPath) {
        this.selectedMenu = `菜单项${index}被选中`;
        // 根据选中的菜单项更新右侧内容
      },
      remoteMethod(query) {
        if (query !== '') {
          this.loading = true;
        } else {
          this.options = [];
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
      otherData() {

      }
    }
  };
</script>

<style scoped lang="scss">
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

      .el-checkbox__label {
        color: #222;
      }
    }

    ::v-deep .lineB {
      .is-checked .el-checkbox__inner {
        background: rgba(255, 114, 0, 0.15);
        border-color: rgba(255, 114, 0, 0.15);

        &::after {
          border-color: #FF7200;
        }
      }
    }
  }
</style>