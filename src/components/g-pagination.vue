<!--
 * @Author: your name
 * @Date: 2022-04-08 14:21:24
 * @LastEditTime: 2022-05-07 13:49:00
 * @LastEditors: zuochunrui zuochunrui@quandashi.com
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \brand-source-web\src\components\g-pagination.vue
-->
<template>
  <div class="g-pagination">
    <el-pagination
      :current-page="queryParams.pageNo"
      :page-sizes="userPageSizes"
      :page-size="queryParams.pageSize"
      :layout="userLayout"
      :total="queryParams.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      @prev-click="handlePreClick"
      @next-click="handleNextClick"
    >
      <span key="1" style="font-weight: normal;margin-left: 20px;">共{{ queryParams.allTotal || queryParams.total }}条，可查看 {{ queryParams.maxTotal }} 条</span>
    </el-pagination>
  </div>
</template>

<script>
/**
 * 分页组件，这里注释不做过多赘述，对标element-ui的分页组件
 */
export default {
  props: {
    // 用户自定义layout
    userLayout: {
      type: String,
      default: "sizes,prev,pager,next,jumper,total"
    },
    // 用户自定义pagesizes
    // eslint-disable-next-line vue/require-default-prop
    userPageSizes: {
      type: Array,
      default: ()=>{
        return [20, 50, 100, 300, 500, 1000]
      }
    },
    queryParams: {
      type: Object,
      default: ()=>{
        return {
          pageNo: 1,
          pageSize: 20,
          total: 0,
          maxTotal: 0,
          allTotal: 0,
          changeType: '',
        }
      }
    }
  },
  data() {
    return {
    }
  },
  computed: {
    
  },
  methods: {
    // 每页条数
    handleSizeChange(val) {
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.pageSize = val
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.changeType = 'pageSize'
      this.$emit('handlePaginationChange', this.queryParams);
    },
    // 当前页
    handleCurrentChange(val) {
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.pageNo = val
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.changeType = 'pageNo'
      this.$emit('handlePaginationChange', this.queryParams);
    },
    handlePreClick(val) {
      if(this.queryParams.pageNo === 1){return}
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.pageNo = val;
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.changeType = 'pageNo'
      this.$emit('handlePaginationChange', this.queryParams);
    },
    handleNextClick(val) {
      let maxPageNum = Math.ceil(this.queryParams.total / this.queryParams.pageSize);
      if(this.queryParams.pageNo === maxPageNum){return}
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.pageNo = val;
      // eslint-disable-next-line vue/no-mutating-props
      this.queryParams.changeType = 'pageNo'
      this.$emit('handlePaginationChange', this.queryParams);
    }
  }
}
</script>

<style lang="scss" scoped>
  .g-pagination {
    margin-top: 5px;
  }
</style>