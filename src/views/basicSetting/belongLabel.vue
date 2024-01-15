<template>
  <div v-loading="belongLabelLoading" class="belongLabel">
    <div class="tableTool">
      <div>
        标签名称
        <el-input v-model="input" placeholder="请输入内容"></el-input>
        <el-button>商标类别</el-button>
      </div>
      <el-button class="tableAdd">添加</el-button>
    </div>
    <div class="label-pagination" >
      <g-pagination
        :query-params="labelPagination"
        @handlePaginationChange="handlePaginationChange"
      ></g-pagination>
    </div>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="标签名称"></el-table-column>
      <el-table-column prop="address" label="商标类别"></el-table-column>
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
import GPagination from '@/components/g-pagination';
  export default {
    name: '',
    components: {
      GPagination
    },
    data() {
      return {
        belongLabelLoading: false,
        labelPagination: {
          pageSize: 20,
          pageNo: 1,
          total: 0
        },
        input: '',
        addTypeFlag: false,
        currentPage4: 4,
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
    mounted() {
      this.belongLabelLoading = true;
      setTimeout(() => {
        this.belongLabelLoading = false;
      }, 3000);
    },

    methods: {
      tableAdd() {
        this.addTypeFlag = true
      },
      edit(item) {
        console.log(item);
      },
      deleteLabel (item) {
        console.log(item);
      },
      handlePaginationChange(params) {
        console.log({ ...params });
      },
    },
  }
</script>

<style lang='scss' scoped>
  .belongLabel {
    .tableTool {
      display: flex;
      flex-direction: row;
      justify-content: space-between;

      ::v-deep .el-input {
        width: 200px;
      }
    }

    .tableAdd {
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

    .label-pagination{
      text-align: right;
      margin: 5px 0;
    }
  }
</style>