<template>
  <div class="container">
    <!-- 左侧菜单组件 -->
    <div class="menu">
      <div class="addPosition" @click="addPosition">
        <img src="@/assets/images/common/add.png" alt="" />
        添加岗位
      </div>
      <div>
        <el-menu default-active="1" class="el-menu-vertical-demo" @select="handleSelect">
          <el-menu-item index="1">
            <span class="nodeLabel">菜单项一菜单项一菜单项一菜单项一菜单项一</span>
            <span class="more" @click.stop="more(data)"></span>
          </el-menu-item>
          <el-menu-item index="2">
            <span class="nodeLabel">菜单项二</span>
            <span class="more" @click.stop="more(data)"></span>
          </el-menu-item>
          <el-menu-item index="3">
            <span class="nodeLabel">菜单项三</span>
            <span class="more" @click.stop="more(data)"></span>
          </el-menu-item>
          <!-- 更多菜单项 -->
        </el-menu>
      </div>
    </div>
    <!-- 自定义的右键菜单 -->
    <div v-if="showContextMenu" class="custom-context-menu" :style="menuStyle">
      <ul>
        <li @click="doSomething('1')">添加组织</li>
        <li @click="doSomething('2')">编辑组织</li>
        <li @click="doSomething('3')">删除组织</li>
      </ul>
    </div>
    <!-- 右侧二级勾选框组件 -->
    <div class="content">
      <span
        style="display: inline-block;font-size: 14px;font-family: MicrosoftYaHei, MicrosoftYaHei;font-weight: bold;color: #333333;line-height: 18px;margin-bottom: 16px;">权限设置</span>
      <div>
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
                <span class="otherData" @click="otherData">批量设置</span>
              </div>
            </template>
            <template slot-scope="scope">
              <div class="flex-container lineC">
                <el-checkbox v-model="scope.row.dataPermission.checked" :disabled="true">
                  {{ scope.row.menuPermission.text }}
                </el-checkbox>
                <span class="otherData" @click="otherData">他人数据</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- dialog -->
    <!-- 添加岗位 -->
    <el-dialog title="添加岗位" :visible.sync="addPositionFlag" width="420px">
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
        <div class="btn" @click="delOrganizationFlag = false">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getRoleList,
    addRole,
    deleteRole,
    updateRole,
  } from '@/apis/orgManage/orgManage';
  export default {
    name: 'MenuCheckboxLayout',
    data() {
      return {
        showContextMenu: false,
        addPositionFlag: false,
        delOrganizationFlag: false,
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
    computed: {
      menuStyle() {
        return {
          top: this.menuPosition.y + 'px',
          left: this.menuPosition.x + 'px'
        };
      }
    },
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.showContextMenu = false;
      });
      this.getRoleList()
    },
    methods: {
      async getRoleList() {
        let res = await getRoleList({
          applicantIde: this.id
        });
        console.log(res);
      },
      doSomething(action) {
        if (action == 1) {
          this.addPositionFlag = true
          this.organizationTitle = '添加组织'
        } else if (action == 2) {
          this.addPositionFlag = true
          this.organizationTitle = '编辑组织'
        } else if (action == 3) {
          this.delOrganizationFlag = true
        }
        this.showContextMenu = false;
      },
      handleSelect(index, indexPath) {
        this.selectedMenu = `菜单项${index}被选中`;
        // 根据选中的菜单项更新右侧内容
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
      more(data) {
        this.menuPosition.x = event.clientX;
        this.menuPosition.y = event.clientY - 60;
        this.showContextMenu = true;
      },
      otherData(row) {
        const {
          href
        } = this.$router.resolve({
          path: `/otherData`,
          query: {
            // id: row.id,
            // paperName: this.paperName,
            // name: row.name,
            // examScore: row.examScore,
            // answersTime: row.answersTime
          }
        });
        window.open(href, "_blank",
          "width=980,height=760,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes");
      }
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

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
      padding: 0;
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
    flex: 1;
    padding: 20px;
    box-sizing: border-box;
    background-color: #fff;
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
    .is-checked .el-checkbox__inner {
      background: rgba(255, 114, 0, 0.15);
      border-color: rgba(255, 114, 0, 0.15);

      &::after {
        border-color: #FF7200;
      }
    }
  }
</style>