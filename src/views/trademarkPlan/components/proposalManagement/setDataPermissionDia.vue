<template>
  <el-dialog
    v-loading="loading"
    v-dialogDrag
    :visible.sync="showRemark"
    title="查看数据设置"
    width="610px"
    top="15vh"
    :show-close="true"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <div class="dialogContent">
      <div class="shadow"></div>
      <div class="container">
        <div class="main-content">
          <div class="mainWra">
            <div class="session-top">
              <div class="empty"></div>
              <div class="selectBox">
                <el-select v-model="checkedDepartment" multiple collapse-tags filterable size="small" clearable placeholder="输入关键词，检索部门...">
                  <el-option v-for="item in departmentList" :key="item.idStr" :label="item.name" :value="item.idStr">
                  </el-option>
                </el-select>
                <span class="addBtn" @click="handleAddDepartment">添加</span>
              </div>
            </div>
            <div class="section-content">
              <div class="leftGroupList">
                <div class="groupItem" v-for="(item, index) in dataList" :key="index" :class="{active: selectedGroup == item.groupName}" @click="handleSelectGroup(item.groupName, item)">
                  <span class="w120" :title="item.groupName">{{ item.groupName }}</span>
                  <span class="groupBtn delBtn" @click="handleGroupDelete(item.groupName)"></span>
                </div>
                <div class="groupItem addBox">
                  <el-input size="mini" class="groupIpt" v-model="groupNameIpt" placeholder="添加组名"></el-input>
                  <img class="groupBtn" @click="handleAddGroup" src="@/assets/images/trademarkPlan/add-circle.png" alt="" />
                </div>
              </div>
              <div class="rightDepartList">
                <div class="departItem" v-for="(item, index) in currentDepartmentList" :key="index">
                  {{ item.name }}
                  <img src="@/assets/images/trademarkPlan/close.png" class="deleteBtn" @click="handleDeleteDepartment(item, index)" alt="" />
                </div>
              </div>
            </div>
            <div class="section-tip">注：添加到某个组内的部门，部门间数据可相互查看，涉及提案管理-已完成，提案涉及-待分配。</div>
          </div>
        </div>
        <div class="section bottom">
          <el-button type="plain" @click="handleCloseDialog">取消</el-button>
          <el-button type="primary" @click="handleSubmit" v-preventReClick="2000" :disabled="isDisabled">保存</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>

