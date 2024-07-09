<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="700px"
    top="25vh"
    title="导入历史记录"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="importHistoryList">
      <el-table :data="historyListData" empty-text="暂无导入历史记录">
        <el-table-column min-width="25%" prop="createTime" label="导入时间" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column min-width="30%" prop="fileName" label="文件名" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column min-width="18%" prop="type" label="类型">
          <template slot-scope="scope">
            <span>{{ scope.row.type == 1 ? '批量上传商标' : '批量上传图片'}}</span>
          </template>
        </el-table-column>
        <el-table-column min-width="18%" prop="status" label="导入结果">
          <template slot-scope="scope">
            <span v-if="scope.row.status==0">上传中</span>
            <span v-if="scope.row.status==1">成功</span>
            <span v-if="scope.row.status==2">部分成功</span>
            <span v-if="scope.row.status==3">失败</span>
          </template>
        </el-table-column>
        <el-table-column min-width="18%" prop="offerPrice" label="异常数据清单">
          <template slot-scope="scope">
            <span v-if="scope.row.errorPath" class="textBtn" @click="handleDownload(scope.row.errorPath)">下载</span>
            <span v-else>--</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="tipBox">
      <div class="tip">说明：仅展示近七日内最新上传的5个文件</div>
      <div class="close" @click="handleCloseDialog()">关闭</div>
    </div>
  </el-dialog>
</template>

<script>
  import {
    queryImportHistoryList
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  export default {
    name: '',
    props: {
      diaVisible: {
        type: Boolean,
        default: false
      },
      fileType: {
        type: String,
        default: ''
      },
    },
    components: {},
    data() {
      return {
        showRemark: false,
        loading: false,
        historyListData: [],
      };
    },
    computed: {},
    watch: {
      diaVisible(val) {
        this.showRemark = val;
        if(val){
          this.getHistoryList();
        }
      }
    },
    created() {},
    mounted() {},
    methods: {
      returnDay(date, i) {
        //data是日期，i是往前推多少天
        let newDate = new Date(date.getTime() - i * 1000 * 60 * 60 * 24);
        let year = newDate.getFullYear();
        let month =
          parseInt(newDate.getMonth()) + 1 > 9
            ? parseInt(newDate.getMonth()) + 1
            : "0" + (parseInt(newDate.getMonth()) + 1);
        let day =
          newDate.getDate() > 9 ? newDate.getDate() : "0" + newDate.getDate();
        let fullDate = `${year}-${month}-${day}`;
        // console.log(fullDate);
        return fullDate;
      },
      getHistoryList(){
        console.log(this.fileType);
        let params = {
          pageNo: 1,
          pageSize: 5,
          type: this.fileType == 'brand' ? '1' : '2',
          createTimeStart: this.returnDay(new Date(), 6)
        };
        this.loading = true;
        queryImportHistoryList(params).then(res => {
          this.loading = false;
          if(res.code == '00000'){
            this.historyListData = res.data.records || [];
          }
        })
      },
      // 关闭弹窗
      handleCloseDialog() {
        this.$emit('closeImpHisDialog');
        this.showRemark = false;
      },
      handleDownload(errorPath){
        var that = this;
        let url = `https://tm-files.oss-cn-beijing.aliyuncs.com/${errorPath}`;
        // let url = `https://tm-other.oss-cn-beijing.aliyuncs.com/${errorPath}`;
        // let url = errorPath;
        // 创建一个隐藏的<a>标签
        var link = document.createElement('a');
        link.style.display = 'none';
        document.body.appendChild(link);

        // 设置链接的下载地址
        link.href = url;

        // 指定下载文件的名称
        // link.download = 'filename';

        // 模拟用户点击链接来触发下载
        link.click();

        // 移除<a>标签
        document.body.removeChild(link);
        that.$nextTick(()=>{
          this.$message.success('导出成功，请查看浏览器下载内容');
        })
      },
    },
  }
</script>

<style lang='scss' scoped>
  .dialogWrapper {
    color: #222;
    font-family: MicrosoftYaHei !important;
    ::v-deep .el-dialog__title {
      font-weight: bold;
      font-size: $font-size-medium-x;
    }
    ::v-deep .el-dialog__header {
      box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
      border-radius: 2px 2px 0px 0px;
      font-size: 16px;
      font-weight: bold;
      color: #222222;
      line-height: 20px;
      padding: 12px 20px 12px;
    }
    ::v-deep .el-dialog__body {
      padding-top: 15px;
    }

    .importHistoryList{
      .textBtn{
        color: #ff7200;
        cursor: pointer;
        text-decoration: underline;
      }
    }
    .tipBox{
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 20px;
      .tip{
        font-size: 12px;
        color: #999999;
        line-height: 16px;
      }
      .close{
        font-size: 12px;
        width: 120px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        display: inline-block;
        border-radius: 2px;
        border: 1px solid #CCCCCC;
        cursor: pointer;
        &:hover{
          border-color: #ffdcc0;
          color: #ff7200;
          background-color: #fff1e6;
        }
      }
    }
  }
</style>