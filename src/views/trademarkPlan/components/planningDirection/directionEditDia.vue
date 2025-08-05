<template>
  <el-dialog
    v-loading="loading"
    :title="dialogTitle"
    :visible.sync="dialogVisible"
    width="680px"
    top="10vh"
    :show-close="true"
    :append-to-body="false"
    :close-on-click-modal="false"
    class="dialogWrapper"
    @close="handleCloseDialog"
  >
    <el-form
      :model="form"
      :rules="rules"
      ref="directionForm"
      label-width="80px"
      label-position="right"
      size="small"
    >
      <!-- 产品服务 -->
      <el-form-item label="产品服务" prop="name">
        <el-input
          v-model="form.name"
          placeholder="请输入,20字以内..."
          size="small"
          maxlength="20"
        ></el-input>
      </el-form-item>

      <!-- 商标类别 -->
      <el-form-item label="商标类别" prop="intClsList">
        <el-select
          v-model="form.intClsList"
          multiple
          filterable
          collapse-tags
          placeholder="请选择商标类别"
          size="small"
        >
          <el-option
            v-for="item in categoryOptions"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue"
          >
          </el-option>
        </el-select>
      </el-form-item>

      <!-- 方向要求 -->
      <el-form-item label="方向要求" prop="demand">
        <el-input
          v-model="form.demand"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>

      <el-form-item label="方向风格" prop="style">
        <el-input
          v-model="form.style"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>

      <el-form-item label="关键字词" prop="keywords">
        <el-input
          v-model="form.keywords"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>
      <el-form-item label="参考案例" prop="referenceCases">
        <el-input
          v-model="form.referenceCases"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>
      <el-form-item label="所属端口" prop="belongPort">
        <!-- <el-input
          v-model="form.belongPort"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input> -->
        <el-select size="small" v-model="form.belongPort" style="width: 100%;" filterable placeholder="请选择">
          <el-option
            v-for="item in belongPortList"
            :key="item.name"
            :label="item.name"
            :value="item.name">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="需求数量" prop="demandQuantity">
        <el-input
          v-model="form.demandQuantity"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>
      <el-form-item label="来源" prop="source">
        <el-input
          v-model="form.source"
          placeholder="请输入,50字以内..."
          size="small"
          maxlength="50"
        ></el-input>
      </el-form-item>

      <!-- 备注 - 富文本 -->
      <el-form-item label="备注">
        <div class="editor-container">
          <el-input
            type="textarea"
            :rows="3"
            placeholder="请输入备注"
            v-model="form.remark"
            size="small"
            resize="none"
          >
          </el-input>
        </div>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="handleCloseDialog">取 消</el-button>
      <el-button type="primary" v-preventReClick="2000" @click="submitForm" :loading="loading">{{
        isEdit ? "更 新" : "提 交"
      }}</el-button>
    </span>
  </el-dialog>
</template>
<script>
import { createPlanningDirection, updatePlanningDirection, getPlanningDirectionById } from "@/apis/trademarkPlan/trademarkPlan";
import { sysDict } from '@/apis/common/common';
import { getBaseWarehouseList } from '@/apis/basicSetting/basicSetting';
export default {
  name: "TrademarkDialog",
  props: {
    showVisible: {
      type: Boolean,
      default: false,
    },
    editId: {
      type: [Number, String],
      default: null,
    },
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      form: {
        name: "",
        intClsList: [],
        demand: "",
        style: "",
        keywords: "",
        referenceCases: "",
        belongPort: "",
        demandQuantity: "",
        source: "",
        remark: "",
      },
      categoryOptions: [],
      belongPortList: [],
      rules: {
        name: [
          { required: true, message: "请输入产品服务", trigger: "blur" },
        ],
        intClsList: [
          { required: true, message: "请选择商标类别", trigger: "change" },
          {
            type: "array",
            min: 1,
            message: "请至少选择一个商标类别",
            trigger: "change",
          },
        ],
        demand: [
          { required: true, message: "请输入方向要求", trigger: "blur" },
        ],
        keywords: [
          { required: true, message: "请输入关键字词", trigger: "blur" },
        ],
        belongPort: [
          { required: true, message: "请输入所属端口", trigger: "blur" },
        ],
      },
    }
  },
  computed: {
    isEdit() {
      return !!this.editId
    },
    dialogTitle() {
      return this.isEdit ? "编辑策划方向" : "新增策划方向"
    },
  },
  watch: {
    showVisible(newVal) {
      this.dialogVisible = newVal
      if (newVal && this.editId) {
        this.getNiceTypeOpts()
        this.getAllBaseWarehouseList()
        this.getDirectionDetail()
      } else if (newVal) {
        this.getNiceTypeOpts()
        this.getAllBaseWarehouseList()
        this.resetForm()
      }
    },
  },
  methods: {
    async getNiceTypeOpts(){
      let res = await sysDict({ dictType: "BRAND_CLASS" })
      if(res.code == '00000'){
        this.categoryOptions = res.data
      }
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
    // 关闭弹窗
    handleCloseDialog() {
      this.$refs.directionForm.resetFields()
      this.$emit('closeDialog');
    },

    // 重置表单
    resetForm() {
      this.$nextTick(() => {
        if (this.$refs.directionForm) {
          this.$refs.directionForm.resetFields()
        }
      })
      this.form = {
        name: "",
        intClsList: [],
        demand: "",
        style: "",
        keywords: "",
        referenceCases: "",
        belongPort: "无",
        demandQuantity: "",
        source: "",
        remark: "",
      }
    },

    // 获取商标信息（编辑模式）
    async getDirectionDetail() {
      if (!this.editId) return;

      this.loading = true
      let res = await getPlanningDirectionById({idStr:this.editId});
      this.loading = false
      if(res.code == '00000'){
        let mockData = {
          name: res.data.name,
          intClsList: res.data.intClsList.map(item=>String(item)),
          demand: res.data.demand,
          style: res.data.style,
          keywords: res.data.keywords,
          referenceCases: res.data.referenceCases,
          belongPort: res.data.belongPort,
          demandQuantity: res.data.demandQuantity,
          source: res.data.source,
          remark: res.data.remark,
        }
        this.form = { ...mockData }
      } 
    },

    // 提交表单
    submitForm() {
      this.$refs.directionForm.validate((valid) => {
        if (!valid) {
          this.$message.error("请完善必填信息")
          return
        }

        this.loading = true

        // 构建提交的数据
        const submitData = {
          ...this.form,
        }

        if (this.isEdit) {
          submitData.idStr = this.editId
        }

        let method = this.isEdit ? updatePlanningDirection : createPlanningDirection
        method(submitData).then(
          (res) => {
            this.loading = false
            if (res.code == "00000") {
              this.$message.success("操作成功")
              this.handleCloseDialog()
              this.$emit("updateSuccess")
            }
          }
        )
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.editor-container {
  width: 100%;
}
.dialogWrapper {
  color: #222;
  font-family: MicrosoftYaHei !important;
  ::v-deep .el-dialog__title {
    font-weight: bold;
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
  ::v-deep .el-dialog__body {
    padding: 24px;
  }
  ::v-deep .el-select{
    width: 100%;
  }
  .el-form-item--small.el-form-item:last-child{
    margin-bottom: 0 !important;
  }
}
</style>
