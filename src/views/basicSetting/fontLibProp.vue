<template>
  <div class="fontLibProp">
    <el-button class="tableAdd" type="primary" @click="addRepository()">
      <img src="@/assets/images/common/addA.png" alt="" />
      添加
    </el-button>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="address" label="负责部门"></el-table-column>
      <el-table-column prop="address" label="创建时间"></el-table-column>
      <el-table-column prop="address" label="操作" width="120">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="addRepository(scope)">编辑</el-button>
          <img style="width: 16px;height: 16px;cursor: pointer;position: relative;top: 5px;" @click="deleteLabel(scope)"
            src="@/assets/images/common/icon-delete.png" alt="" />
        </template>
      </el-table-column>
    </el-table>
    <!-- dialog -->
    <!-- 编辑仓库 -->
    <el-dialog title="编辑仓库" :visible.sync="editRepositoryFlag" width="30%">
      <div>
        <el-form ref="form" :model="editRepositoryForm" label-width="100px">
          <el-form-item label="仓库名称：">
            <el-input v-model="editRepositoryForm.name"></el-input>
          </el-form-item>
          <el-form-item label="所属部门：">
            <el-select v-model="editRepositoryForm.department" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="editRepositoryFlag = false">确认添加</el-button>
      </span>
    </el-dialog>
    <!-- 删除仓库 -->
    <el-dialog :visible.sync="deleteRepositoryFlag" width="380px" :before-close="closeDialog" center :show-close="false"
      class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除仓库</div>
          <div class="text">此操作删除当前仓库后，该仓库下商标默认重置为空，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="deleteRepositoryFlag = false">取 消</div>
        <div class="btn" @click="deleteRepositoryFlag = false">确 认</div>
      </div>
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
        editRepositoryFlag: false,
        deleteRepositoryFlag: false,
        editRepositoryForm: {
          name: '',
          department: ''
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
      addRepository(item) {
        this.editRepositoryFlag = true
        console.log(item);
      },
      deleteLabel(item) {
        this.deleteRepositoryFlag = true
        console.log(item);
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  .fontLibProp {
    .tableAdd {
      float: right;

      img {
        width: 12px;
        height: 12px;
        position: relative;
        top: 1px;
      }
    }

    .tableInfo {
      padding-top: 10px;
      width: 100%;
    }
  }

  .el-select {
    width: 100%;
  }
</style>