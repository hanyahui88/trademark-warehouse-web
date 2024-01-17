<template>
  <div
    class="price-range"
    :class="[userModifyClass]"
  >
    <el-input
      v-model.number="lowestPrice"
      :placeholder="placeholderLeft"
      style="margin-right: 6px;"
    ></el-input> {{ unit }}- 
    <el-input
      v-model.number="highestPrice"
      :placeholder="placeholderRight"
      style="margin-left: 6px;margin-right: 6px;"
    ></el-input> {{ unit }}
    <span 
      class="input-btn"
      @click="handleCertain"
    >确定</span>
  </div>
</template>

<script>
/**
 * 价格区间组件
 * @param {userModifyClass} @type {String} 用户传进来的修改样式的类名
 */
export default {
  props: {
    userModifyClass: {
      type: String,
      default: ""
    },
    typeName: {
      type: String,
      default: ''
    },
    placeholderLeft: {
      type: String,
      default: '最小'
    },
    placeholderRight: {
      type: String,
      default: '最大'
    },
    unit: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      lowestPrice: "",
      highestPrice: ""
    }
  },
  methods: {
    // 确认按钮点击
    handleCertain() {
      this.$emit('getCustomRange', this.typeName,this.lowestPrice, this.highestPrice);
    },
    clearRange() {
      this.lowestPrice = "";
      this.highestPrice = "";
    }
  }
}
</script>

<style lang="scss" scoped>
  .price-range {
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 30px;
    ::v-deep .el-input {
      display: inline-block;
      width: 80px;
      height: 24px;
      line-height: 24px;
      .el-input__inner {
        padding: 0 0 0 2px;
        height: 100%;
        border-radius: 0;
        font-size: $font-size-small;
        line-height: normal;
      }
      .el-input__inner:focus {
        border-color: #ddd;
      }
    }
    .input-btn {
      height: 28px;
      line-height: 28px;
      color: #ff7200;
      font-size: $font-size-small;
      margin-left: 15px;
      cursor: pointer;
    }
  }

</style>
