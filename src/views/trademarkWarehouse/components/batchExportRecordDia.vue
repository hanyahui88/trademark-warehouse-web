<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    width="950px"
    top="15vh"
    title="导出记录"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="batchExportRecord">
      <el-table :data="exportListData" empty-text="暂无导出历史记录" max-height="450">
        <el-table-column min-width="20%" prop="createTime" label="时间" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column min-width="28%" prop="attachmentName" label="文件名" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column min-width="12%" prop="source" label="来源" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <span v-if="scope.row.source==1">商标仓库</span>
          </template></el-table-column>
        <el-table-column min-width="10%" prop="state" label="状态">
          <template slot-scope="scope">
            <span v-if="scope.row.state==1" style="color: #999;">生成中</span>
            <span v-if="scope.row.state==2">已生成</span>
            <span v-if="scope.row.status==3">失败</span>
          </template>
        </el-table-column>
        <el-table-column min-width="12%" prop="userName" label="人员" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column min-width="12%" prop="offerPrice" label="操作">
          <template slot-scope="scope">
            <span v-if="scope.row.attachmentUrl" class="textBtn" @click="handleDownload(scope.row.attachmentUrl)">下载</span>
            <span class="textBtn" @click="showDelDia(scope.row.id)">删除</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="tipBox">
      <div class="tip">说明：仅展示近6个月的导出记录，请尽快下载。</div>
      <div class="pageInfo">
        <g-pagination :query-params="exportPagination" user-layout="total,prev,next,jumper" @handlePaginationChange="handlePaginationChange"></g-pagination>
      </div>
    </div>

    <el-dialog :visible.sync="removeFlag" top="20vh" width="380px" center :show-close="false" :append-to-body="true" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除确认</div>
          <div class="text">删除当前导出记录将不再显示，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeFlag = false, delId = ''">取 消</div>
        <div class="btn" @click="deleteRecordById()">确 认</div>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script>
  import {
    queryExportHistoryList, deleteWarehouseExportReport
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  import GPagination from '@/components/g-pagination';
  export default {
    name: '',
    props: {
      showVisible: {
        type: Boolean,
        default: false
      },
    },
    components: {
      GPagination
    },
    data() {
      return {
        showRemark: false,
        loading: false,
        exportListData: [],
        exportPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        removeFlag: false,
        delId: '',
      };
    },
    computed: {},
    watch: {
      showVisible(val) {
        this.showRemark = val;
        if(val){
          this.getExportList();
        }
      }
    },
    created() {},
    mounted() {},
    methods: {
      getExportList(){
        let params = {
          pageNo: this.exportPagination.pageNo,
          pageSize: this.exportPagination.pageSize,
        };
        this.loading = true;
        queryExportHistoryList(params).then(res => {
          this.loading = false;
          if(res.code == '00000'){
            this.exportListData = res.data.records || [];
            this.exportPagination.total = res.data.total;
          }
        })
      },
      handlePaginationChange(params) {
        this.exportPagination = params;
        this.getExportList();
      },
      // 关闭弹窗
      handleCloseDialog() {
        this.exportPagination.pageNo = 1;
        this.exportPagination.pageSize = 100;
        this.$emit('closeDialog');
        this.showRemark = false;
      },
      handleDownload(attachmentUrl){
        var that = this;
        let url = attachmentUrl.indexOf('http') > -1 ? attachmentUrl : `https://tm-files.oss-cn-beijing.aliyuncs.com/${attachmentUrl}`;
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
          this.$message.success('下载成功，请查看浏览器下载内容');
        })
      },
      showDelDia(id){
        this.delId = id;
        this.removeFlag = true;
      },
      async deleteRecordById() {
        this.loading = true;
        await deleteWarehouseExportReport({
          id: this.delId
        }).then(res => {
          this.loading = false;
          
          if (res.code === '00000') {
            this.$message.success("删除成功");
            this.removeFlag = false;
            this.getExportList()
          }
        })
      },
    },
  }
</script>

<style lang='scss' scoped>
@import '@/assets/scss/elementSelf.scss';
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

    .batchExportRecord{
      .textBtn{
        margin-right: 10px;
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
  .confirmDialog{
    ::v-deep .el-dialog__header{
      padding: 0 !important;
      height: 0 !important;
    }
    
  }
</style>