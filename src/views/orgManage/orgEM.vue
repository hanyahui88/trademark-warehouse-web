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
          <el-button type="primary">添加员工</el-button>
          <el-button type="primary">批量操作</el-button>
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
        <el-table-column prop="name" label="操作邮箱"></el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'MyComponent',
    data() {
      return {
        filterText: '',
        tabelSearchText: '',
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
        tableData: [
          // 表格数据
        ],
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
      }
    }
  };
</script>

<style scoped lang="scss">
  .container {
    display: flex;
    height: calc(100vh - 70px);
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
</style>