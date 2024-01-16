<template>
  <div class="container">
    <!-- 左侧菜单组件 -->
    <div class="menu">
      <div style="font-size: 12px;color: #aaa;padding: 10px 0;">注：鼠标右击组织岗位可管理岗位</div>
      <el-button type="primary" @click="addPosition">添加岗位</el-button>
      <div @contextmenu.prevent="openContextMenu">
        <el-menu default-active="1" class="el-menu-vertical-demo" @select="handleSelect">
          <el-menu-item index="1">菜单项一</el-menu-item>
          <el-menu-item index="2">菜单项二</el-menu-item>
          <el-menu-item index="3">菜单项三</el-menu-item>
          <!-- 更多菜单项 -->
        </el-menu>
      </div>
    </div>
    <!-- 自定义的右键菜单 -->
    <div v-if="showContextMenu" class="custom-context-menu" :style="menuStyle">
      <ul>
        <li @click="doSomething('选项1')">选项1</li>
        <li @click="doSomething('选项2')">选项2</li>
        <li @click="doSomething('选项3')">选项3</li>
      </ul>
    </div>
    <!-- 右侧二级勾选框组件 -->
    <div class="content">
      权限设置：
      <div>
        <el-tree :data="data" :props="defaultProps" show-checkbox @node-click="handleNodeClick"
          @check-change="handleCheckChange"></el-tree>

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
</template>

<script>
  export default {
    name: 'MenuCheckboxLayout',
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
    },
    methods: {
      openContextMenu(event) {
        console.log(event);
        this.menuPosition.x = event.clientX;
        this.menuPosition.y = event.clientY - 60;
        this.showContextMenu = true;
      },
      doSomething(action) {
        alert(`你点击了${action}`);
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
    }
  };
</script>

<style scoped>
  .container {
    height: calc(100vh - 110px);
    display: flex;
  }

  .menu {
    width: 20%;
    background-color: #fff;
    padding: 10px;
    box-sizing: border-box;
  }

  .content {
    flex: 1;
    padding: 10px;
    box-sizing: border-box;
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
    padding: 8px 12px;
    cursor: pointer;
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
</style>