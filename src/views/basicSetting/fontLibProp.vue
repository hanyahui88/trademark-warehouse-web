<template>
  <div class="fontLibProp">
    <el-button class="tableAdd">添加</el-button>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="address" label="负责部门"></el-table-column>
      <el-table-column prop="address" label="创建时间"></el-table-column>
      <el-table-column prop="address" label="操作">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="edit(scope)">编辑</el-button>
          <el-button type="text" size="small" @click="deleteLabel(scope)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {
        addTypeFlag: false,
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1517 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1519 弄'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1516 弄'
        }]
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      tableAdd() {
        this.addTypeFlag = true
      },
      edit(item) {
        console.log(item);
      },
      hideleteLabelde(item) {
        console.log(item);
      },
    },
  }
</script>

<style lang='scss' scoped>
  .fontLibProp {
    .tableAdd {
      float: right;
      padding: 8px 30px;
      color: #e66700;
      border-color: #e66700;
      background-color: #fff1e6;
      outline: none;
    }

    .tableInfo {
      padding-top: 10px;
      width: 100%;
    }
  }
</style>