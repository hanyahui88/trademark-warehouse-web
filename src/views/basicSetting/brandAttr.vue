<template>
  <div class="brandAttr">
    <el-button class="tableAdd">添加</el-button>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="address" label="创建时间"></el-table-column>
      <el-table-column prop="address">
        <template slot="header">
          展示状态
          <el-tooltip class="item" effect="dark" content="展示状态决定分类是否在下拉列表中展示，已隐藏的分类不在下拉列表中展示，但隐藏分类并不影响历史数据中该分类数据的展示。"
            placement="bottom">
            <i class="el-icon-warning-outline"></i>
          </el-tooltip>
        </template>
      </el-table-column>
      <el-table-column prop="address" label="操作">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="edit(scope)">编辑</el-button>
          <el-button type="text" size="small" @click="hide(scope)">隐藏</el-button>
          <el-button type="text" size="small" @click="show(scope)">展示</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- dialog -->
    <!-- 编辑商标属性 -->
    <el-dialog title="编辑商标属性" :visible.sync="editBrandAttrFlag" width="30%">
      <div>
        <el-form ref="form" :model="editBrandAttrForm" label-width="100px">
          <el-form-item label="名称：">
            <el-input v-model="editBrandAttrForm.name"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="editBrandAttrFlag = false">确认添加</el-button>
      </span>
    </el-dialog>
    <!-- 展示/隐藏 -->
    <el-dialog :title="showOrHideForm.title" :visible.sync="showOrHideFlag" width="30%">
      <div>{{ showOrHideForm.info }}</div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="showOrHideFlag = false">确认添加</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {
        addTypeFlag: false,
        editBrandAttrFlag: false,
        showOrHideFlag: false,
        showOrHideForm: {
          title: '',
          info: '',
        },
        editBrandAttrForm: {
          name: ''
        },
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
        this.editBrandAttrFlag = true
      },
      hide(item) {
        this.showOrHideFlag = true
        this.showOrHideForm = {
          title: '隐藏商标属性',
          info: `此操作将隐藏当前属性，确认隐藏？
            分类隐藏后将不在下拉列表中展示，并不影响历史数据。`
        }
        console.log(item);
      },
      show(item) {
        this.showOrHideFlag = true
        this.showOrHideForm = {
          title: '展示商标属性',
          info: `此操作将展示当前属性，确认展示？`
        }
        console.log(item);
      },
    },
  }
</script>

<style lang='scss' scoped>
  .brandAttr {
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
  .el-select{
    width: 100%;
  }
</style>