<template>
  <el-dialog v-loading="loading" v-dialogDrag :visible.sync="showRemark" width="660px" top="10vh"
    title="批量导出配置" :show-close="true" :append-to-body="false"
    :close-on-click-modal="false" class="dialogWrapper" @close="handleCloseDialog">
    <div class="dialogContent">
      <div class="content">
        <div class="content-item content-left">
          <div class="con-tit">
            <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" class="ca" @change="handleCheckAllChange">所有字段</el-checkbox>
          </div>
          <div class="content-list">
            <el-checkbox-group v-model="checkedArr" class="checkboxWrapper" @change="handleCheckedChange">
              <el-checkbox v-for="fieldItem in allFieldList" :label="fieldItem.field" class="checkItem" :key="fieldItem.field">{{fieldItem.fieldName}}</el-checkbox>
            </el-checkbox-group>
          </div>
        </div>
        <div class="content-item content-right">
          <div class="con-tit">
            <span>已选字段</span>
            <span class="del" @click="delAll"><img src="@/assets/images/trademarkWarehouse/icon-shanchu.png" alt="" /> 清空</span>
          </div>
          <div class="content-list">
            <div class="list-wra">
              <draggable v-model="checkedList" @end="endEvent" v-bind="dragOptions">
                  <div class="lineItem" v-for="(ci,index) in checkedList" :key="index" @click="delSingle(ci.field, index)">
                    <span class="moveTit"><img src="@/assets/images/trademarkWarehouse/icon-move.png" alt="" /> {{ ci.fieldName }}</span>
                    <img class="sDel" src="@/assets/images/trademarkWarehouse/icon-del-g.png" alt="" />
                  </div>
              </draggable>
              <!-- <div class="lineItem" v-for="(ci,index) in checkedList" :key="index" @click="delSingle(ci.field, index)">
                <span class="moveTit"><img src="@/assets/images/trademarkWarehouse/icon-move.png" alt="" /> {{ ci.fieldName }}</span>
                <img class="sDel" src="@/assets/images/trademarkWarehouse/icon-del-g.png" alt="" />
              </div> -->
            </div>
          </div>
        </div>
      </div>
      <div class="sortWra">
        <div class="label">排序规则</div>
        <el-cascader
          class="sortCascader"
          v-model="sortArr"
          :options="sortList"
          size="small"
          @change="handleChange">
        </el-cascader>
      </div>
      <div class="tips">
        <p>注：</p>
        <p>当前支持有图片最大导出1000条，无图片最大导出5000条；</p>
        <p>点击”确认“，系统会自动生成导出记录，稍后请在导出记录中查看...</p>
      </div>
      <div class="footer">
        <el-button class="btn" size="small" type="plain" @click="handleCloseDialog()">取消</el-button>
        <el-button class="btn" size="small" type="primary" v-preventReClick="2000" @click="handleSubmit()">确认</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import draggable from 'vuedraggable';
  import {
    exportWarehouse
  } from '@/apis/trademarkWarehouse/trademarkWarehouse';
  export default {
    props: {
      showVisible: {
        type: Boolean,
        default: false
      },
      idStrList: {
        type: Array,
        default: () => {
          return [];
        }
      },
    },
    components: {
      draggable
    },
    data() {
      return {
        loading: false,
        showRemark: false,
        allFieldList: [
          {fieldName: '商标类别',field: 'intClsName',},
          {fieldName: '申请号',field: 'regNo',},
          {fieldName: '商标形式',field: 'structName',},
          {fieldName: '商标名称',field: 'tmName',},
          {fieldName: '图样效果图',field: 'brandDrawImage',},
          {fieldName: '法律状态',field: 'statusName',},
          {fieldName: '销售状态',field: 'sellStatus',},
          {fieldName: '销售价格',field: 'sellPrice',},
          {fieldName: '挂售状态',field: 'saleStatusName',},
          {fieldName: '申请日期',field: 'appDate',},
          {fieldName: '初审日期',field: 'announcementDate',},
          {fieldName: '注册日期',field: 'regDate',},
          {fieldName: '上架日期',field: 'upDate',},
          {fieldName: '下架日期',field: 'downDate',},
          {fieldName: '成交日期',field: 'tradeDate',},
          {fieldName: '咨询次数',field: 'consultNum',},
          {fieldName: '品牌释义',field: 'brandDefinition',},
          {fieldName: '适用范围',field: 'scope',},
          {fieldName: '所属群组',field: 'goodCode',},
          {fieldName: '所属标签',field: 'labelNames',},
          {fieldName: '商标属性',field: 'attrName',},
          {fieldName: '所属仓库',field: 'storeName',},
          {fieldName: '申请人名',field: 'applicantName',},
          {fieldName: '来源方式',field: 'source',},
          {fieldName: '应用效果图',field: 'brandEffectImage',},
          {fieldName: '备注',field: 'remark',},
          {fieldName: '下架原因',field: 'downReason',},
          {fieldName: '效果图源文件',field: 'effectImageOriginal',},
          {fieldName: '商标图样源文件',field: 'drawImageOriginal',},
        ],
        checkedArr: [],
        checkedList: [],
        checkAll: false,
        isIndeterminate: false,

        dragOptions: {
          animation: 500,
          filter: '.disabled'
        },
        sortList: [
          {value: 'appDate', label: '申请日期', children: [{value: 1,label: '由近到远'},{value: 0,label: '由远到近'}]},
          {value: 'announcementDate', label: '初审日期', children: [{value: 1,label: '由近到远'},{value: 0,label: '由远到近'}]},
          {value: 'regDate', label: '注册日期', children: [{value: 1,label: '由近到远'},{value: 0,label: '由远到近'}]},
          {value: 'tradePrice', label: '成交价格', children: [{value: 1,label: '由低到高'},{value: 0,label: '由高到低'}]},
        ],
        sortArr: ['appDate', 1],
      }
    },
    watch: {
      showVisible(val) {
        this.showRemark = val;
        if(val){
          let storageExportFieldList = JSON.parse(localStorage.getItem('whExportFieldList_'+document.domain));
          let defaultExportFieldList = ['intClsName','regNo','tmName','brandDrawImage','sellPrice','brandDefinition','scope'];
          console.log(storageExportFieldList);
          if(!storageExportFieldList || storageExportFieldList.length === 0){
            this.checkedArr = defaultExportFieldList;
          } else {
            this.checkedArr = storageExportFieldList;
          }
          this.checkedList = this.allFieldList.filter(al => this.checkedArr.some(ca => ca === al['field']));
          this.isIndeterminate = this.checkedArr.length > 0 && this.checkedArr.length < this.allFieldList.length;
        }
      }
    },
    methods: {
      handleCheckAllChange(val) {
        this.checkedArr = val ? this.allFieldList.map(item=>item.field) : [];
        this.isIndeterminate = false;
        this.checkedList = val ? JSON.parse(JSON.stringify(this.allFieldList)) : [];
      },
      handleCheckedChange(value){
        let checkedCount = value.length;
        this.checkAll = checkedCount === this.allFieldList.length;
        this.isIndeterminate = checkedCount > 0 && checkedCount < this.allFieldList.length;
        this.checkedList = this.allFieldList.filter(al => this.checkedArr.some(ca => ca === al['field']));
      },
      delAll(){
        this.checkedArr = [];
        this.isIndeterminate = false;
        this.checkedList = [];
        this.checkAll = false;
      },
      delSingle(field,index){
        this.checkedList.splice(index, 1);
        this.checkedArr.splice(this.checkedArr.indexOf(field), 1);
        this.isIndeterminate = this.checkedArr.length > 0 && this.checkedArr.length < this.allFieldList.length;
        this.checkAll = this.checkedArr.length === this.allFieldList.length;
      },
      endEvent () {
        console.log(this.checkedList) // checkedList
      },
      handleChange(value) {
        console.log(value);
      },
      hasBrandDrawImageInField(array, fieldName, value) {
        return array.some(obj => {
          return obj.hasOwnProperty(fieldName) && typeof obj[fieldName] === 'string' && obj[fieldName] == value;
        });
      },
      handleSubmit() {
        var that = this;
        if (this.checkedList.length == 0) {
          this.$message.warning('请选择要导出的字段')
          return
        }
        console.log(this.checkedList);
        if(this.hasBrandDrawImageInField(this.checkedList, 'field', 'brandDrawImage') && this.idStrList.length > 1000){
          this.$message.warning('当前选择数据过多，无法下载图样效果图数据。若要下载图样效果图数据，请选择1000条以内数据')
          return
        }
        this.loading = true;
        let exportArr = [];
        exportArr = this.checkedList.map(item => item.field);
        exportWarehouse({idStrList: this.idStrList, fieldList: this.checkedList, fieldSort: this.sortArr[0], sort: this.sortArr[1]}).then(res=>{
          this.loading = false;
          if(res.code == '00000'){
            localStorage.setItem('whExportFieldList_'+document.domain, JSON.stringify(exportArr));
            this.$message.success('导出成功，请在导出记录中下载...')
            that.handleCloseDialog(1);
            // if(res.data){
            //   let url = `https://qianfan-file.oss-cn-guangzhou.aliyuncs.com/${res.data}`
            //   // 创建一个隐藏的<a>标签
            //   var link = document.createElement('a');
            //   link.style.display = 'none';
            //   document.body.appendChild(link);

            //   // 设置链接的下载地址
            //   link.href = url;

            //   // 指定下载文件的名称
            //   // link.download = 'filename';

            //   // 模拟用户点击链接来触发下载
            //   link.click();

            //   // 移除<a>标签
            //   document.body.removeChild(link);
            //   that.$nextTick(()=>{
            //     this.$message.success('导出成功，请查看浏览器下载内容');
            //     that.handleCloseDialog();
            //   })
            // }
          }
        })
      },
      // 关闭弹窗
      handleCloseDialog(type=0) {
        this.checkedArr = [];
        this.checkedList = [];
        this.checkAll = false;
        this.isIndeterminate = false;
        this.sortArr = ['appDate', 1];
        this.$emit('closeDialog',type);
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
      padding-top: 15px;
    }
    .content{
      display: flex;
      .content-item{
        flex: 1;
        .con-tit{
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 40px;
          background: #F7F7F8;
          border: 1px solid #E4E4E4;
          font-size: 13px;
          font-family: MicrosoftYaHei, MicrosoftYaHei;
          font-weight: bold;
          color: #222222;
          padding: 0 20px;
          box-sizing: border-box;
          .ca{
            font-size: 13px;
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            color: #222222;
          }
          .del{
            display: flex;
            align-items: center;
            font-size: 12px;
            font-family: MicrosoftYaHei;
            color: #FF6655;
            cursor: pointer;
            img{
              width: 12px;
              height: 12px;
              margin-right: 3px;
            }
          }
        }
        .content-list{
          height: 402px;
          background: #FFFFFF;
          border: 1px solid #E4E4E4;
          border-top: none;
          box-sizing: border-box;
          width: 100%;
          .checkboxWrapper{
            width: 100%;
            height: 400px;
            overflow: auto;
            &::-webkit-scrollbar {
              width: 5px;
              height: 5px;
            }
            &::-webkit-scrollbar-thumb {
              background-color: #E5E5E5;
              border-radius: 5px;
            }
            &::-webkit-scrollbar-track {
              background-color: #fefefe;
            }
            .checkItem{
              display: block;
              padding: 0 20px;
              box-sizing: border-box;
              height: 34px;
              line-height: 34px;
              background: #fff;
            }
          }
          .list-wra{
            width: 100%;
            height: 400px;
            overflow: auto;
            &::-webkit-scrollbar {
              width: 5px;
              height: 5px;
            }
            &::-webkit-scrollbar-thumb {
              background-color: #E5E5E5;
              border-radius: 5px;
            }
            &::-webkit-scrollbar-track {
              background-color: #fefefe;
            }
            .lineItem{
              padding: 0 20px;
              box-sizing: border-box;
              height: 34px;
              line-height: 34px;
              background: #fff;
              border-radius: 2px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              &:hover{
                background: #F8F9FA;
              }
              .moveTit{
                font-size: 13px;
                font-family: MicrosoftYaHei;
                color: #333333;
                display: flex;
                align-items: center;
                cursor: pointer;
                img{
                  width: 12px;
                  height: 12px;
                  margin-right: 3px;
                }
              }
              .sDel{
                width: 12px;
                height: 12px;
                cursor: pointer;
              }
            }
          }
        }
      }
    }
    .sortWra{
      display: flex;
      align-items: center;
      margin-top: 20px;
      .label{
        font-size: 13px;
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: bold;
        color: #222222;
        margin-right: 20px;
      }
      .sortCascader{
        ::v-deep .el-input__suffix{
          top: 12px;
        }
      }
    }
    .tips{
      margin-top: 10px;
      p{
        line-height: 20px;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #999999;
      }
    }
    .footer {
      text-align: right;
      margin-top: 50px;
      .btn {
        width: 120px;
        font-size: 14px;
      }
    }
  }
</style>