<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="420px" top="25vh" title="取消提案"
    :show-close="true" :append-to-body="false" :close-on-click-modal="false" class="dialogWrapper"
    @close="handleCloseDialog">
    <div id="allocationDialog" class="confirmDialog">
      <span class="tip">说明：取消提案放入已取消，可说明原因，便于及时改进。</span>
      <div style="margin-bottom: 70px;">
        <el-form label-position="left" ref="form" :model="editBrandAttrForm" label-width="75px">
          <el-form-item label="取消提案：" prop="name">
            <span class="tmNameList">
              {{ tmNameList.join(",") }}
            </span>
          </el-form-item>
          <el-form-item class="addMargin" label="取消原因：">
            <el-input v-model="editBrandAttrForm.reasonCancellation" type="textarea" placeholder="请输入原因，100字内..."></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="canscel()">取 消</el-button>
        <el-button type="primary" v-preventReClick="2000" @click="saveBaseAttr()">确 认</el-button>
      </span>
    </div>
  </el-dialog>
</template>
<script>
  import {
    cancelProposal
  } from "@/apis/trademarkOperation/trademarkOperation";
  export default {
    props: {
      showVisible: {
        type: Boolean,
        default: false
      },
      allocationDialogArr: {
        type: Array,
        default: null
      },
    },
    data() {
      return {
        loading: false,
        showRemark: false,
        tmNameList: [],
        editBrandAttrForm: {
          reasonCancellationIds:[],
          reasonCancellation:'',
        },
      }
    },
    watch: {
      showVisible(val) {
        this.showRemark = val;
        this.allocationDialogArr.forEach(element => {
          this.tmNameList.push(element.tmName);
          this.editBrandAttrForm.reasonCancellationIds.push(element.childProposalNo);
        });
        if (val) {

        }
      }
    },
    methods: {
      saveBaseAttr(){
        if(this.editBrandAttrForm.reasonCancellation.trim()==''){
          this.$message.error('请填写取消原因')
          return
        }
        let params = {
          reason:this.editBrandAttrForm.reasonCancellation,
          childProposalNos:this.editBrandAttrForm.reasonCancellationIds
        }
        cancelProposal(params).then(res => {
          if (res.code == '00000') {
            this.$message.success('取消成功');
            this.$emit('closeDialog','refresh')
          }
        })
      },
      canscel() {
        this.$emit('closeDialog');
      },
      // 关闭弹窗
      handleCloseDialog() {
        this.$emit('closeDialog');
      },
    }
  }
</script>
<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #allocationDialog {
    .tip{
      font-size: 12px;
      color: #ff7200;
      background-color: rgba(255, 114, 0, 0.1);
      width: 100%;
      box-sizing: border-box;
      padding: 8px;
      display: inline-block;
      position: relative;
      top: -20px;
    }
    .dialog-footer {
      display: inline-block;
      width: 100%;
      text-align: right;
    }

    ::v-deep .el-form {
      .el-form-item__label {
        font-size: 12px;
        color: #666666;
        line-height: 30px;
      }

      .el-form-item__content {
        font-size: 12px;
        color: #333333;
        line-height: 30px;

        .el-textarea__inner {
          font-size: 12px;
        }
      }
      .tmNameList{
        max-height: 150px;
        overflow-y: auto;
        display: inline-block;
      }
    }

    .el-select {
      width: 100%;
    }
  }
</style>