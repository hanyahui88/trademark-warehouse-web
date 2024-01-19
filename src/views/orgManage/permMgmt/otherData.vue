<template>
  <div id="otherData">
    <div class="header">
      <div class="left-part">
        <span class="left-part-title">选择可查看的部门</span>
        <el-tree :data="treeData" node-key="id" show-checkbox @check-change="handleCheckChange"
          :expand-on-click-node="false"></el-tree>
      </div>
      <div class="right-part">
        <div>
          <span class="right-part-title">选择可查看的部门</span>
          <span class="SNOP">已选 <span>2</span> 人</span>
        </div>
        <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55"></el-table-column>
          <el-table-column prop="date" label="员工姓名"></el-table-column>
          <el-table-column prop="name" label="所属部门"></el-table-column>
          <el-table-column prop="name" label="所属岗位"></el-table-column>
          <el-table-column prop="name" label="登录账号"></el-table-column>
        </el-table>
      </div>
    </div>
    <div class="footer" style="height: 56px; position: fixed; bottom: 0; left: 0; right: 0;">
      <el-button @click="closeWindow">取消</el-button>
      <el-button type="primary" @click="closeWindow">保存设置</el-button>
    </div>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {
        treeData: [{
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
        }],
        selectedRows: [],
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      handleSelectionChange(val) {
        this.selectedRows = val;
      },
      handleCheckChange(data, checked, indeterminate) {
        console.log(data, checked, indeterminate);
      },
      closeWindow () {
        window.close();
      }
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #otherData {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .header {
    flex: 1;
    display: flex;
    justify-content: space-between;
  }

  .left-part {
    margin-right: 10px;
    width: 260px;
    background: #FFFFFF;
    box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
    border-radius: 4px;
    box-sizing: border-box;
    padding: 20px;

  }

  .right-part {
    flex-grow: 1;
    background: #FFFFFF;
    box-shadow: 0px 2px 11px 0px rgba(12, 27, 50, 0.1);
    border-radius: 4px;
    box-sizing: border-box;
    padding: 20px;

    .SNOP {
      font-size: 12px;
      font-family: SourceHanSansSC, SourceHanSansSC;
      font-weight: 400;
      color: #373737;
      margin-left: 16px;

      span {
        color: #ff7200;
      }
    }
  }

  .left-part-title,
  .right-part-title {
    display: inline-block;
    font-size: 14px;
    font-family: MicrosoftYaHei, MicrosoftYaHei;
    font-weight: bold;
    color: #373737;
    line-height: 19px;
    margin-bottom: 20px;
  }

  .footer {
    position: fixed;
    background: #FFFFFF;
    box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);
    padding: 12px 30px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;

    .el-button {
      margin-left: 24px;
    }
  }
</style>