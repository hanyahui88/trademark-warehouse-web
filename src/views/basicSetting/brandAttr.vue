<template>
  <div v-loading="belongLabelLoading" class="brandAttr">
    <el-button class="tableAdd" type="primary" @click="edit">
      <img src="@/assets/images/common/addA.png" alt="" />
      添加
    </el-button>
    <el-table class="tableInfo" :data="tableData" height="calc(100% - 30px)">
      <el-table-column prop="idNum" label="编码" width="180"></el-table-column>
      <el-table-column prop="name" label="名称"></el-table-column>
      <el-table-column prop="createTime" label="创建时间"></el-table-column>
      <el-table-column prop="status">
        <template slot="header">
          展示状态
          <el-tooltip class="item" effect="light" content="" placement="bottom">
            <i class="el-icon-warning-outline"></i>
            <div slot="content">
              <div class="brandProcess" style="color: #666666;line-height: 18px;">
                <p>展示状态决定分类是否在下拉列表中展示，已</p>
                <p>隐藏的分类不在下拉列表中展示，但隐藏分类并</p>
                <p>不影响历史数据中该分类数据的展示。</p>
              </div>
            </div>
          </el-tooltip>
        </template>
        <template slot-scope="scope">
          <div v-if="scope.row.status == '1'" class="showStatus show" @click="hide(scope.row)">
            <img src="@/assets/images/common/open.png" alt="" />
            展示中
          </div>
          <div v-if="scope.row.status == '0'" class="showStatus hide" @click="show(scope.row)">
            <img src="@/assets/images/common/close.png" alt="" />
            已隐藏
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="address" label="操作" width="120">
        <template slot-scope="scope">
          <el-button style="padding-right: 60px;" type="text" size="small" @click="edit(scope.row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- dialog -->
    <!-- 编辑商标属性 -->
    <el-dialog :title="editFlag ?'编辑商标属性': '添加商标属性'" :visible.sync="editBrandAttrFlag" width="30%"
      :before-close="editBrandAttrClose">
      <div>
        <el-form label-position="left" ref="form" :model="editBrandAttrForm" label-width="100px">
          <el-form-item label="名称：" prop="name" :rules="[
            { required: true, message: '商标属性名称不能为空', trigger: 'blur' },
          ]">
            <el-input v-model="editBrandAttrForm.name" placeholder="请输入15字以内" maxlength="15" show-word-limit></el-input>
          </el-form-item>
          <el-form-item v-if="!editFlag" class="addMargin" label="展示状态：">
            <el-select v-model="editBrandAttrForm.status" placeholder="请选择">
              <el-option label="展示" value="1"></el-option>
              <el-option label="隐藏" value="0"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" v-preventReClick="2000" @click="saveBaseAttr('form')">确 认</el-button>
      </span>
    </el-dialog>
    <!-- 展示/隐藏 -->
    <el-dialog :visible.sync="showOrHideFlag" width="380px" center :show-close="false" class="confirmDialog">
      <div class="content-wrapper">
        <img src="@/assets/images/common/warning.png" alt="" />
        <div>
          <div class="title">{{ showOrHideForm.title }}</div>
          <div class="text">{{ showOrHideForm.info }}</div>
        </div>
      </div>
      <div class="btn-wrapper">
        <div class="btn cancel" @click="showOrHideFlag = false">取 消</div>
        <div class="btn" @click="showOrHideBaseAttr()">确 认</div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getBaseAttrList,
    saveBaseAttr,
    showOrHideBaseAttr
  } from '@/apis/basicSetting/basicSetting';
  export default {
    name: '',
    components: {},
    data() {
      return {
        belongLabelLoading: false,
        addTypeFlag: false,
        editBrandAttrFlag: false,
        showOrHideFlag: false,
        showOrHideForm: {
          title: '',
          info: '',
        },
        agencyId: '',
        editFlag: false,
        editBrandAttrForm: {
          name: '',
          status: '1'
        },
        tableData: [],
        baseAttr: {
          idStr: '',
          status: '1'
        },
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {
      this.agencyId = this.$route.query.id || 15308
      this.getBaseAttrList()
    },
    methods: {
      async getBaseAttrList() {
        this.belongLabelLoading = true;
        await getBaseAttrList({
          pageNo: 1,
          pageSize: 500,
        }).then(res => {
          let num = 1
          res.data.records.forEach(element => {
            element['idNum'] = num++
          });
          this.tableData = res.data.records
          this.belongLabelLoading = false;
        })
      },
      async saveBaseAttr(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            this.belongLabelLoading = true;
            let params = {
              name: this.editBrandAttrForm.name,
              status: this.editBrandAttrForm.status,
            }
            if (this.editBrandAttrForm.idStr) {
              params['idStr'] = this.editBrandAttrForm.idStr
            }
            await saveBaseAttr(params).then(res => {
              if (res.code === '00000') {
                this.$message.success('保存成功');
              }
              this.editBrandAttrFlag = false
              this.getBaseAttrList()
              this.belongLabelLoading = false;
              this.editBrandAttrForm = {
                name: '',
                status: '1'
              }
            })
          } else {
            return false;
          }
        });
      },
      async showOrHideBaseAttr() {
        this.belongLabelLoading = true;
        await showOrHideBaseAttr({
          idStr: this.baseAttr.idStr,
          status: this.baseAttr.status,
        }).then(res => {
          if (res.code === '00000') {
            this.$message.success("修改成功");
          }
          this.showOrHideFlag = false
          this.getBaseAttrList()
          this.belongLabelLoading = false;
        })
      },
      async editBrandAttrClose() {
        this.editBrandAttrFlag = false
        this.$refs['form'].clearValidate();
        this.editBrandAttrForm = {
          name: '',
          status: '1',
          idStr: ''
        }
      },
      tableAdd() {
        this.addTypeFlag = true
      },
      edit(item) {
        this.editBrandAttrFlag = true
        if (item.name) {
          this.editFlag = true
          this.editBrandAttrForm = {
            name: item.name,
            status: item.status,
            idStr: item.idStr
          }
        } else {
          this.editFlag = false
        }
      },
      hide(item) {
        this.showOrHideFlag = true
        this.showOrHideForm = {
          title: '隐藏商标属性',
          info: `此操作将隐藏当前属性，确认隐藏？
            分类隐藏后将不在下拉列表中展示，并不影响历史数据。`
        }
        this.baseAttr = {
          idStr: item.idStr,
          status: '0'
        }
      },
      show(item) {
        this.showOrHideFlag = true
        this.showOrHideForm = {
          title: '展示商标属性',
          info: `此操作将展示当前属性，确认展示？`
        }
        this.baseAttr = {
          idStr: item.idStr,
          status: '1'
        }
      },
    },
  }
</script>

<style lang='scss' scoped>
  @import '@/assets/scss/elementSelf.scss';

  .brandAttr {
    height: calc(100% - 20px);
    display: inline-block;
    width: 100%;

    .tableAdd {
      float: right;

      img {
        width: 12px;
        height: 12px;
        position: relative;
        top: 1px;
      }
    }

    .tableInfo {
      padding-top: 10px;

      .showStatus {
        cursor: pointer;

        img {
          width: 30px;
          height: 16px;
          position: relative;
          top: 4px;
          margin-right: 6px;
        }
      }

      .show {
        color: #22CC88;
        font-size: 12px;
        line-height: 18px;
      }

      .hide {
        color: #666666;
        font-size: 12px;
        line-height: 18px;
      }
    }
  }

  .el-select {
    width: 100%;
  }

  ::v-deep .el-table {
    width: 100%;

    .el-table__header-wrapper table,
    .el-table__body-wrapper table {
      width: 100% !important;
    }

    .el-table__body,
    .el-table__footer,
    .el-table__header {
      table-layout: auto;
    }
  }

  ::v-deep .addMargin .el-form-item__label {
    padding-left: 10px;
  }
</style>