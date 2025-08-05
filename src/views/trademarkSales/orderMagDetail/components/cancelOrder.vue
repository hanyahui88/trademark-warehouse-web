<template>
  <div id="cancelOrder">
    <el-dialog class="receiveAccountWindow" :visible.sync="cancelOrderShow" width="420px" title="取消订单"
      :show-close="true" :append-to-body="false" :close-on-click-modal="true">
      <div class="tips">
        <img src="@/assets/images/tradeMarkSales/tishi-danger.png" alt="" />
        <span>取消订单后商标销售状态变为【在售】，订单状态变为【已取消】，已产生的付款请线下处理。</span>
      </div>
      <div class="content">
        <el-form  label-position="left" :model="ruleForm" :rules="rules" ref="ruleForm" label-width="80px" class="demo-ruleForm">
          <el-form-item label="取消原因" prop="desc">
            <el-input type="textarea" placeholder="请输入200字以内" :autosize="{ minRows: 4, maxRows: 6 }"
              v-model="ruleForm.desc"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelOrderShow = false">取 消</el-button>
        <el-button type="primary" v-preventReClick="2000" @click="cancelOrder()">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    cancelOrder
  } from '@/apis/trademarkSales/consultMag';
  export default {
    name: '',
    components: {},
    data() {
      return {
        cancelOrderShow: false,
        ruleForm: {
          desc: ''
        },
        rules: {
          desc: [{
              required: true,
              message: '请填写取消原因',
              trigger: 'blur'
            },
            {
              min: 0,
              max: 200,
              message: '请输入200字以内',
              trigger: 'blur'
            }
          ]
        }
      };
    },
    props: {
      cancelOrderChange: {
        type: Number,
        default: 0
      },
      cancelOrderId: {
        type: String,
        default: ''
      }
    },
    computed: {},
    watch: {
      cancelOrderChange(val) {
        this.cancelOrderShow = Boolean(val)
      }
    },
    created() {},
    mounted() {},

    methods: {
      cancelOrder() {
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            cancelOrder({
              orderNo: this.cancelOrderId,
              cancelReason: this.ruleForm.desc
            }).then(res => {
              if (res.success) {
                this.ruleForm.desc = ''
                this.$emit('getOrderPageList')
                this.cancelOrderShow = false
                this.$message.success('取消成功');
              }
            })
          }
        });
      },
    },
  }
</script>

<style lang='scss' scoped>
  #cancelOrder {
    .tips {
      position: absolute;
      top: 50px;
      left: 0px;
      display: flex;
      width: 100%;
      height: 56px;
      background: rgba(255, 102, 85, 0.1);
      box-sizing: border-box;
      padding: 10px 24px 10px 16px;

      img {
        display: inline-block;
        width: 14px;
        height: 14px;
        margin-right: 5px;
        margin-top: 2px;
      }

      span {
        font-weight: 400;
        font-size: 12px;
        color: #FF6655;
        line-height: 18px;
      }
    }

    .content {
      margin-top: 45px;
      padding: 0 10px;

      .el-form-item {
        margin-bottom: 15px;
      }

      ::v-deep .el-form-item__label,
      ::v-deep .el-textarea__inner {
        font-size: 12px;
      }
      ::v-deep .el-form-item__label{
        line-height: 30px;
      }
    }

    ::v-deep .el-button {
      width: 72px;
      height: 32px;
      padding: 5px 0;
    }
  }
</style>