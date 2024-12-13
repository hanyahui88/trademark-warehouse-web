<template>
  <div v-loading="homeLoading" id="customerMag">
    <div
      style="display: inline-block;box-sizing: border-box;padding: 10px 40px;background-color: #fff;width: 100%;box-shadow: 0 2px 8px -4px rgba(12, 27, 50, 0.1);">
      <div class="top-section">
        <div class="input-wrapper">
          <el-input @change="getSaleCustomerPage" class="name" size="small" placeholder="公司名称/地址/联系人等信息查询"
            v-model="input1" @keyup.enter.native="getSaleCustomerPage">
            <i slot="suffix" class="search" @click="getSaleCustomerPage"></i>
          </el-input>
          <div class="prependSelect">
            <span class="label minLabel">标签</span>
            <el-input v-model="input2" @change="getSaleCustomerPage" @keyup.enter.native="getSaleCustomerPage"
              placeholder="查空标签输入--" class="selectWra input2"></el-input>
          </div>
          <div class="prependSelect">
            <span class="label">客户类型</span>
            <el-select @change="getSaleCustomerPage" v-model="customerType" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="知产同行" value="1"></el-option>
              <el-option label="终端客户" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">合作等级</span>
            <el-select @change="getSaleCustomerPage" v-model="level" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="S级" value="S"></el-option>
              <el-option label="A级" value="A"></el-option>
              <el-option label="B级" value="B"></el-option>
              <el-option label="C级" value="C"></el-option>
              <el-option label="D级" value="D"></el-option>
              <el-option label="E级" value="E"></el-option>
              <el-option label="未标记" value="--"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">客户性质</span>
            <el-select @change="getSaleCustomerPage" v-model="nature" placeholder="请选择" size="small" class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="企业" value="1"></el-option>
              <el-option label="个人" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">成交状态</span>
            <el-select @change="getSaleCustomerPage" v-model="tradeType" placeholder="请选择" size="small"
              class="selectWra">
              <el-option label="全部" value=""></el-option>
              <el-option label="已成交" value="1"></el-option>
              <el-option label="未成交" value="2"></el-option>
            </el-select>
          </div>
          <div class="prependSelect">
            <span class="label">跟进人</span>
            <el-popover width="200" v-model="tooltipVisible" v-loading="homeLoading" @hide="tooltipVisibleHide">
              <span class="followUpPersonInp">
                <el-input placeholder="输部门/人名快速检索..." class="followUpPersonC" @input="getList" v-model="brandSearchInfo"
                  style="font-size: 12px;" suffix-icon="el-icon-search"></el-input>
              </span>
              <div class="diyMulPopoverWrapper">
                <div v-if="salesmanList.length > 0 && diyMulConKey" class="diyMulCon">
                  <div v-for="(mul) in salesmanList" :key="mul.dictValue" class="mulDictLabel"
                    :class="{ 'mul_active': (mul.active && mul.active == true)}" @click="toggleActive(mul)">
                    {{mul.dictLabel}}</div>
                </div>
                <div v-else class="diyMulCon">
                  <div class="nd">暂无数据</div>
                </div>
                <div class="footer">
                  <span class="resetBtn" @click="hideDiyFilterPop()">重置</span>
                  <span class="confirmBtn" @click="confirmDiyMulPop()">确认</span>
                </div>
              </div>
              <el-input slot="reference" clearable @clear="hideDiyFilterPop" v-model="followUpPerson"
                @input="followUpPersonChage" class="name followUpPerson" size="small" placeholder="全部"></el-input>
            </el-popover>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <span style="display: inline-block;width: 100%;box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);height: 100%;">
        <div class="table-wrapper">
          <div class="right-btn">
            <el-button type="primary" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_add')"
              @click="edit(false)"><i class="addA"></i> 新增</el-button>
          </div>
          <el-table tooltip-effect="light" :data="tableData" style="width: 100%;" height="calc(100% - 32px)"
            empty-text="暂无信息">
            <el-table-column label="公司名称" width="200" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div class="applicantBox">
                  <div class="companyNameTag"
                    :class="scope.row.type == '1'?'companyNameTag-company':'companyNameTag-person'">
                    {{ scope.row.type == '1' ? '企业' : '个人'}}</div>
                  <div class="companyName">{{ scope.row.name }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="标签" width="120" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div v-if="scope.row.label" class="Tag">{{ scope.row.label }}</div>
                <div v-else>--</div>
              </template>
            </el-table-column>
            <el-table-column label="类型" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.customerType?customerTypeMap[scope.row.customerType]:'--' }}
              </template>
            </el-table-column>
            <el-table-column label="合作等级" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.level?scope.row.level+'级':'--' }}
              </template>
            </el-table-column>
            <el-table-column label="合作折扣" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <div
                  style="width: calc(100% - 20px);display: inline-block;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;vertical-align: middle;">
                  {{ scope.row.discount?Number(scope.row.discount).toFixed(1):'--' }}</div>
                <el-tooltip class="item" effect="light" placement="top">
                  <div slot="content">
                    <div>{{scope.row.discountRemark}}</div>
                  </div>
                  <img src="@/assets/images/common/icon-warning01.png" alt="" v-if="scope.row.discountRemark.length>0"
                    style="display: inline-block;width: 14px;height: 14px;vertical-align: middle;margin-left: 5px;" />
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="成交状态" width="100" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <span
                  :style="{'color':scope.row.tradeType==1?'#333':'#999'}">{{ scope.row.tradeType?tradeTypeMap[scope.row.tradeType]:'--' }}</span>
              </template>
            </el-table-column>
            <el-table-column label="地址" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                {{ scope.row.address }}
              </template>
            </el-table-column>
            <el-table-column label="税号" :show-overflow-tooltip="true" width="200">
              <template slot-scope="scope">
                <div class="custom-div nowrap">{{ scope.row.idNumber }}</div>
              </template>
            </el-table-column>
            <el-table-column width="280">
              <template slot="header">
                联系人/跟进人（保护期剩余）
                <el-tooltip class="item" effect="light" placement="top">
                  <div style="width: 200px;line-height: 18px;" slot="content">
                    指客户最近1次成交日期距离客户保护期90天剩余天数，当剩余天数小于0时，将自动解除跟进人关系。</div>
                  <img src="@/assets/images/common/icon-warning01.png" alt=""
                    style="display: inline-block;width: 14px;height: 14px;vertical-align: middle;margin-left: 5px;cursor: pointer;" />
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <div v-for="(item, index) in scope.row.customerContactList" :key="index">
                  <el-tooltip class="item" effect="light" placement="right">
                    <div slot="content">
                      <div class="contactsInfo">
                        <div class="infoLine">
                          <div class="contactsInfo-title">联系人：</div>
                          <div class="contactsInfo-content">
                            {{ item.contactName }}
                          </div>
                        </div>
                        <div class="infoLine">
                          <div class="contactsInfo-title">电话：</div>
                          <div class="contactsInfo-content">{{ item.contactPhone }}</div>
                        </div>
                        <div class="infoLine">
                          <div class="contactsInfo-title">邮箱：</div>
                          <div class="contactsInfo-content">{{ item.email }}</div>
                        </div>
                      </div>
                    </div>
                    <div class="custom-div"
                      style="display: inline-block;vertical-align: middle;text-decoration: underline;cursor: pointer;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">
                      {{ item.contactName||'--' }}
                    </div>
                  </el-tooltip>
                  <div style="display: inline-block;vertical-align: middle;" v-if="item.followName">
                    {{ item.followName?'/'+item.followName:'--' }}
                    <span :style="{color: (item.surplusDay<7 && item.isRelateOrder)?'#F56C6C':'#333'}">
                      {{ item.isRelateOrder?'（'+item.surplusDay+'天）':'（--）' }}
                    </span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作" v-if="hasUpdateAndSetLevelPermissions" width="120px">
              <template slot-scope="scope">
                <div class="edit" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_update')"
                  @click="edit(scope.row)">编辑</div>
                <div class="edit" v-if="rolePermissionList.some(obj => obj.code == 'brand_sell_customer_set_level')"
                  @click="setLevel(scope.row)">设置等级</div>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="pagination">
          <g-pagination :query-params="labelPagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
        </div>
      </span>
    </div>
    <el-dialog class="customerWindow" :visible.sync="customerWindowShow" width="1000px" height="562px"
      :title="dialogTitle" :show-close="true" :append-to-body="false" :close-on-click-modal="true" top="5vh">
      <customer-window v-if="customerWindowShow" :checkRow="checkRow" @closeDialog="closeDialog"></customer-window>
    </el-dialog>
    <el-dialog class="custLeveDiscountWindow" :visible.sync="custLeveDiscountWindowShow" width="420px" height="286px"
      title="客户等级与折扣" :show-close="true" :append-to-body="false" :close-on-click-modal="true" top="25vh">
      <div>
        <el-form ref="custLeveDiscountForm" class="custLeveDiscountForm" :model="custLeveDiscountForm" :rules="rules"
          label-width="80px">
          <el-form-item label="合作等级" required prop="level">
            <el-select v-model="custLeveDiscountForm.level" @change="levelChange(custLeveDiscountForm)"
              placeholder="请选择合作等级">
              <el-option label="请选择..." value=""></el-option>
              <el-option label="S级" value="S"></el-option>
              <el-option label="A级" value="A"></el-option>
              <el-option label="B级" value="B"></el-option>
              <el-option label="C级" value="C"></el-option>
              <el-option label="D级" value="D"></el-option>
              <el-option label="E级" value="E"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="合作折扣">
            <el-input class="discount" v-model="custLeveDiscountForm.discount" :disabled="!customDiscountFlag"
              @input="handleOfferPriceByDiscount(custLeveDiscountForm)">
            </el-input>
            <span class="discountUnit">折</span>
            <el-checkbox v-model="customDiscountFlag">自定义折扣</el-checkbox>
          </el-form-item>
          <el-form-item label="" v-if="customDiscountFlag">
            <el-input class="discountRemark" placeholder="补充自定义折扣说明" v-model="custLeveDiscountForm.remark"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div class="section bottom">
        <el-button class="cancel" @click="CLDWindowClose">取消</el-button>
        <el-button type="primary" @click="CLDSave" :disabled="CLDIsDisabled">保存设置</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import GPagination from '@/components/g-pagination';
  import base from '@/utils/js/base';
  import customerWindow from './customerWindow.vue';
  import {
    getSaleCustomerPageList,
    addSaleCustomerLevel,
    getSaleCustomerLevel,
    getDataPermissionUserList
  } from '@/apis/trademarkSales/consultMag';
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        input1: '',
        input2: '',
        nature: "",
        customerWindowShow: false,
        custLeveDiscountWindowShow: false,
        tableData: [],
        dialogTitle: '',
        checkRow: null,
        //跟进人
        selectedBrand: [],
        checkDisabledArr: [],
        selectBrandList: [],
        tooltipVisible: false,
        brandSearchInfo: '',
        labelPagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        homeLoading: true,
        customDiscountFlag: false,
        CLDIsDisabled: false,
        setLevelRow: null,
        salesmanList: [],
        salesmanListPro: [],
        toggleActiveCheckArr: [],
        toggleActiveCheckText: '',
        followUpPerson: '',
        diyMulConKey: 1,
        customerType: '',
        level: '',
        tradeType: '',
        custLeveDiscountForm: {
          level: '',
          discount: 0,
          remark: ''
        },
        rules: {
          level: [{
            required: true,
            message: '请选择合作等级',
            trigger: 'change'
          }],
        },
        customerTypeMap: {
          1: '知产同行',
          2: '终端客户',
        },
        tradeTypeMap: {
          1: '已成交',
          2: '未成交'
        },
      };
    },
    mounted() {
      this.getSaleCustomerPage()
      this.getsalesmanListPro()
    },
    components: {
      GPagination,
      customerWindow
    },
    watch: {
      customDiscountFlag(val) {
        if (!val) {
          if (this.custLeveDiscountForm.level == 'E') {
            this.custLeveDiscountForm.discount = 9
          } else if (this.custLeveDiscountForm.level == '') {
            this.custLeveDiscountForm.discount = 0
          } else {
            this.custLeveDiscountForm.discount = 8
          }
          this.custLeveDiscountForm.remark = ''
        }
      }
    },
    computed: {
      ...mapState('userInfo', {
        rolePermissionList: state => state.rolePermissionList,
        warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
      }),
      hasUpdateAndSetLevelPermissions() {
        return this.rolePermissionList.some(obj => obj.code === 'brand_sell_customer_update') ||
          this.rolePermissionList.some(obj => obj.code === 'brand_sell_customer_set_level');
      }
    },
    methods: {
      handlePaginationChange() {
        this.getSaleCustomerPage()
      },
      async getSaleCustomerPage() {
        this.homeLoading = true
        let phoneList = []
        this.toggleActiveCheckArr.forEach(element => {
          phoneList.push(element.phone)
        });

        this.tableData = [];
        await getSaleCustomerPageList({
          pageNo: this.labelPagination.pageNo,
          pageSize: this.labelPagination.pageSize,
          type: this.nature,
          vague: this.input1,
          roleCode: this.warehouseLoginInfoOffice.roleCode,
          customerType: this.customerType,
          tradeType: this.tradeType,
          level: this.level,
          tradeType: this.tradeType,
          label: this.input2,
          phoneList: phoneList
        }).then(res => {
          this.homeLoading = false
          if (res.code == '00000') {
            this.tableData = res.data.records;
            this.labelPagination.total = res.data.total
          }
        })
      },
      edit(row) {
        this.checkRow = null
        if (row) {
          this.dialogTitle = '编辑客户'
          this.checkRow = row
        } else {
          this.dialogTitle = '新增客户'
        }
        this.customerWindowShow = true;
      },
      setLevel(row) {
        this.setLevelRow = row
        this.custLeveDiscountWindowShow = true;
        if (true) {
          // if(hasLevel){
          this.getSaleCustomerLevel(row)
        }
      },
      CLDWindowClose() {
        this.custLeveDiscountWindowShow = false;
      },
      toggleActive(item, type) {
        if (this.toggleActiveCheckArr.length == 0) {
          this.toggleActiveCheckArr.push(item)
        } else {
          if (this.toggleActiveCheckArr.includes(item)) {
            this.toggleActiveCheckArr = this.toggleActiveCheckArr.filter(elem => elem.dictValue != item
              .dictValue)
          } else {
            this.toggleActiveCheckArr.push(item)
          }
        }
        this.toggleActiveCheckText = this.toggleActiveCheckArr.map(elem => elem.dictLabel).join(',')
        this.$set(item, 'active', !item.active);
        this.diyMulConKey++
      },
      getsalesmanListPro() {
        this.salesmanListPro = [];
        getDataPermissionUserList({
          userIdStr: this.warehouseLoginInfoOffice.userId,
          menuCode: 'brand_sell'
        }).then(res => {
          let arr = res.data && res.data.length > 0 ? res.data[0].userDtoList : [];
          arr.forEach(item => {
            item.dictValue = item.userIdStr;
            item.dictLabel = item.departmentName + '-' + item.name;
            if (item.userIdStr == this.warehouseLoginInfoOffice.userId) {
              item.dictLabel = item.departmentName + '-' + item.name + '(当前业务员)'
            }
          })
          this.salesmanListPro = arr;
          this.salesmanList = arr;
        })
      },
      async getSaleCustomerLevel(row) {
        await getSaleCustomerLevel({
          idStr: row.idStr
        }).then(res => {
          if (res.code == '00000') {
            this.custLeveDiscountForm = {
              level: res.data.level,
              discount: res.data.discount || 0,
              remark: res.data.discountRemark
            }
            this.customDiscountFlag = res.data.isSetDiscount == 1 ? true : false
          }
        });
      },
      CLDSave() {
        this.$refs['custLeveDiscountForm'].validate((valid) => {
          if (valid) {
            let params = {
              idStr: this.setLevelRow.idStr,
              level: this.custLeveDiscountForm.level,
              discount: this.custLeveDiscountForm.discount,
              isSetDiscount: this.customDiscountFlag ? 1 : 0,
              discountRemark: this.custLeveDiscountForm.remark,
              label: this.setLevelRow.label,
            }
            if (this.customDiscountFlag) {
              params['discountRemark'] == this.custLeveDiscountForm.remark
            } else {
              params['discountRemark'] == ''
            }
            addSaleCustomerLevel(params).then(res => {
              if (res.code == '00000') {
                this.getSaleCustomerPage()
                this.$message.success('操作成功');
                this.custLeveDiscountWindowShow = false;
              }
            });
          }
        });
      },
      closeDialog() {
        this.customerWindowShow = false;
        setTimeout(() => {
          this.getSaleCustomerPage()
        }, 500);
      },
      getAllNodeKeys(nodes) {
        let keys = [];
        nodes && nodes.length > 0 && nodes.forEach(node => {
          keys.push(node.idStr);
          if (node.children) {
            keys = keys.concat(this.getAllNodeKeys(node.children));
          }
        });
        return keys;
      },
      handleOfferPriceByDiscount(form) {
        form.discount = form.discount.toString().match(/^\d{0,9}(\.\d{0,1})?/)[0];
        if (form.discount > 10) {
          form.discount = 10.0;
        }
      },
      levelChange(form) {
        if (form.level == 'E') {
          form.discount = 9
        } else if (form.level == '') {
          form.discount = 0
        } else {
          form.discount = 8
        }
      },
      getList() {
        this.salesmanList = this.brandSearchInfo ? this.salesmanListPro.filter(item => item.dictLabel.includes(this
          .brandSearchInfo)) : this.salesmanListPro
      },
      hideDiyFilterPop() {
        this.toggleActiveCheckText = ''
        this.toggleActiveCheckArr = []
        this.followUpPerson = ''
        this.salesmanList.forEach(element => {
          element.active = false
        });
        this.handlePaginationChange()
      },
      confirmDiyMulPop() {
        this.followUpPerson = this.toggleActiveCheckText
        this.tooltipVisible = false
        this.handlePaginationChange()
      },
      followUpPersonChage() {
        this.followUpPerson = this.toggleActiveCheckText
      },
      tooltipVisibleHide() {
        this.salesmanList = this.salesmanListPro
        this.brandSearchInfo = ''
      }
    }
  };
