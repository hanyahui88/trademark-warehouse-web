<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="420px" top="25vh" title="取消提案"
    :show-close="true" :append-to-body="false" :close-on-click-modal="false" class="dialogWrapper"
    @close="handleCloseDialog">
    <div id="allocationDialog" class="confirmDialog">
      <span class="tip">说明：取消提案放入已取消，可说明原因，便于及时改进。</span>
      <div style="margin-bottom: 70px;">
        <el-form label-position="left" ref="form" :model="editBrandAttrForm" label-width="75px">
          <el-form-item label="取消提案：" prop="name">
            {{ tmNameList.join(",") }}
          </el-form-item>
          <el-form-item class="addMargin" label="取消原因：">
            <el-input v-model="editBrandAttrForm.reasonCancellation" type="textarea" placeholder="请输入原因，100字内..."></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="canscel()">取 消</el-button>
        <el-button type="primary" @click="saveBaseAttr()">确 认</el-button>
      </span>
    </div>
  </el-dialog>
</template>
<script>
  import {
    brandRegisterUpdateSubmitStatus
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
          this.editBrandAttrForm.reasonCancellationIds.push(element.idStr);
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
        let params = {...this.editBrandAttrForm}
        console.log("🚀 ~ saveBaseAttr ~ params:", params)
        // cancelProposal(params).then(res => {
        //   if (res.code == '00000') {
        //     this.$message.success('取消成功');
        //     this.$emit('closeDialog')
        //   }
        // })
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
    }

    .el-select {
      width: 100%;
    }
  }
</style>