import { sysDict } from '@/apis/common/common';
import { getDepartmentList } from '@/apis/basicSetting/basicSetting';
import { getProposalPermissionsList, saveProposalPermissions } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  props: {
    showVisible: {
      type: Boolean,
      default: false
    },
    
  },
  data() {
    return {
      loading: false,
      showRemark: false,
      isDisabled: false,

      checkedDepartment: [],
      departmentList: [],
      dataList: [],
      selectedGroup: '',
      currentDepartmentList: [],

      groupNameIpt: '',

    }
  },
  watch: {
    showVisible(val) {
      this.showRemark = val;
      if (val) {
        this.getDetail();
        this.getDepartmentList();
      }
    }
  },
  methods: {
    async getDetail(){
      this.loading = true;
      let res = await getProposalPermissionsList();
      this.loading = false;
      if(res.code == '00000'){
        this.dataList = res.data || [];
        this.selectedGroup = this.dataList[0]?.groupName || '';
        this.currentDepartmentList = this.dataList[0]?.departmentList || '';
      } else {
        this.dataList = [];
        this.selectedGroup = '';
        this.currentDepartmentList = [];
      }
    },
    async getDepartmentList(){
      let res = await getDepartmentList();
      if(res.code == '00000'){
        this.departmentList = res.data;
      } else{
        this.departmentList = [];
      }
    },
    handleAddDepartment(){
      if(!this.selectedGroup){
        return this.$message.warning('请先添加分组');
      }
      if(!this.checkedDepartment.length){
        return this.$message.warning('请先选择部门');
      }
      
      let checkedDepartmentList = this.departmentList.filter(item =>
        this.checkedDepartment.includes(item.idStr)
      );
      let newDepartment = [...this.currentDepartmentList, ...checkedDepartmentList];
      let uniqueArray = newDepartment.filter(
        (item, index, self) =>
          index == self.findIndex((t) => t.idStr == item.idStr)
      );
      this.dataList.forEach(item => {
        if(item.groupName == this.selectedGroup){
          item.departmentList = uniqueArray;
        }
      })
      this.currentDepartmentList = uniqueArray;
      this.$nextTick(()=>{
        this.checkedDepartment = [];
      })
      
    },
    handleSelectGroup(name,item){
      this.selectedGroup = name;
      this.currentDepartmentList = item?.departmentList || [];
    },
    handleAddGroup(){
      if (!this.groupNameIpt) {
        return this.$message.warning('请输入分组名称');
      }
      let isDuplicate  = false;
      isDuplicate = this.dataList.some(
        (item) => item.groupName === this.groupNameIpt.trim()
      );
      if(isDuplicate){
        return this.$message.warning('组名已存在，请重试...');
      } else {
        this.dataList.push({
          groupName: this.groupNameIpt,
          departmentList: []
        })
        this.$nextTick(() => {
          this.groupNameIpt = '';
          if(this.dataList.length==1){
            this.selectedGroup = this.dataList[0].groupName;
            this.currentDepartmentList = this.dataList[0].departmentList || [];
          }
        })
      }
    },
    handleDeleteDepartment(item,index){
      this.currentDepartmentList.splice(index,1);
      this.dataList.forEach(item => {
        if(item.groupName == this.selectedGroup){
          item.departmentList = this.currentDepartmentList;
        }
      })
    },
    handleGroupDelete(name){
      if(name == this.selectedGroup){
        this.selectedGroup = this.dataList?.[0].groupName || '';
        this.currentDepartmentList = this.dataList?.[0].departmentList || [];
      }
      this.dataList = this.dataList.filter(item => item.groupName != name);
      
    },
    async handleSubmit() {
      let dataList = JSON.parse(JSON.stringify(this.dataList));
      dataList.forEach(item => {
        item.departmentIdList = item.departmentList.map(item => item.idStr);
      })
      this.isDisabled = true;
      this.loading = true;
      let res = await saveProposalPermissions({dataList: dataList});
      this.isDisabled = false;
      this.loading = false;
      if(res.code == '00000'){
        this.$message.success('设置成功');
        this.handleCloseDialog();
        this.$emit('updateSuccess');
      }
    },
    // 关闭弹窗
    handleCloseDialog() {
      this.reset();
      this.$emit('closeDialog');
    },
    reset(){
      this.checkedDepartment = [];
      this.departmentList = [];
      this.dataList = [];
      this.selectedGroup = '';
      this.currentDepartmentList = [];

      this.groupNameIpt = '';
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
    height: 440px;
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
      width: 100%;
      background: #ffffff;
      box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.06);
      border-radius: 4px;
      padding: 14px 14px 14px 4px;
      box-sizing: border-box;
    }
    .session-top{
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      .empty{
        width: 195px;
      }
      .selectBox{
        display: flex;
        align-items: center;
      }
      .addBtn{
        display: inline-block;
        width: 80px;
        line-height: 32px;
        height: 32px;
        text-align: center;
        cursor: pointer;
        margin-left: 10px;
        color: #ffffff;
        border-color: #ff7200;
        background-color: #ff7200;
      }
    }
    .section-tip{
      font-weight: normal;
      font-size: 12px;
      color: #999999;
      line-height: 20px;
      padding-top: 10px;
      padding-left: 10px;
    }
    .section-content {
      height: calc(100% - 78px);
      // overflow: auto;
      // padding-right: 12px;
      box-sizing: border-box;
      border: 1px solid #dedede;
      border-radius: 4px;
      width: 100%;
      display: flex;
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
      .leftGroupList{
        width: 180px;
        padding: 8px 5px 8px 10px;
        box-sizing: border-box;
        height: 100%;
        overflow: auto;
        border-right: 1px solid #dedede;
        .active{
          color: #ff7200 !important;
          background: #f7f7f7 !important;
        }
        .addBox:hover{
          background: transparent !important;
        }
        .delBtn{
          position: absolute;
          right: 5px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          opacity: 0; /* 默认隐藏 */
          transition: opacity 0.3s; /* 平滑过渡 */
        }
        .groupItem{
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 28px;
          line-height: 28px;
          padding: 0 5px;
          box-sizing: border-box;
          position: relative;
          &:hover{
            background: #f7f7f7;
            .delBtn{
              opacity: 1; /* 悬浮时显示 */
              background-image: url('@/assets/images/trademarkPlan/minus-circle.png'); /* 悬浮时显示背景图 */
              background-repeat: no-repeat;
              background-position: center;
              background-size: contain;
            }
          }
          .groupIpt{
            width: 120px;
            ::v-deep .el-input__inner{
              padding: 0 5px !important;
            }
          }
          .w120{
            width: 120px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            cursor: pointer;
          }
          .groupBtn{
            cursor: pointer;
            height: 20px;
            line-height: 20px;
          }
        }
      }
      .rightDepartList{
        width: calc(100% - 195px);
        padding: 8px 0;
        display: flex;
        flex-wrap: wrap;
        align-content: start;
        gap: 10px;
        height: 100%;
        overflow: auto;
        margin-left: 15px;
        .departItem{
          height: 26px;
          line-height: 26px;
          border-radius: 2px;
          border: 1px solid #ff7200;
          color: #ff7200;
          padding: 0 20px 0 10px;
          font-size: 12px;
          font-family: MicrosoftYaHei !important;
          position: relative;
          .deleteBtn{
            width: 14px;
            height: 14px;
            position: absolute;
            right: 2px;
            top: 7px;
            cursor: pointer;
          }
        }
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
}
</style>
<style lang="scss">

</style>