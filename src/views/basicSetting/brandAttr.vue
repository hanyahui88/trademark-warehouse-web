<template>
  <div class="brandAttr">
    <el-button class="tableAdd" type="primary">
      <img src="@/assets/images/common/addA.png" alt="" />
      添加
    </el-button>
    <el-table class="tableInfo" :data="tableData">
      <el-table-column prop="date" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="address" label="创建时间"></el-table-column>
      <el-table-column prop="address">
        <template slot="header">
          展示状态
          <el-tooltip class="item" effect="light" content="" placement="bottom">
            <i class="el-icon-warning-outline"></i>
            <div slot="content">
              <div class="brandProcess" style="color: #666666;line-height: 18px;">
                <p>展示状态决定分类是否在下拉列表中展示，已</p>
                <p>隐藏的分类不在下拉列表中展示，但隐藏分类并</p>
                <p>不影响历史数据中该分类数据的展示。</p>
              </div>
            </div>
          </el-tooltip>
        </template>
        <template>
          <div class="showStatus show" @click="hide(scope)">
            <img src="@/assets/images/common/open.png" alt="" />
            展示中
          </div>
          <div class="showStatus hide" @click="show(scope)">
            <img src="@/assets/images/common/close.png" alt="" />
            已隐藏
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="address" label="操作" width="80">
        <template slot-scope="scope">
          <el-button style="padding-right: 60px;" type="text" size="small" @click="edit(scope)">编辑</el-button>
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
    <el-dialog :visible.sync="showOrHideFlag" width="380px" :before-close="closeDialog" center :show-close="false"
      class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">{{ showOrHideForm.title }}</div>
          <div class="text">{{ showOrHideForm.info }}</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="showOrHideFlag = false">取 消</div>
        <div class="btn" @click="showOrHideFlag = false">确 认</div>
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
  @import '@/assets/scss/elementSelf.scss';

  .brandAttr {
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

      .showStatus {
        cursor: pointer;

        img {
          width: 30px;
          height: 16px;
          position: relative;
          top: 4px;
          margin-right: 6px;
        }
      }

      .show {
        color: #22CC88;
        font-size: 12px;
        line-height: 16px;
      }

      .hide {
        color: #666666;
        font-size: 12px;
        line-height: 16px;
      }
    }
  }

  .el-select {
    width: 100%;
  }
</style>