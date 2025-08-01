<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    :title="diaTitle"
    width="1000px"
    top="8vh"
    :show-close="true"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="shadow"></div>
      <div class="container">
        <div class="main-content">
          <div class="proInfo mainWra">
            <div class="section-title">提案信息</div>
            <div class="section-content">
              <div class="section-item">
                <div class="label required">商标形式：</div>
                <div class="cont">
                  <el-select size="small" v-model="struct" placeholder="请选择" @change="handleStructChange">
                    <el-option
                      v-for="item in brandStructOpts"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue">
                    </el-option>
                  </el-select>
                </div>
              </div>
              <div class="section-item">
                <div class="label required">商标名称：</div>
                <div class="cont">
                  <el-input size="small" style="width: 222px;" v-model="brandName" :placeholder="struct == '3'?'中文部分，10字以内':'请输入，20字以内'" :maxlength="struct == '3'?10:20"></el-input>
                  <el-input size="small" v-if="struct == '3'" style="width: 200px;margin-left: 15px;" v-model="brandNameEn" placeholder="拼音部分，20字以内" maxlength="20"></el-input>
                </div>
              </div>
              <div class="section-item">
                <div class="label required">商标类别：</div>
                <div class="cont">
                  <el-select size="small" v-model="intClsList" placeholder="请选择" filterable multiple collapse-tags @change="handleInitClsChange">
                    <el-option
                      v-for="item in cgList"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue">
                    </el-option>
                  </el-select>
                </div>
              </div>
              <div class="section-item" style="align-items: flex-start;">
                <div class="label required" style="padding-top: 5px;">标签：</div>
                <div class="cont">
                  <span v-if="intClsList.length == 0" class="tip">请先选择标签...</span>
                  <div v-else class="labelWra">
                    <div v-for="(item, index) in baseLabelArr" :key="index" class="labelItem">
                      <span class="tag">{{ (item.type+'').padStart(2,'0') }}类</span>
                      <!-- <input type="text" v-model="item.value" /> -->
                      <!-- <el-select v-model="item.value" size="mini" placeholder="请选择">
                        <el-options v-for="la in item.children" :key="la.idStr" :value="la.idStr" :label="la.name"></el-options>
                      </el-select> -->
                      <el-select
                        v-model="item.value"
                        size="mini" placeholder="请选择"
                        filterable
                        remote
                        :remote-method="(query) => handleRemoteSearch(query, item.type, item)"
                        @focus="(query) => handleRemoteSearch('', item.type, item)"
                      >
                        <el-option v-for="la in item.children" :key="la.idStr" :value="la.idStr" :label="la.name"></el-option>
                      </el-select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="section-item">
                <div class="label ">策划方向：</div>
                <div class="cont">
                  <!-- <el-input size="small" v-model="belongPort" placeholder="请输入"></el-input> -->
                  <el-popover
                    placement="bottom-start"
                    width="200"
                    trigger="click">
                    <div class="dirBtn" slot="reference">
                      <span class="w400" :title="planningDirectionName">{{ planningDirectionName }}</span>
                      <i class="el-icon-caret-bottom caret"></i>
                    </div>
                    <div class="dirPopoverWrapper">
                      <div class="popLeft popWra">
                        <el-input size="small" placeholder="输入关键字检索" v-model="planningDirectionNameIpt" suffix-icon="el-input__icon el-icon-search" @input="handleSearchPlanningDirection"></el-input>

                        <div class="dirListWra">
                          <div v-for="(item, index) in planningDirectionList" :key="index" class="dirItem" :class="{'activeDir': item.idStr == planningDirection}" @click="handleSelectPlanningDirection(item)"  @mouseover="handleMouseover(item)" @mouseout="handleMouseout()">
                            <span class="dirLabel" :title="item.keywords">{{ item.keywords }}</span>
                            <div class="dirIcon">
                              <span class="rightIcon" ></span>
                            </div>

                          </div>
                        </div>
                      </div>
                      <div class="popRight popWra">
                        <div class="noData" v-if="!viewDirInfo.idStr || viewDirInfo.idStr=='XZ'">暂无数据</div>
                        <div v-else>
                          <div class="viewDirItem">
                            <div class="label">产品服务：</div>
                            <div class="cont">{{ viewDirInfo.name }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">商标类别：</div>
                            <div class="cont">{{ viewDirInfo.intClsList?.join(',') }}类</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">方向要求：</div>
                            <div class="cont">{{ viewDirInfo.demand }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">风格要求：</div>
                            <div class="cont">{{ viewDirInfo.style }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">关键字词：</div>
                            <div class="cont">{{ viewDirInfo.keywords }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">参考案例：</div>
                            <div class="cont">{{ viewDirInfo.referenceCases }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">所属端口：</div>
                            <div class="cont">{{ viewDirInfo.belongPort }}</div>
                          </div>
                          <div class="viewDirItem">
                            <div class="label">方向来源：</div>
                            <div class="cont">{{ viewDirInfo.source }}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </el-popover>
                </div>
              </div>
              <div class="section-item">
                <div class="label ">所属端口：</div>
                <div class="cont">
                  <el-select size="small" v-model="belongPort" style="width: 100%;" filterable placeholder="请选择">
                    <el-option
                      v-for="item in belongPortList"
                      :key="item.name"
                      :label="item.name"
                      :value="item.name">
                    </el-option>
                  </el-select>
                </div>
              </div>
              <div class="section-item" style="align-items: flex-start;">
                <div class="label " style="padding-top: 5px;">品牌释义：</div>
                <div class="cont">
                  <el-input size="small" type="textarea" v-model="brandMeaning" placeholder="请输入" :rows="3" resize="none"></el-input>
                </div>
              </div>
              <div class="section-item" style="align-items: flex-start;">
                <div class="label " style="padding-top: 5px;">说明：</div>
                <div class="cont">
                  <el-input size="small" type="textarea" v-model="description" placeholder="请输入" :rows="3" resize="none"></el-input>
                </div>
              </div>
              <div class="section-item errorMsg" v-if="errorMsg">
                <div class="label"></div>
                <div class="cont">{{ errorMsg }}</div>
              </div>

            </div>
          </div>
          <div class="logInfo mainWra">
            <div class="section-title">操作记录</div>
            <div class="section-content">
              <el-timeline style="padding-top: 10px;" class="logWra" v-if="logList && logList.length > 0">
                <el-timeline-item class="custom-node" size="small" placement="top"
                  v-for="(activity, index) in logList"
                  :key="index"
                  :timestamp="activity.createTime">
                  <div class="logCon">
                    {{ activity.roleName }} - {{activity.operatorName}} {{activity.content}}
                  </div>
                </el-timeline-item>
              </el-timeline>
              <div v-else class="noData">暂无数据</div>
            </div>
          </div>
        </div>
        <div class="section bottom">
          <el-button type="plain" @click="handleCloseDialog">取消</el-button>
          <el-button type="primary" @click="handleSubmit()" v-preventReClick="2000" :disabled="isDisabled">保存</el-button>
        </div>
      </div>
    </div>
    
    <el-dialog
      v-loading="loading"
      v-dialogDrag
      :visible.sync="showRiskDiaVisible"
      width="380px"
      top="25vh"
      title="提案风险提醒"
      :show-close="true"
      append-to-body
      :close-on-click-modal="false"
      class="dialogWrapper222"
      @close="handleCloseRiskDialog"
    >
      <div class="dialogContent">
        <div class="line1">
          <img src="@/assets/images/trademarkPlan/icon-tishi-full.png" alt="" />
           <div class="info">亲~ 提案名称 <span style="font-weight: bold;">【{{ riskInfo?.brandName }}{{ riskInfo?.brandNameEn }}】</span> 涉及敏感信息：</div>
          </div>
        <el-tooltip class="item" effect="dark" popper-class="riskInformation" :content="riskInfo?.riskLawInfo"
          placement="top-start">
          <div class="line3">{{ riskInfo?.riskInformation }}</div>
        </el-tooltip>
        <div class="line2">请留意并确认是否要继续提交...</div>
        <div class="footer">
          <el-button class="btn" size="small" type="plain" @click="handleSubmitRisk()">提交</el-button>
          <el-button class="btn" size="small" type="primary" @click="handleCloseRiskDialog()">取消</el-button>
        </div>
      </div>
    </el-dialog>
  </el-dialog>
</template>
<script>

import { sysDict } from '@/apis/common/common';
import { getBaseLabelList, getBaseWarehouseList } from '@/apis/basicSetting/basicSetting';
import { createProposal, updateProposal, getProposalById, getPlanningDirectionPage,   } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    editProposalId: {
      type: String,
      default: ''
    },
    otherInfo: {
      type: Object,
      default: () => {
        return {}
      }
    },
  },
  data() {
    return {
      tipInfo: '',
      loading: false,
      showRemark: false,
      diaTitle: '',
      isDisabled: false,

      errorMsg: '',
      riskInfo: null,
      showRiskDiaVisible: false,

      logList: [],

      cgList: [],
      brandStructOpts: [],
      belongPortList: [],

      baseLabelArr: [],
      planningDirectionName: '请选择',
      planningDirectionNameIpt: '',
      planningDirectionList: [],
      viewDirInfo: {},


      brandName: '',
      brandNameEn: '',
      struct: '',
      intClsList: [],
      labelList: [],
      planningDirection: '',
      belongPort: '',
      brandMeaning: '',
      description: '',
      proposalNo: '',
      planningStatus: '',
    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if (val) {
        this.logList = [];
        if (this.editProposalId) {
          this.diaTitle = '编辑提案';
          this.getProposalDetail();
        } else {
          this.diaTitle = '新增提案';
          this.planningDirectionName = '自主提案';
          this.planningDirection = 'XZ';
        }
        if(this.otherInfo && this.otherInfo.planningDirection){
          this.planningDirectionName = this.otherInfo.planningDirectionName
          this.planningDirection = this.otherInfo.planningDirection
          this.belongPort = this.otherInfo.belongPort
        }
        this.belongPort = this.belongPort || '无'
        this.querySearchCondition();
        this.handleSearchPlanningDirection();
        this.getAllBaseWarehouseList();
      }
    }
  },
  methods: {
    querySearchCondition() {
      this.brandStructOpts = [];
      let promiseArr = [
        sysDict({ dictType: "BRAND_CLASS" }), // 45大类
        sysDict({ dictType: "BRAND_STRUCT" }), // 商标结构
      ];
      Promise.all(promiseArr).then((res) => {
        if (res.length == 2) {
          this.cgList = res[0].data;
          this.cgList.map(item=>{ item.dictValue = Number(item.dictValue) });
          this.brandStructOpts = res[1].data;
        }
      }, (err) => {
        console.log('筛选条件查询失败');
      });
    },
    async getAllBaseWarehouseList(){
      await getBaseWarehouseList({
        pageNo: 1,
        pageSize: 500,
      }).then(res => {
        this.belongPortList = res.data.records;
        this.belongPortList.unshift({idStr: '无', name: '无'});
      })
    },

    handleInitClsChange() {
      if (this.intClsList.length > 0) {
        this.handleLabel();
      } else {
        this.baseLabelArr = [];
      }
    },
    handleLabel() {
      let oldBaseLabelArr = this.baseLabelArr.map(item => +item.type)
      let oldBaseLabelObj = {}
      oldBaseLabelArr.forEach((item, index) => {
        oldBaseLabelObj[item] = this.baseLabelArr[index];
      })
      console.log(oldBaseLabelObj, '旧的标签');
      let newBaseLabelArr = JSON.parse(JSON.stringify(this.intClsList));
      let newBaseLabelObj = {}
      newBaseLabelArr.forEach(item => {
        if (oldBaseLabelArr.includes(+item)) {
          newBaseLabelObj[+item] = oldBaseLabelObj[item];
        } else {
          newBaseLabelObj[+item] = {
            type: +item,
            value: '',
            children: []
          }
        }
      })
      this.baseLabelArr = Object.values(newBaseLabelObj);
      console.log('标签:', this.baseLabelArr);
      this.baseLabelArr?.forEach(async item => {
        if(!item.value){
          await this.handleRemoteSearch('', item.type, item, 1);
        }
      })

    },
    async handleRemoteSearch(query, intCls,curLabelInfo, isDefault = 0){
      console.log(curLabelInfo);
      console.log(query, intCls, curLabelInfo, '查询');
      var that = this;
      let params = {
        pageNo: 1,
        pageSize: 999,
        name: query,
        brandCategoryNum: (intCls+'').padStart(2, '0')
      };
      let res = await getBaseLabelList(params);
      if(res.code == '00000'){
        let arr = res.data.records || [];
        that.$set(curLabelInfo, 'children', arr);
        if(isDefault == 1 && arr.length > 0){
          curLabelInfo.value = arr[0].idStr;
        }
      } else {
        that.$set(curLabelInfo, 'children', []);
      }
    },
    async handleSearchPlanningDirection(){
      let res = await getPlanningDirectionPage({
        pageNo: 1,
        pageSize: 20,
        keywords: this.planningDirectionNameIpt,
      });
      if(res.code == '00000'){
        this.planningDirectionList = res.data.records.filter(item => item.keywords != null && item.keywords !== "");
        if(this.planningDirectionList.length > 0){
          this.planningDirectionList.unshift({keywords: '自主提案', idStr: 'XZ', belongPort: ''});
        }
      } else {
        this.planningDirectionList = [];
      }
    },
    handleSelectPlanningDirection(item){
      this.planningDirectionName = item.keywords;
      this.planningDirection = item.idStr;
      this.belongPort = item.belongPort;
    },
    handleMouseover(item){
      this.viewDirInfo = item;
      this.viewDirInfo.intClsList = this.viewDirInfo.intClsList?.map(int=>String(int).padStart(2, '0'));
    },
    handleMouseout(){
      this.viewDirInfo = {};
    },
    handleStructChange(){
      if(this.struct != '3'){
        this.brandNameEn = '';
      }
    },
    async getProposalDetail(){
      this.baseLabelArr = [];
      this.loading = true;
      let res = await getProposalById({idStr: this.editProposalId});
      this.loading = false;
      if(res.code == '00000'){
        let detailInfo = res.data;
        this.logList = detailInfo.logList;
        this.brandName = detailInfo.brandName;
        this.brandNameEn = detailInfo.brandNameEn||'';
        this.struct = detailInfo.struct;
        this.intClsList = detailInfo.intClsList.map(item=>Number(item));
        this.labelList = detailInfo.labelIds;
        this.planningDirection = detailInfo.planningDirection;
        this.belongPort = detailInfo.belongPort || '无';
        this.brandMeaning = detailInfo.brandMeaning;
        this.description = detailInfo.description;
        detailInfo.baseLabelDtoList && detailInfo.baseLabelDtoList.forEach(item=>{
          this.baseLabelArr.push({type: +item.brandCategoryNum, value: item.idStr, children: []})
        })
        this.baseLabelArr.forEach(async item=>{
          await this.handleRemoteSearch('', item.type,item);
        })

        this.proposalNo = detailInfo.proposalNo;
        this.planningStatus = detailInfo.planningStatus;
        this.planningDirectionName = detailInfo.planningDirectionDto?.keywords || (this.planningDirection=='XZ'?'自主提案':'请选择') || '请选择';
      }
    },
    async handleSubmit(submitStatus=1) {
      console.log(this.baseLabelArr);
      console.log(this.intClsList);
      if(!this.brandName){
        return this.$message.error('商标名称不能为空');
      }
      if(!this.struct){
        return this.$message.error('商标形式不能为空');
      }
      if(!this.intClsList || this.intClsList.length == 0){
        return this.$message.error('商标类别不能为空');
      }
      this.labelList = [];
      this.baseLabelArr.forEach(item => {
        item.value && this.labelList.push(item.value)
      })
      if(this.intClsList.length != this.labelList.length){
        return this.$message.error('请完善所有类别标签');
      }
      this.loading = true;
      let res = null;
      if(this.editProposalId){
        res = await updateProposal({
          idStr: this.editProposalId,
          brandName: this.brandName,
          brandNameEn: this.brandNameEn,
          struct: this.struct,
          intClsList: this.intClsList,
          labelList: this.labelList,
          planningDirection: this.planningDirection,
          belongPort: this.belongPort,
          brandMeaning: this.brandMeaning,
          description: this.description,
          proposalNo: this.proposalNo,
          planningStatus: this.planningStatus,
          submitStatus: submitStatus
        });
      } else {
        res = await createProposal({
          brandName: this.brandName,
          brandNameEn: this.brandNameEn,
          struct: this.struct,
          intClsList: this.intClsList,
          labelList: this.labelList,
          planningDirection: this.planningDirection,
          belongPort: this.belongPort,
          brandMeaning: this.brandMeaning,
          description: this.description,
          submitStatus: submitStatus
        });
      }
      this.loading = false;
      if (res.code == '00000') {
        this.errorMsg = '';
        this.riskInfo = null;
        if(res.data.code == 1){
          this.$message.success('操作成功');
          this.handleCloseDialog();
          this.$emit('updateSuccess', '2');
        } else if(res.data.code == 2) {
          this.errorMsg = `亲~ 【${res.data.duplicate.intCls}类 - ${res.data.duplicate.brandName}${res.data.duplicate.brandNameEn}】同名提案已存在，请修改后重试...`
        } else if(res.data.code == 3) {
          this.errorMsg = `亲~ 【${res.data.duplicate.intCls}类 - ${res.data.duplicate.brandName}${res.data.duplicate.brandNameEn}】同名商标已存在，请修改后重试...`
        } else if(res.data.code == 4) {
          this.errorMsg = '';
          this.riskInfo = res.data.duplicate;
          this.showRiskDiaVisible = true;
        }
      }
    },
    handleCloseRiskDialog(){
      this.showRiskDiaVisible = false;
    },
    handleSubmitRisk(){
      this.handleCloseRiskDialog();
      this.handleSubmit(2);
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.reset();
      this.$emit('closeDialog');
    },
    reset(){
      this.baseLabelArr = [];
      this.planningDirectionName = '请选择';
      this.planningDirectionNameIpt = '';
      this.planningDirectionList = [];
      this.viewDirInfo = {};

      this.brandName = '';
      this.brandNameEn = '';
      this.struct = '';
      this.intClsList = [];
      this.labelList = [];
      this.planningDirection = '';
      this.belongPort = '';
      this.brandMeaning = '';
      this.description = '';
      this.proposalNo = '';
      this.planningStatus = '';
      this.errorMsg = '';
      this.riskInfo = null;
    },

  }
}
</script>
<style lang="scss" scoped>
.dialogWrapper {
  color: #222;
  font-family: MicrosoftYaHei !important;
  ::v-deep .el-dialog__title {
    font-weight: bold;
    font-size: $font-size-medium-x;
  }
  ::v-deep .el-dialog__body {
    padding: 0;
    color: #333;
    font-size: 14px;
    word-break: break-all;
  }
  ::v-deep .el-dialog__header {
    box-shadow: 0 0 4px 0 rgba(12, 27, 50, 0.1);
    border-radius: 2px 2px 0 0;
    font-size: 16px;
    font-weight: 700;
    color: #222;
    line-height: 20px;
    padding: 16px 20px 12px;
  }
  .dialogContent {
    position: relative;
  }
  .shadow {
    width: 100%;
    height: 1px;
    display: inline-block;
    box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
    position: absolute;
    top: 2;
    left: 0;
  }
  .container {
    background: #f7f7f8;
    padding: 10px;
    box-sizing: border-box;
    height: 700px;
  }
  ::v-deep .section {
    display: inline-block;
    width: 100%;
    min-height: 34px;
    background-color: #fff;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
    padding: 16px 30px;
    margin-top: 10px;
    box-sizing: border-box;
  }
  .main-content {
    padding-bottom: 64px;
    box-sizing: border-box;
    height: 100%;
    overflow: auto;
    display: flex;
    .mainWra {
      background: #ffffff;
      box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
      border-radius: 4px;
      padding: 14px 20px;
      box-sizing: border-box;
    }
    .section-title {
      font-weight: bold;
      font-size: 14px;
      color: #222222;
      line-height: 20px;
      padding-bottom: 16px;
    }
    .section-content {
      height: calc(100% - 36px);
      overflow: auto;
      padding-right: 12px;
      box-sizing: border-box;
      .noData{
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 250px;
        color: #BBBBBB;
      }
      &::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 8px;
      }
      &::-webkit-scrollbar-track {
        background-color: #fefefe;
      }
    }
    .proInfo {
      width: 610px;
      margin-right: 10px;
      .section-item {
        display: flex;
        align-items: center;
        margin-bottom: 16px;
        .tip {
          font-size: 13px;
          color: #999999;
          margin-top: 5px;
          display: inline-block;
          line-height: 20px;
        }
        .label {
          width: 100px;
          font-weight: 400;
          font-size: 13px;
          color: #666666;
          line-height: 20px;
        }
        .label:before {
          content: "0";
          color: #ffffff;
          margin-right: 4px;
        }
        .required:before {
          content: "*";
          color: #f56c6c;
          margin-right: 4px;
        }
        .cont {
          flex: 1;
          color: #333333;
          line-height: 20px;
        }
        .labelWra{
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-gap: 10px 14px;
          .labelItem{
            display: flex;
            align-items: center;
            .tag{
              width: 50px;
              height: 26px;
              line-height: 26px;
              text-align: center;
              background: #FFF1E5;
              border-radius: 2px;
              font-size: 12px;
              color: #FF7200;
              margin-right: 4px;
            }
            ::v-deep .el-input{
              height: 26px;
            }
            ::v-deep .el-input__inner {
              flex: 1;
              height: 26px;
              line-height: 26px;
              background: #F6F6F6;
              border-radius: 2px;
              font-size: 12px;
              color: #333333;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              box-sizing: border-box;
              border: none !important;
            }
          }
        }
      }
      .errorMsg .cont{
        color: red;
        font-weight: 700;
        text-align: center;
        margin-top: 20px;
      }
    }
    .logInfo {
      width: calc(100% - 620px);
      .custom-node {
        ::v-deep .el-timeline-item__node {
          width: 10px;
          height: 10px;
        }
      }
      ::v-deep .el-timeline-item__timestamp {
        font-size: 12px;
        color: #999999;
      }
      .logCon {
        font-size: 12px;
        color: #666666;
        line-height: 20px;
      }
    }
  }

  .bottom {
    position: absolute;
    bottom: 0;
    right: 0;
    text-align: right;

    ::v-deep .el-button--plain {
      width: 100px;
      height: 32px;
      border-radius: 2px;
      padding: 8px 20px;
    }

    ::v-deep .el-button--primary {
      width: 100px;
      height: 32px;
      border-radius: 2px;
      padding: 8px 20px;
    }
  }
  .dirBtn{
    width: 100%;
    height: 30px;
    border: 1px solid #dddddd;
    border-radius: 2px;
    padding: 0 15px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: #333;
    cursor: pointer;
    .w400{
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
      max-width: 400px;
    }
    .caret{
      font-size: 16px;
      color: #666666;
    }
  }
}
.dialogWrapper222 {
  color: #222;
  font-family: MicrosoftYaHei !important;
  ::v-deep .el-dialog__title {
    font-weight: bold;
    font-size: $font-size-medium-x;
  }
  ::v-deep .el-dialog__body {
    padding: 20px 36px;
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
  .line1{
    display: flex;
    // align-items: center;
    font-family: MicrosoftYaHei;
    font-size: 14px;
    color: #222222;
    line-height: 20px;
    img{
      width: 16px;
      height: 16px;
      margin-right: 12px;
      margin-top: 3px;
    }
    .info{
      display: flex;
      flex-wrap: wrap;
    }
  }
  .line2{
    font-family: MicrosoftYaHei;
    font-size: 12px;
    color: #666666;
    line-height: 20px;
    margin-top: 8px;
    padding-left: 28px;
  }
  .line3{
    display: flex;
    align-items: center;
    font-family: MicrosoftYaHei;
    font-size: 13px;
    color: #ff7200;
    line-height: 20px;
    margin-top: 8px;
    padding-left: 28px;
  }
  .footer{
    text-align: right;
    margin-top: 30px;
    .btn{
      width: 80px;
      font-size: 14px;
    }
  }
}
</style>
<style lang="scss">
.dirPopoverWrapper{
  width: 470px;
  box-shadow: 0px 2px 6px 2px rgba(12,27,50,0.1);
  border-radius: 2px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  .popWra{
    flex: 1;
    padding: 10px 15px;
    box-sizing: border-box;
  }
  .popLeft{
    border-right: 1px solid #eeeeee;
    .dirListWra{
      width: 100%;
      height: 256px;
      overflow: auto;
    }
    .activeDir{
      color: #FF7200 !important;
    }
    .dirItem{
      height: 32px;
      line-height: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-left: 10px;
      font-size: 12px;
      color: #222222;
      cursor: pointer;
      &:hover{
        background: #F6F6F6;
      }
      .dirLabel{
        max-width: 120px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dirIcon{
        width: 50px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 10px;
        box-sizing: border-box;
        &:hover .rightIcon{
          background-image: url('@/assets/images/trademarkPlan/icon-right-act.png');
        }
      }
      .rightIcon{
        width: 10px;
        height: 10px;
        display: inline-block;
        background-image: url('@/assets/images/trademarkPlan/icon-right.png');
        background-size: cover; /* 让背景图片覆盖整个元素 */
        transition: background-image 0.3s ease; /* 添加过渡效果 */
        // &:hover{
        //   background-image: url('@/assets/images/trademarkPlan/icon-right-act.png');
        // }
      }
    }
  }
  .popRight{
    padding-top: 16px;
    .viewDirItem{
      display: flex;
      line-height: 20px;
      font-size: 12px;
      color: #333333;
      margin-bottom: 5px;
      .label{
        width: 60px;
        color: #999999;
      }
      .cont{
        flex: 1;
        display: -webkit-box;
        -webkit-line-clamp: 2;     /* 限制行数 */
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    }
    .noData{
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 120px;
      color: #BBBBBB;
      font-size: 12px;
    }
  }
}
.riskInformation{
  width: 260px !important;
}
</style>