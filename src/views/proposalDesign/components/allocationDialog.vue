<template>
  <div id="allocationDialog" class="confirmDialog">
    <div style="margin-bottom: 70px;">
      <el-form label-position="left" ref="form" :model="editBrandAttrForm" label-width="75px">
        <el-form-item label="分配总量：" prop="name">
          {{ allocationDialogArr.length }}
        </el-form-item>
        <el-form-item class="addMargin" label="设计师：">
          <el-select v-model="editBrandAttrForm.designer" placeholder="请选择">
            <el-option v-for="(item, index) in designerStrlabelNameOptsAllocation" :key="index" :label="item.dictLabel"
              :value="item.dictValue">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="canscel()">取 消</el-button>
      <el-button type="primary" v-preventReClick="2000" @click="saveBaseAttr()">确 认</el-button>
    </span>
  </div>
</template>

<script>
  import {
    batchAssign,
  } from '@/apis/proposal/proposal';
  export default {
    props: {
      allocationDialogArr: {
        type: Array,
        default: null
      },
      designerStrlabelNameOptsAllocation: {
        type: Array,
        default: null
      }
    },
    name: '',
    components: {},
    data() {
      return {
        editBrandAttrForm: {
          designer: '',
        },
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.editBrandAttrForm = {
        designer: this.designerStrlabelNameOptsAllocation.length > 0? this.designerStrlabelNameOptsAllocation[0].dictValue : '',
      }
    },

    methods: {
      saveBaseAttr() {
        batchAssign({
          idStrList: this.allocationDialogArr,
          designerStr: this.editBrandAttrForm.designer
        }).then(res => {
          if (res.code == '00000') {
            this.$message.success('分配成功');
            this.$emit('submited')
          }
        })
      },
      canscel() {
        this.$emit('cancelDialog')
      },
      initData() {
        this.editBrandAttrForm = {
          designer: this.designerStrlabelNameOptsAllocation.length > 0?this.designerStrlabelNameOptsAllocation[0].dictValue:'',
        }
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  #allocationDialog {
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

        .el-input__inner {
          font-size: 12px;
        }
      }
    }
    .el-select{
      width: 100%;
    }
  }
</style>