</script>

<style lang="scss" scoped>
  #customerMag {
    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      background-color: #fafafa;

      ::v-deep .input-wrapper {
        display: flex;
        flex-wrap: wrap;
        width: 1000px;
        height: 66px;
        align-content: space-between;

        .name {
          height: 29px;
          width: 362px;

          .el-input__inner {
            box-sizing: border-box;
            padding: 5px;
            border: 1px solid #ccc;
            width: 355px;
            height: 29px;
            font-size: 12px;
            margin-right: 10px;
            padding-right: 30px;
          }

          .search {
            width: 30px;
            text-align: center;
            height: 28px;
            line-height: 28px;
            cursor: pointer;
            position: absolute;
            right: 5px;
            top: 0;
            cursor: pointer;
            background: url(@/assets/images/trademarkWarehouse/icon-search-active.png) no-repeat center;
            background-size: 16px;
          }
        }

        .followUpPerson {
          position: relative;
          top: -2px;

          &,
          .el-input__inner {
            width: 130px;
            height: 24px;
            border: none !important;
          }

          .el-input__icon {
            position: relative;
            top: -2px;
          }
        }

        .search-btn {
          background-color: #ff7200;
          color: #fff;
          padding: 5px;

          i {
            font-size: 16px;
          }
        }
      }

      ::v-deep .prependSelect {
        display: flex;
        margin-right: 6px;
        border: 1px solid #DDDDDD;
        border-radius: 2px;
        height: 27px;
        line-height: 26px;
        background: #fff;

        &:hover {
          border: 1px solid #ff7200;
        }

        .label {
          width: 50px;
          font-size: 12px;
          font-family: MicrosoftYaHei;
          font-weight: 400;
          color: #999999;
          padding: 0 8px;
          line-height: 28px;
        }

        .minLabel {
          width: 24px;
        }

        .input2 {
          width: 110px !important;
        }

        .selectWra {
          width: 90px;
          border: none !important;

          .el-input__inner {
            border: none !important;
            height: 26px;
            line-height: 28px;
            font-size: 12px !important;
            padding-left: 10px;
          }

          .el-select__caret {
            &::before {
              content: '';
            }

            background-image: url('@/assets/images/trademarkWarehouse/icon-zhengsanjiao.png');
            /* 替换为自定义图标的路径 */
            background-size: 10px;
            background-repeat: no-repeat;
            background-position: center;
          }
        }
      }
    }

    .bottom-section {
      height: calc(100vh - 154px);
      box-sizing: border-box;
      padding: 13px;

      .right-btn {
        text-align: right;

        button {
          background-color: #ff7200;
          font-size: 13px;
          color: #fff;
          width: 100px;
          height: 32px;
          padding: 8px;

          .addA {
            display: inline-block;
            width: 12px;
            height: 12px;
            background: url(@/assets/images/common/addA.png);
            background-size: 100% 100%;
            vertical-align: top;
          }
        }
      }

      ::v-deep .table-wrapper {
        padding: 15px 30px 0;
        background: #fff;
        height: calc(100% - 68px);
        overflow-y: auto;

        .companyNameTag,
        .companyName {
          float: left;
          font-size: 12px;
          color: #222222;
          padding: 2px 5px;
          line-height: 16px;
        }

        .companyNameTag {
          font-weight: 400;
          font-size: 12px;
          box-sizing: border-box;
          width: 34px;
          height: 18px;
          line-height: 14px;
        }

        .companyNameTag-company {
          background: rgba(0, 153, 255, 0.1);
          color: #1C86FF;
        }

        .companyNameTag-person {
          background: rgba(255, 153, 0, 0.1);
          color: #FF9900;
        }

        .companyName {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          position: relative;
          top: -2px;
        }

        .applicantBox {
          display: flex;
        }

        .Tag {
          max-width: 100%;
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          background: rgba(255, 114, 0, 0.1);
          padding: 2px 4px;
          box-sizing: border-box;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .edit {
          display: inline-block;
          font-size: 12px;
          color: #FF7200;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-decoration-line: underline;
          cursor: pointer;
          margin-right: 10px;
        }

        .el-table th.el-table__cell {
          background-color: #fff !important;
        }
      }

      .custom-div {
        /* Custom styling for custom div */
      }
    }

    ::v-deep .el-table td.el-table__cell {
      font-size: 12px;
    }

    .pagination {
      display: flex;
      justify-content: flex-end;
      padding: 10px 30px;
      background-color: #fff;
    }
  }

  ::v-deep .el-table .cell {
    font-size: 12px;
  }

  .contactsInfo {
    width: 300px;
    box-sizing: border-box;
    padding: 10px;

    .infoLine {
      display: flex;
      font-size: 12px;
      line-height: 22px;
      text-align: left;
      font-style: normal;

      .contactsInfo-title {
        width: 60px;
        color: #666666;
      }

      .contactsInfo-content {
        flex: 1;
        color: #333333;
      }
    }
  }


  .departWra {
    .brandType {
      font-family: MicrosoftYaHei;
      font-weight: 400;
      font-size: 12px;
      color: #333333;
      width: 80px;
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding-right: 15px;
      position: relative;
      cursor: pointer;
      padding-top: 1px;

      // margin-top: 6px;
      .icon-down {
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  }

  .departPopoverWrapper {
    padding: 10px;
    width: 160px;

    .departWra {
      height: 300px;
      overflow: auto;
    }

    .nodeLabel {
      font-size: 12px;
    }

    .departFoot {
      margin-top: 21px;
      display: flex;
      justify-content: flex-end;

      .resetBtn {
        background: #ffffff;
        border: 1px solid #cccccc;
        color: #666666;
        width: 80px;
        height: 28px;
        line-height: 26px;
        text-align: center;
        cursor: pointer;

        &:hover {
          border: 1px solid #ffdcc0;
          background: #fff7f1;
          color: #ff7200;
        }
      }

      .confirmBtn {
        margin-left: 24px;
        width: 80px;
        height: 28px;
        line-height: 26px;
        text-align: center;
        background: #ff7200;
        border-radius: 2px;
        color: #ffffff;
        font-size: 14px;
        cursor: pointer;

        &:hover {
          background: rgba(255, 114, 0, 0.8);
        }
      }
    }
  }

  // tooltip黑箭头
  .el-tooltip__popper .popper__arrow {
    border-width: 0 !important;
  }

  /* 更改背景色 */
  .el-tooltip__popper.is-dark {
    background: #fff !important;
    color: #000;
    box-shadow: 0px 2px 6px 0px rgba(12, 27, 50, 0.3);
  }

  /* 更改箭头颜色 */
  .el-tooltip__popper[x-placement^=top] .popper__arrow::after {
    border-top-color: #fff !important;
  }

  .el-tooltip__popper[x-placement^=top] .popper__arrow {
    border-top-color: #fff !important;
  }

  ::v-deep .customerWindow .el-dialog__body {
    padding: 0;
  }

  ::v-deep .custLeveDiscountForm {
    margin-bottom: 55px;

    .el-form-item__label {
      font-weight: 400;
      font-size: 12px;
      color: #666666;
    }

    .el-input__inner {
      width: 284px;
      height: 32px;
      background: #FFFFFF;
      border-radius: 1px;
      border: 1px solid #E4E4E4;
      padding: 0 10px;
    }

    .discount {
      width: 90px;

      .el-input__inner {
        width: 90px;
      }
    }

    .discountRemark {
      width: 284px;

      .el-input__inner {
        width: 284px;
      }
    }

    .el-checkbox__label {
      font-weight: 400;
      font-size: 12px;
      color: #222222;
    }

    .discountUnit {
      position: relative;
      right: 25px;
      z-index: 2;
    }

    .is-disabled {
      .el-input__inner {
        width: 90px;
        height: 32px;
        background: #F5F5F5;
        border-radius: 1px;
        border: 1px solid #E4E4E4;
      }
    }

    .el-input {
      .el-input__inner {
        padding-right: 30px;
      }
    }

    .el-form-item__error {
      padding-top: 0;
    }
  }

  .section {
    text-align: right;
  }


  .bottom {
    ::v-deep .el-button--default {
      width: 100px;
      height: 32px;
      border-radius: 2px;
      border: 1px solid #CCCCCC;
      padding: 8px 20px;
    }

    ::v-deep .el-button--primary {
      width: 100px;
      height: 32px;
      border-radius: 2px;
      padding: 8px 20px;
    }
  }

  ::v-deep .custLeveDiscountWindow {
    .el-dialog__header {
      box-shadow: 0px 0px 4px 0px rgba(12, 27, 50, 0.1);
    }

    .el-form-item {
      margin-bottom: 12px;
    }
  }

  .diyMulPopoverWrapper {
    width: 24 0px;

    .diyMulCon {
      padding: 0 0 10px 0;
      height: 240px;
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

      .nd {
        font-size: 12px;
        color: #DDDDDD;
        text-align: center;
      }

      .mulDictLabel {
        height: 36px;
        line-height: 36px;
        padding: 0 30px 0 20px;
        box-sizing: border-box;
        background: #ffffff;
        font-size: 12px;
        font-family: MicrosoftYaHei;
        color: #222222;
        cursor: pointer;
        // &:hover{
        //   background: #F6F6F6;
        // }
      }

      .mul_active {
        color: #FF7200;
        background-image: url('@/assets/images/trademarkWarehouse/icon-duihao.png');
        /* 替换为自定义图标的路径 */
        background-size: 20px;
        background-repeat: no-repeat;
        background-position: 170px;
      }
    }

    .footer {
      border-top: 1px solid #E5E5E5;
      padding: 10px 15px;
      display: flex;
      justify-content: center;

      .resetBtn {
        display: inline-block;
        width: 60px;
        text-align: center;
        height: 28px;
        line-height: 28px;
        border: 1px solid #e6e6e6;
        color: #333;
        background: #fff;
        cursor: pointer;
        margin-right: 20px;
      }

      .confirmBtn {
        display: inline-block;
        width: 60px;
        text-align: center;
        height: 28px;
        line-height: 28px;
        border: 1px solid #ff7200;
        color: #fff;
        background: #ff7200;
        cursor: pointer;
      }
    }
  }

  .followUpPersonInp {
    display: inline-block;
    width: 100%;
    box-sizing: border-box;
    padding: 10px;

    ::v-deep .el-input__inner {
      height: 30px;
    }

    ::v-deep .el-input__icon {
      line-height: 30px;
    }
  }

  .nowrap {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
<style>
  ::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #ddd;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-track {
    background-color: #fefefe;
  }
</style>