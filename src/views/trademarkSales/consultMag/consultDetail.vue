<template>
  <div id="consultDetail">
    <!-- 第一部分 -->
    <div class="section">
      <div class="section-title">咨询信息</div>
      <el-descriptions :column="2" class="descriptions">
        <el-descriptions-item label="咨询公司">
          北京梦知网科技有限公司（知产同行）
        </el-descriptions-item>
        <el-descriptions-item label="咨询内容">
          内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容
        </el-descriptions-item>
        <el-descriptions-item label="咨询人">
          张小雨
        </el-descriptions-item>
        <el-descriptions-item label="购买意愿">
          一般
        </el-descriptions-item>
        <el-descriptions-item label="咨询时间">
          2023-09-01 12:33:45
        </el-descriptions-item>
        <el-descriptions-item label="来源">
          微信-15048339099
        </el-descriptions-item>
        <el-descriptions-item label="业务员">
          王小二
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- 第二部分 -->
    <div class="section">
      <div class="section-title">咨询商标</div>
      <el-table :data="tableData" border empty-text="暂无商标信息">
        <el-table-column prop="name" label="商标名称"></el-table-column>
        <el-table-column prop="category" label="商标类别"></el-table-column>
        <el-table-column prop="registrationNumber" label="注册号"></el-table-column>
        <el-table-column prop="pricing" label="定价(元)"></el-table-column>
        <el-table-column prop="quotation" label="报价(元)"></el-table-column>
        <el-table-column prop="discount" label="折扣"></el-table-column>
        <el-table-column prop="consultationStage" label="咨询阶段"></el-table-column>
      </el-table>
    </div>

    <!-- 第三部分 -->
    <div class="section">
      <div class="section-title">跟进反馈</div>
      <el-timeline>
        <el-timeline-item v-for="item in timelineItems" :key="item.time">
          <div class="time">{{ item.time }}</div>
          <div class="name">{{ item.name }}</div>
          <div class="info">{{ item.info }}</div>
        </el-timeline-item>
      </el-timeline>
    </div>

    <div class="section bottom">
      <el-button @click="windowClose">返 回</el-button>
      <el-button class="deleteBut" @click="deleteInfo()" :disabled="isDisabled">取消预留</el-button>
    </div>

    <!-- 删除员工 -->
    <el-dialog :visible.sync="removeTagFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">此操作将取消预留当前所选的咨询记录，确认取消？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlag = false">取 消</div>
        <div class="btn" @click="deleteById()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getConsultById
} from '@/apis/trademarkSales/consultMag';
  export default {
    data() {
      return {
        tableData: [], // 表格数据
        timelineItems: [ // 时间线数据
          {
            time: '2024-01-01',
            name: '张三',
            info: '咨询内容1'
          },
          {
            time: '2024-02-15',
            name: '李四',
            info: '咨询内容2'
          },
          {
            time: '2024-02-16',
            name: '李四',
            info: '咨询内容2'
          },
          {
            time: '2024-02-17',
            name: '李四',
            info: '咨询内容2'
          },
        ],
        isDisabled: false,
        removeTagFlag: false,
      };
    },
    created() {
      this.tableData = [{
        name: '商标名称1',
        category: '1类',
        registrationNumber: '123456789',
        pricing: '1000',
        quotation: '800',
        discount: '80%',
        consultationStage: '已报价'
      }, {
        name: '商标名称1',
        category: '1类',
        registrationNumber: '123456789',
        pricing: '1000',
        quotation: '800',
        discount: '80%',
        consultationStage: '已报价'
      }, {
        name: '商标名称1',
        category: '1类',
        registrationNumber: '123456789',
        pricing: '1000',
        quotation: '800',
        discount: '80%',
        consultationStage: '已报价'
      }, {
        name: '商标名称1',
        category: '1类',
        registrationNumber: '123456789',
        pricing: '1000',
        quotation: '800',
        discount: '80%',
        consultationStage: '已报价'
      }, {
        name: '商标名称1',
        category: '1类',
        registrationNumber: '123456789',
        pricing: '1000',
        quotation: '800',
        discount: '80%',
        consultationStage: '已报价'
      }, ];
    },
    methods: {
      windowClose() {},
      deleteInfo() {
        this.removeTagFlag = true
      },
      async deleteById() {
        this.removeTagFlag = false
      }
    },
  };
</script>

<style lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  #consultDetail {
    background: #f5f5f5;
    padding: 10px;
  }

  .section:nth-of-type(1) {
    margin-top: 0;
  }

  .section {
    background-color: #fff;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
    padding: 16px 30px;
    margin-top: 10px;

    .el-descriptions-item__label {
      width: 70px;
    }
  }

  .section:nth-of-type(3) {
    margin-bottom: 72px;
  }

  .section-title {
    font-weight: bold;
    font-size: 14px;
    color: #222222;
    line-height: 20px;
    text-align: left;
    font-style: normal;
    margin-bottom: 12px;
  }

  .descriptions {
    background: #FAFAFA;
    padding: 16px 20px;
    box-sizing: border-box;
    padding-right: 200px;

    .el-descriptions__body {
      background-color: #FAFAFA;
    }

    .el-descriptions-item__label {
      font-weight: 400;
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      text-align: left;
      font-style: normal;
    }

    .el-descriptions-item__content {
      font-weight: 400;
      font-size: 12px;
      color: #222222;
      line-height: 14px;
      text-align: left;
      font-style: normal;
    }
  }

  .time,
  .name,
  .info {
    font-weight: 400;
    font-size: 12px;
    line-height: 18px;
    font-style: normal;
    float: left;
  }

  .time {
    color: #222222;
    text-align: center;
    margin-right: 24px;
  }

  .name {
    color: #222222;
    text-align: center;
    margin-right: 10px;
  }

  .info {
    color: #666666;
    text-align: left;
    width: calc(100% - 200PX);
  }

  .el-timeline-item__tail {
    top: 10px;
  }

  .el-timeline-item {
    height: 18px;
    line-height: 18px;
    padding-bottom: 16px;
  }

  .bottom {
    position: fixed;
    bottom: 0;
    right: 0;
    text-align: right;
    width: 100%;
    box-shadow: 0px -2px 6px 0px rgba(12, 27, 50, 0.1);

    .el-button--default {
      width: 120px;
      height: 32px;
      border-radius: 2px;
      border: 1px solid #CCCCCC;
      padding: 8px 20px;
    }

    .deleteBut {
      width: 120px;
      height: 32px;
      background: #FF6655;
      color: #fff;
    }

    .deleteBut:hover {
      opacity: 0.8;
    }
  }

  .confirmDialog {
    .el-dialog__header {
      padding: 0;
      height: 16px;
      box-shadow:none;
    }
    .btn:nth-of-type(2){
      background: #FF6655;
    }
    .btn:nth-of-type(2):hover{
      opacity: 0.8;
    }
  }
</style>