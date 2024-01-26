<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="340px" top="25vh"
    title="批量导出配置" :show-close="true" :append-to-body="false"
    :close-on-click-modal="false" class="dialogWrapper" @close="handleCloseDialog">
    <div class="dialogContent">
      <div class="lineItem">
        <div class="label">分配总量：</div>
        <div class="con">{{ idStrList.length }}</div>
      </div>
      <div class="lineItem fs">
        <div class="label required">{{ batchType == 'attr' ? '商标属性' : '分配仓库' }}：</div>
        <div class="con">
          <el-select v-model="selectId" placeholder="请选择下架原因" size="small" class="selectWra">
            <el-option v-for="item in opts" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue">
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
  import {
    getBaseAttrList,
    getBaseStoreList,
    addAttr,
    addStore
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  export default {
    props: {
      showVisible: {
        type: Boolean,
        default: false
      },
      batchType: {
        type: String,
        default: ''
      },
      idStrList: {
        type: Array,
        default: () => {
          return [];
        }
      },
    },
    data() {
      return {
        loading: false,
        showRemark: false,
        opts: [],
        selectId: ''
      }
    },
    watch: {
      showVisible(val) {
        this.showRemark = val;
        if (val) {
          this.getOpts();
        }
      }
    },
    methods: {
      getOpts() {
        var that = this;
        that.opts = [];
        if (this.batchType == 'attr') {
          getBaseAttrList({
            pageNo: 1,
            pageSize: 999
          }).then(res => {
            if (res.code == '00000') {
              res.data.records.forEach(item => {
                if (item.status) {
                  that.opts.push({
                    dictLabel: item.name,
                    dictValue: item.idStr
                  })
                }
              })
              that.opts.unshift({
                dictValue: null,
                dictLabel: '请选择'
              })
            } else {
              this.opts = []
            }
          })
        } else {
          getBaseStoreList({
            pageNo: 1,
            pageSize: 999
          }).then(res => {
            if (res.code == '00000') {
              res.data.records.forEach(item => {
                that.opts.push({
                  dictLabel: item.name,
                  dictValue: item.idStr
                })
              })
              that.opts.unshift({
                dictValue: null,
                dictLabel: '请选择'
              })
            } else {
              this.opts = []
            }
          })
        }
      },
      handleSubmit() {
        if (!this.selectId) {
          this.batchType == 'attr' ? this.$message.warning('请选择商标属性') : this.$message.warning('请选择所属仓库');
          return
        }
        this.loading = true;
        if (this.batchType == 'attr') {
          addAttr({
            idStrList: this.idStrList,
            attrId: this.selectId
          }).then(res => {
            this.loading = false;
            if (res.code == '00000') {
              this.$message.success('操作成功');
              this.handleCloseDialog();
              this.$emit('updateSuccess');
            } else {
              this.$message.error(res.msg);
            }
          })
        } else {
          addStore({
            idStrList: this.idStrList,
            storeId: this.selectId
          }).then(res => {
            this.loading = false;
            if (res.code == '00000') {
              this.$message.success('操作成功');
              this.handleCloseDialog();
              this.$emit('updateSuccess');
            } else {
              this.$message.error(res.msg);
            }
          })
        }

      },
      // 关闭弹窗
      handleCloseDialog() {
        this.selectId = '';
        this.$emit('closeDialog');
      },

    }
  }
</script>
<style lang="scss" scoped>
  .dialogWrapper {
    color: #222;

    ::v-deep .el-dialog__title {
      font-weight: bold;
      font-size: $font-size-medium-x;
    }

    ::v-deep .el-dialog__body {
      padding-top: 10px;
    }


    .fs {
      align-items: flex-start !important;
    }

    .lineItem {
      display: flex;
      align-items: center;
      line-height: 32px;
      margin-bottom: 10px;

      .label {
        font-size: 12px;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 400;
        color: #666666;
        width: 90px;

        &.required::after {
          content: '*';
          color: #f56c6c;
        }
      }

      .con {
        flex: 1;
        font-size: 12px;
        font-family: SourceHanSansSC, SourceHanSansSC;
        font-weight: 400;
        color: #222222;
      }
    }

    .footer {
      text-align: right;
      margin-top: 15px;

      .btn {
        width: 80px;
      }
    }
  }
</style>