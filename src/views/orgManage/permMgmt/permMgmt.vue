<template>
  <div class="container">
    <!-- 左侧菜单组件 -->
    <div class="menu">
      <div class="addPosition" @click="addPosition">
        <img src="@/assets/images/common/add.png" alt="" />
        添加岗位
      </div>
      <div>
        <el-menu default-active="0" class="el-menu-vertical-demo" @select="handleSelect">
          <el-menu-item :index="String(index)" v-for="(item, index) in menuList" :key="index">
            <span class="nodeLabel">{{ item.name }}</span>
            <span class="more" @click.stop="more(item)"></span>
          </el-menu-item>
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
                <el-checkbox v-model="tree">
                  {{ scope.row.name }}
                </el-checkbox>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="operationPermission" label="操作权限">
            <template slot-scope="scope">
              <div class="flex-container lineB">
                <el-checkbox v-model="tree" v-for="(item, index) in scope.row.children" :key="index">
                  {{ item.name }}
                </el-checkbox>
                <span v-for="(itemA, indexA) in scope.row.children" :key="indexA">
                  <el-checkbox v-model="tree" v-for="(item, index) in itemA.children" :key="index">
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
            <template>
              <div class="flex-container lineC">
                <el-checkbox v-model="tree" :disabled="true">
                  我的数据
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
    getRoleMenuAndData,
    getMenuTree,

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
        // tableData: [],
        tableData: [{
            "children": [],
            "code": "brand_plan",
            "color": "",
            "href": "",
            "icon": "",
            "idStr": "Gx",
            "level": 0,
            "name": "商标策划",
            "parentIdStr": "XZ",
            "parentIds": "",
            "sort": 1,
            "target": ""
          },
          {
            "children": [],
            "code": "brand_design",
            "color": "",
            "href": "",
            "icon": "",
            "idStr": "Pj",
            "level": 0,
            "name": "商标设计",
            "parentIdStr": "XZ",
            "parentIds": "",
            "sort": 2,
            "target": ""
          },
          {
            "children": [{
                "children": [{
                    "children": [],
                    "code": "brand_wh_wh_import",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "8q",
                    "level": 2,
                    "name": "交易商标供应管理-导入",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 39,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_export",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "LP",
                    "level": 2,
                    "name": "交易商标供应管理-导出",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 40,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_screen",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "lr4",
                    "level": 2,
                    "name": "交易商标供应管理-保存筛选",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 40,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_9gg",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "3y",
                    "level": 2,
                    "name": "交易商标供应管理-九宫格",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 41,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_remark",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "09",
                    "level": 2,
                    "name": "交易商标供应管理-批量备注",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 42,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_up",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "1Y",
                    "level": 2,
                    "name": "交易商标供应管理-批量上架",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 43,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_down",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "XqZ",
                    "level": 2,
                    "name": "交易商标供应管理-批量下架",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 44,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_label",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "Gxx",
                    "level": 2,
                    "name": "交易商标供应管理-批量添加标签",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 45,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_attr",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "PEj",
                    "level": 2,
                    "name": "交易商标供应管理-批量分配属性",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 46,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_wh",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "xPw",
                    "level": 2,
                    "name": "交易商标供应管理-批量分配仓库",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 47,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "brand_wh_wh_detail",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "dKo",
                    "level": 2,
                    "name": "交易商标供应管理-详情",
                    "parentIdStr": "ZG",
                    "parentIds": "",
                    "sort": 48,
                    "target": ""
                  }
                ],
                "code": "brand_wh_wh",
                "color": "",
                "href": "",
                "icon": "",
                "idStr": "ZG",
                "level": 1,
                "name": "商标总库",
                "parentIdStr": "xw",
                "parentIds": "",
                "sort": 17,
                "target": ""
              },
              {
                "children": [{
                    "children": [{
                        "children": [],
                        "code": "brand_wh_base_attr_add",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "oA",
                        "level": 2,
                        "name": "商标属性-添加",
                        "parentIdStr": "br",
                        "parentIds": "",
                        "sort": 36,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_attr_update",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "Dq",
                        "level": 2,
                        "name": "商标属性-修改",
                        "parentIdStr": "br",
                        "parentIds": "",
                        "sort": 37,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_attr_delete",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "yX",
                        "level": 2,
                        "name": "商标属性-删除",
                        "parentIdStr": "br",
                        "parentIds": "",
                        "sort": 38,
                        "target": ""
                      }
                    ],
                    "code": "brand_wh_base_attr",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "br",
                    "level": 2,
                    "name": "商标属性",
                    "parentIdStr": "w8",
                    "parentIds": "",
                    "sort": 27,
                    "target": ""
                  },
                  {
                    "children": [{
                        "children": [],
                        "code": "brand_wh_base_label_delete",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "eL",
                        "level": 2,
                        "name": "商标标签-删除",
                        "parentIdStr": "6x",
                        "parentIds": "",
                        "sort": 33,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_label_update",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "R7",
                        "level": 2,
                        "name": "商标标签-修改",
                        "parentIdStr": "6x",
                        "parentIds": "",
                        "sort": 34,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_label_add",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "nA",
                        "level": 2,
                        "name": "商标标签-添加",
                        "parentIdStr": "6x",
                        "parentIds": "",
                        "sort": 35,
                        "target": ""
                      }
                    ],
                    "code": "brand_wh_base_label",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "6x",
                    "level": 2,
                    "name": "商标标签",
                    "parentIdStr": "w8",
                    "parentIds": "",
                    "sort": 28,
                    "target": ""
                  },
                  {
                    "children": [{
                        "children": [],
                        "code": "brand_wh_base_son_add",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "Nw",
                        "level": 2,
                        "name": "子库管理-添加",
                        "parentIdStr": "m3",
                        "parentIds": "",
                        "sort": 30,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_son_update",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "V0",
                        "level": 2,
                        "name": "子库管理-编辑",
                        "parentIdStr": "m3",
                        "parentIds": "",
                        "sort": 31,
                        "target": ""
                      },
                      {
                        "children": [],
                        "code": "brand_wh_base_son_delete",
                        "color": "",
                        "href": "",
                        "icon": "",
                        "idStr": "KE",
                        "level": 2,
                        "name": "子库管理-删除",
                        "parentIdStr": "m3",
                        "parentIds": "",
                        "sort": 32,
                        "target": ""
                      }
                    ],
                    "code": "brand_wh_base_son",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "m3",
                    "level": 2,
                    "name": "子库管理",
                    "parentIdStr": "w8",
                    "parentIds": "",
                    "sort": 29,
                    "target": ""
                  }
                ],
                "code": "brand_wh_base",
                "color": "",
                "href": "",
                "icon": "",
                "idStr": "w8",
                "level": 1,
                "name": "基础配置",
                "parentIdStr": "xw",
                "parentIds": "",
                "sort": 26,
                "target": ""
              }
            ],
            "code": "brand_wh",
            "color": "",
            "href": "",
            "icon": "",
            "idStr": "xw",
            "level": 0,
            "name": "商标仓库",
            "parentIdStr": "XZ",
            "parentIds": "",
            "sort": 3,
            "target": ""
          },
          {
            "children": [],
            "code": "finance_manage",
            "color": "",
            "href": "",
            "icon": "",
            "idStr": "do",
            "level": 0,
            "name": "财务管理",
            "parentIdStr": "XZ",
            "parentIds": "",
            "sort": 4,
            "target": ""
          },
          {
            "children": [{
                "children": [{
                    "children": [],
                    "code": "org_staff_manage_batch",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "BR",
                    "level": 2,
                    "name": "批量操作",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 8,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "org_staff_manage_edit",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "2L",
                    "level": 2,
                    "name": "编辑员工",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 9,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "org_staff_manage_add_org",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "EN",
                    "level": 2,
                    "name": "添加组织",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 10,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "org_staff_manage_edit_org",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "Jl",
                    "level": 2,
                    "name": "编辑组织",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 11,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "org_staff_manage_delete_org",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "Yo",
                    "level": 2,
                    "name": "删除组织",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 12,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "org_staff_manage_add_preson",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "gx",
                    "level": 2,
                    "name": "添加员工",
                    "parentIdStr": "72",
                    "parentIds": "",
                    "sort": 13,
                    "target": ""
                  }
                ],
                "code": "org_staff_manage",
                "color": "",
                "href": "/staffManagement",
                "icon": "",
                "idStr": "72",
                "level": 1,
                "name": "组织员工管理",
                "parentIdStr": "l4",
                "parentIds": "",
                "sort": 6,
                "target": ""
              },
              {
                "children": [{
                    "children": [],
                    "code": "station_role_manage_add",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "rK",
                    "level": 2,
                    "name": "添加岗位",
                    "parentIdStr": "OB",
                    "parentIds": "",
                    "sort": 14,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "station_role_manage_edit",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "5y",
                    "level": 2,
                    "name": "编辑岗位",
                    "parentIdStr": "OB",
                    "parentIds": "",
                    "sort": 15,
                    "target": ""
                  },
                  {
                    "children": [],
                    "code": "station_role_manage_delete",
                    "color": "",
                    "href": "",
                    "icon": "",
                    "idStr": "z4",
                    "level": 2,
                    "name": "删除岗位",
                    "parentIdStr": "OB",
                    "parentIds": "",
                    "sort": 16,
                    "target": ""
                  }
                ],
                "code": "station_role_manage",
                "color": "",
                "href": "/positionManagement",
                "icon": "",
                "idStr": "OB",
                "level": 1,
                "name": "岗位权限管理",
                "parentIdStr": "l4",
                "parentIds": "",
                "sort": 7,
                "target": ""
              }
            ],
            "code": "org_manage",
            "color": "",
            "href": "",
            "icon": "",
            "idStr": "l4",
            "level": 0,
            "name": "组织管理",
            "parentIdStr": "XZ",
            "parentIds": "",
            "sort": 5,
            "target": ""
          }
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
      this.getMenuTree()

    },
    methods: {
      async getRoleList() {
        let res = await getRoleList({
          applicantIde: this.id
        });
        if (res) {
          this.menuList = res.data
          // this.getRoleMenuAndData(res.data[0].idStr)
        }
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
        let roleIdStr = this.menuList[index].idStr
        this.getRoleMenuAndData(roleIdStr)
      },
      async getRoleMenuAndData(roleIdStr) {
        let res = await getRoleMenuAndData({
          roleIdStr,
        });
        if (res) {
          console.log(res.data);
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
</style>