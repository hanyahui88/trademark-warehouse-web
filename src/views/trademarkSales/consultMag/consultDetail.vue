<template>
  <div id="consultDetail" v-loading="homeLoading">
    <div class="section">
      <div class="section-title">咨询信息</div>
      <el-descriptions :column="2" class="descriptions">
        <el-descriptions-item label="咨询公司">
          {{detailData.consultCompany }}
        </el-descriptions-item>
        <el-descriptions-item label="咨询内容">
          {{detailData.consultContent }}
        </el-descriptions-item>
        <el-descriptions-item label="咨询人">
          {{detailData.consultName }}
        </el-descriptions-item>
        <el-descriptions-item label="购买意愿">
          {{ consultIdeaMap[detailData.buyIdea] }}
        </el-descriptions-item>
        <el-descriptions-item label="咨询时间">
          {{detailData.consultTime }}
        </el-descriptions-item>
        <el-descriptions-item label="来源">
          {{ consultSourceMap[detailData.source] }}
        </el-descriptions-item>
        <el-descriptions-item label="业务员">
          {{detailData.userName }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="section">
      <div class="section-title">咨询商标</div>
      <el-table class="section-table" :data="detailData.consultBrandList" empty-text="暂无商标信息">
        <el-table-column prop="tmName" label="商标名称"></el-table-column>
        <el-table-column prop="intClsName" label="商标类别"></el-table-column>
        <el-table-column prop="regNo" label="注册号">
          <template slot-scope="scope">
            <span v-if="scope.row.isBrandDetailAuth == 1" class="textBtn" @click="goBrandInfo(scope.row)">{{ scope.row.regNo }}</span>
            <span v-else>{{ scope.row.regNo }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="sellPrice" label="定价(元)">
          <template slot-scope="scope">
            {{ scope.row.sellPrice? scope.row.sellPrice/100 +' 元':'--'}}
          </template>
        </el-table-column>
        <el-table-column prop="offerPrice" label="报价(元)">
          <template slot-scope="scope">
            {{ scope.row.offerPrice ? scope.row.offerPrice/100 + ' 元' : '--' }}
          </template>
        </el-table-column>
        <el-table-column prop="discount" label="折扣">
          <template slot-scope="scope">
            <div>{{ scope.row.discount? scope.row.discount+' 折':'--' }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="consultStage" label="咨询阶段">
          <template slot-scope="scope">
            <div>{{ consultationStageMap[scope.row.consultStage] }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="consultStage" label="剩余时间">
          <template slot-scope="scope">
            <div style="display: inline-block;">{{ scope.row.remainder?scope.row.remainder+'h':'--' }}</div>
            <el-popover v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_consult_update_reserve')&&scope.row.remainder" v-model="scope.row.consultDayKey" placement="bottom" width="210" trigger="click" @hide="consultDay = 0">
              <div class="tableInp">
                <el-input-number v-model="consultDay" :max="10" type="number" placeholder="请输入">
                </el-input-number>
                <span class="unit">天</span>
                <div class="butBox">
                  <el-button @click="document.body.click()">取消</el-button>
                  <el-button type="primary" v-preventReClick="2000" @click="updateReserveTime(scope.row)">确认</el-button>
                </div>
              </div>
              <img slot="reference" class="edit" src="@/assets/images/tradeMarkSales/edit.png" alt=""/>
            </el-popover>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="section">
      <div class="section-title" style="margin-bottom: 16px;">跟进反馈</div>
      <el-timeline>
        <el-timeline-item v-for="item in detailData.followFeedbackList" :key="item.time">
          <div class="time">{{ item.feedbackTime }}</div>
          <div class="name">{{ item.userName }}</div>
          <div class="info" style="width: auto;margin-right: 10px;" v-if="item.type == 1">修改</div>
          <div class="name" v-if="item.type == 1">{{ item.tmName }}
            {{ item.intClsName? '【'+item.intClsName+'】': item.intClsName }}</div>
          <div class="info" v-if="item.type == 1">咨询阶段为{{ item.consultStageName }}</div>
          <div class="info" v-if="item.type == 2">添加跟进内容：{{ item.followContent }}</div>
        </el-timeline-item>
      </el-timeline>
    </div>

    <div class="section bottom">
      <el-button @click="windowClose">返回</el-button>
      <el-button class="cancelReseBut" v-preventReClick="2000" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_consult_delete')"
        @click="cancelReseInfoA()">删除</el-button>
      <el-button class="cancelReseBut" v-preventReClick="2000" v-if="cancelReseInfoFlag" @click="cancelReseInfo()">取消预留</el-button>
    </div>

    <!-- 取消预留 -->
    <el-dialog :visible.sync="removeTagFlag" width="380px" center :show-close="false" class="confirmDialog  ">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">操作提醒</div>
          <div class="text">此操作将取消预留当前所选的咨询记录，确认取消预留？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlag = false">取 消</div>
        <div class="btn" @click="cancelReseById()">确 认</div>
      </div>
    </el-dialog>
    <!-- 删除记录 -->
    <el-dialog :visible.sync="removeTagFlagA" width="380px" center :show-close="false" class="confirmDialog  ">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">删除咨询</div>
          <div class="text">此操作将删除当前所选的咨询记录，确认删除？</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="removeTagFlagA = false">取 消</div>
        <div class="btn" @click="deleteConsult()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import base from '@/utils/js/base';
  import {
    getConsultById,
    cancelReservation,
    deleteConsult,
    updateReserveTime
  } from '@/apis/trademarkSales/consultMag';
  import {
    sysDict,
  } from '@/apis/common/common';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        detailData: {},
        removeTagFlag: false,
        removeTagFlagA: false,
        homeLoading: true,
        consultSource: [],
        consultIdea: [],
        consultationStage: [],
        consultSourceMap: {},
        consultIdeaMap: {},
        consultationStageMap: {},
        consultDay:0,
        document:document,
      };
    },
    created() {
      this.querySearchCondition()
      this.getConsultById()
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
      }),
      cancelReseInfoFlag() {
        if (this.rolePermissionList.some(obj => obj.code == 'brand_sell_consult_cancel')) {
          if (this.detailData.consultBrandList) {
            for (let index = 0; index < this.detailData.consultBrandList.length; index++) {
              const element = this.detailData.consultBrandList[index];
              if (element.consultStage == 2) {
                return true
              }
            }
          }
          return false
        } else {
          return false
        }
      },
    },
    methods: {
      querySearchCondition() {
        this.brandStructOpts = [];
        let promiseArr = [
          sysDict({
            dictType: "CONSULT_SOURCE"
          }), // 来源
          sysDict({
            dictType: "CONSULT_IDEA"
          }), // 购买意愿
          sysDict({
            dictType: "CONSULT_STAGE"
          }), // 咨询阶段
        ];
        Promise.all(promiseArr).then((res) => {
          this.consultSource = res[0].data;
          this.consultIdea = res[1].data;
          this.consultationStage = res[2].data;
          this.consultSource.forEach(element => {
            this.consultSourceMap[element.dictValue] = element.dictLabel;
          });
          this.consultIdea.forEach(element => {
            this.consultIdeaMap[element.dictValue] = element.dictLabel;
          });
          this.consultationStage.forEach(element => {
            this.consultationStageMap[element.dictValue] = element.dictLabel;
          });
        }, (err) => {
          console.log('筛选条件查询失败');
        });
      },
      async getConsultById() {
        this.homeLoading = true
        await getConsultById({
          idStr: this.$route.query.idStr,
          batchNo: this.$route.query.batchNo
        }).then(res => {
          this.homeLoading = false
          if (res.success) {
            this.detailData = res.data
            this.detailData.consultBrandList.forEach(element => {
              element['consultDayKey'] = false
            });
          }
        })
      },
      windowClose() {
        this.$router.push({
          name: "consultMag",
          query: {
            activeTab: this.$route.query.activeTab
          }
        });
      },
      cancelReseInfo() {
        this.removeTagFlag = true
      },
      cancelReseInfoA() {
        this.removeTagFlagA = true
      },
      async cancelReseById() {
        this.cancelReservation()
      },
      async cancelReservation() {
        await cancelReservation({
          idStr: this.$route.query.idStr,
          batchNo: this.$route.query.batchNo
        }).then(res => {
          if (res.success) {
            this.removeTagFlag = false
            this.$message.success('取消预留成功')
            this.$router.go(0)
          }
        })
      },
      async deleteConsult() {
        let params = {
          batchNo: this.$route.query.batchNo
        }
        await deleteConsult(params).then(res => {
          if (res.success) {
            this.removeTagFlagA = false
            this.$message.success('删除成功');
            this.windowClose()
          }
        }).catch(err => {
          this.windowClose()
        })
      },
      goBrandInfo(curBrand) {
        let brandInfoPage = `${location.protocol}//${location.host}/trademarkDetails?brandId=${curBrand && curBrand.warehouseId}&satoken=${localStorage.getItem('storageWhSaToken')}&qdsToken=${base.localStorageGet('whTokenValue')}&agencyId=${localStorage.getItem('storageWhAgencyId')}&agencyName=${localStorage.getItem('storageWhAgencyName')}`;
        window.open(brandInfoPage, '_blank', 'width=1200, height=800,status=yes,toolbar=no,menubar=no,location=no,addressbar=no,resizable=yes');
      },
      async updateReserveTime(row){
        if(this.consultDay==undefined){
          this.$message.warning('天数不能为空')
          return
        }
        if((!Number.isInteger(this.consultDay))||Number(this.consultDay) < 0){
          this.$message.warning('请输入正整数...')
          return
        }
        let params = {
          batchNo: this.$route.query.batchNo,
          regNo:row.regNo,
          intCls:row.intCls,
          addDay:this.consultDay
        }
        await updateReserveTime(params).then(res => {
          if (res.success) {
            this.detailData.consultBrandList.forEach(element => {
              element['consultDayKey'] = false
            });
            this.$message.success('修改成功');
            // this.consultDay = 0
            this.getConsultById()
          }
        }).catch(err => {
        })
      }
    },
  };
</script>

<style lang="scss" scoped>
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

  .el-table th.el-table__cell.is-leaf {
    padding: 10px 0;
    font-size: 13px;
  }

  ::v-deep .el-table {
    border: 1px solid #e4e4e4;
    border-bottom: none;
  }

  ::v-deep .el-table th.el-table__cell.is-leaf,
  ::v-deep .el-table td.el-table__cell {
    border-color: #e4e4e4;
  }

  .el-table--group::after,
  .el-table--border::after,
  .el-table::before {
    background-color: #e4e4e4;
  }

  ::v-deep .el-table td.el-table__cell {
    padding: 13px 0;
    font-size: 12px;

    .cell {
      color: #333;
      font-size: 12px;
    }
  }

  ::v-deep .el-table th.el-table__cell {
    background-color: #F5F5F5;

    .cell {
      font-weight: normal;
      color: #222222;
    }
  }

  .textBtn{
    cursor: pointer;
    color: #ff7200;
    text-decoration: underline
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
  .section-table{
    ::v-deep.el-table{
      overflow: visible !important;
    }
    ::v-deep .el-table__body-wrapper {
      overflow: visible !important;
    }
  }
  .edit {
    display: inline-block;
    width: 14px;
    height: 14px;
    margin-left: 10px;
    cursor: pointer;
    position: relative;
    top: 2px;
  }
  .tableInp {
    position: relative;
    box-sizing: border-box;
    padding: 16px 20px;
    ::v-deep .el-input-number{
      width: 170px;
    }
    ::v-deep .el-input__inner {
      padding-left: 10px;
      padding-right: 30px;
      width: 170px;
      height: 34px;
      border-radius: 1px;
      border: 1px solid #D6D6D6;
      text-align: left;
      box-sizing: border-box;
    }

    .unit {
      position: absolute;
      right: 32px;
      top: 26px;
      line-height: 18px;
      color: #333;
    }
    .butBox{
      margin-top: 30px;
      ::v-deep .el-button{
        height: 28px;
      }
    }
  }
  ::v-deep .el-input-number__decrease,
  ::v-deep .el-input-number__increase{
    display: none
  }
  .descriptions {
    background: #FAFAFA;
    padding: 16px 20px;
    box-sizing: border-box;
    padding-right: 200px;

    ::v-deep .el-descriptions__body {
      background-color: #FAFAFA;
      font-size: 12px;
    }

    ::v-deep .el-descriptions-item__label {
      font-weight: 400;
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      text-align: left;
      font-style: normal;
      width: 54px;
    }

    ::v-deep .el-descriptions-item__content {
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
    width: calc(100% - 550px);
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

    .el-button--default:hover {
      border-color: #ffdcc0;
    }

    .cancelReseBut {
      width: 120px;
      height: 32px;
      background: #FF6655;
      color: #fff;
    }

    .cancelReseBut:hover {
      opacity: 0.8;
    }
  }

  .confirmDialog {
    .el-dialog__header {
      padding: 0;
      height: 16px;
      box-shadow: none;
    }

    .btn:nth-of-type(2) {
      background: #FF6655;
    }

    .btn:nth-of-type(2):hover {
      opacity: 0.8;
    }
  }
</style>