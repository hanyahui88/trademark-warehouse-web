<template>
  <div class="container" v-loading="appletUserLoading">
    <!-- 左侧树形组件 -->
    <div class="sidebar">
      <div class="countTypeItem" :class="{'activeType': userType.appletType === appletType, 'childNode': userType.appletType }" 
        @click="handleNodeClick(userType)" v-for="(userType, index) in userTypeCountList" :key="index">
        <i class="el-icon-caret-top sj" v-if="!userType.appletType"></i>
        {{ userType.appletTypeName }}({{ userType.count }})
      </div>
    </div>
    <!-- 右侧表格组件 -->
    <div class="main-content">
      <div class="toolBox">
        <div class="selectPath">
          已选：{{ allParentNames }}
        </div>
        <div class="tool">
          <el-input placeholder="请输入用户姓名/手机账号" @change="goSearch" v-model="userSearchText" @focus.stop="inputHover"
            clearable suffix-icon="el-icon-search">
          </el-input>
          <div v-if="hisSearchRecFlag&& appletHisSearchItem.length" class="hisSearchRec">
            <p class="title">最近搜索</p>
            <span v-for="(item, index) in appletHisSearchItem.split(',')" @click="clickHis(item)"
              :key="index">{{ item }}</span>
          </div>
        </div>
      </div>
      <el-table height="calc(100% - 80px)" :data="tableData">
        <el-table-column prop="name" label="用户姓名"></el-table-column>
        <el-table-column prop="phone" label="登录账号"></el-table-column>
        <el-table-column prop="appletTypeName" label="所属角色"></el-table-column>
        <el-table-column prop="remark" label="用户备注">
          <template slot-scope="scope">
            <span class="ellipsis" :title="scope.row.remark">{{ scope.row.remark || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="baseWhAdminName" label="管理员"></el-table-column>
        <el-table-column prop="baseWhNames" min-width="150" label="仓库资源">
          <template slot-scope="scope">
            <span class="ellipsis" :title="scope.row.baseWhNames">{{ scope.row.baseWhNames || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" width="150" label="注册时间">
          <template slot-scope="scope">
            {{ scope.row.createTime || '--' }}
          </template>
        </el-table-column>
        <el-table-column prop="lastLoginTime" width="150" label="最后一次登录时间">
          <template slot-scope="scope">
            {{ scope.row.lastLoginTime || '--' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80">
          <template slot-scope="scope">
            <span @click="editUser(scope.row)" class="editBtn">编辑</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="pageFooter">
        <g-pagination :query-params="homePagination" @handlePaginationChange="handlePaginationChange"></g-pagination>
      </div>
    </div>

    <!-- 编辑用户 -->
    <el-dialog title="编辑用户" :visible.sync="editUserDiaVisible" width="30%" :before-close="handleClose">
      <div>
        <el-form label-position="right" ref="form" :model="appletUserForm" label-width="100px">
          <el-form-item label="用户姓名：" prop="name" :rules="[
              { required: true, message: '用户姓名不能为空', trigger: 'blur' },
            ]">
            <el-input v-model="appletUserForm.name"></el-input>
          </el-form-item>
          <el-form-item label="登录账号：" prop="loginAccount" :rules="[
              { required: true, message: '登录账号不能为空', trigger: 'blur' },
            ]">
            <el-input disabled v-model="appletUserForm.loginAccount"></el-input>
          </el-form-item>
          <el-form-item label="所属角色：" :rules="[
            { required: true, message: '所属角色不能为空', trigger: 'blur' },
          ]">
            <el-select v-model="appletUserForm.appletType" placeholder="请选择所属角色">
              <el-option v-for="(item, index) in userTypeOpts" :key="index" :label="item.appletTypeName" :value="item.appletType">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="管理员：" v-if="appletUserForm.appletType == 3 || appletUserForm.appletType == 4">
            <el-select v-model="appletUserForm.baseWhAdmin" placeholder="请选择是否管理员">
              <el-option v-for="(item, index) in baseWhAdminOpts" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="仓库资源：" v-if="appletUserForm.baseWhAdmin && (appletUserForm.appletType == 3 || appletUserForm.appletType == 4) ">
            <el-select v-model="appletUserForm.baseWhIdArr" placeholder="请选择..." multiple collapse-tags>
              <el-option v-for="(item, index) in baseWhOpts" :key="index" :label="item.name" :value="item.idStr">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item class="addMargin" label="用户备注：" prop="remark">
            <el-input v-model="appletUserForm.remark" placeholder="请输入..."></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="plain" @click="handleClose()">取  消</el-button>
        <el-button type="primary" v-preventReClick="2000" @click="saveUser('form')">确认保存</el-button>
      </span>
    </el-dialog>
    
  </div>
</template>

<script>
  import { countUserByType, getAppletUserPageList, getBaseStoreList, updateAppletUser } from '@/apis/orgManage/appletUser';
  import { responseData } from '@/utils/http/response';
  import GPagination from '@/components/g-pagination';
  export default {
    name: 'AppletUserMag',
    components: {
      GPagination,
    },
    data() {
      return {
        allParentNames: '全部',
        userSearchText: '',
        editUserDiaVisible: false,

        homePagination: {
          pageSize: 100,
          pageNo: 1,
          total: 0
        },
        
        hisSearchRecFlag: false,
        appletUserLoading: false,
        appletHisSearchItem: '',
        
        appletUserForm: {
          appletUserId: '',
          name: '',
          loginAccount: '',
          remark: '',
          appletType: '',
          baseWhAdmin: 0,
          baseWhIdArr: [],
        },
        
        appletType: null,
        userTypeCountList: [],
        tableData: [],
        userTypeOpts: [],
        baseWhAdminOpts: [
          {label: '是', value: 1},
          {label: '否', value: 0},
        ],
        baseWhOpts: [],
      };
    },
    mounted() {
      // 监听全局点击事件，用于关闭右键菜单
      window.addEventListener('click', () => {
        this.hisSearchRecFlag = false;
      });
      this.getUserType('init')
      this.getStoreList();
    },
    computed: {},
    methods: {
      
      async getStoreList() {
        await getBaseStoreList({
          pageNo: 1,
          pageSize: 500,
        }).then(res => {
          this.baseWhOpts = res.data.records
        })
      },
      async getUserType(type) { 
        this.appletUserLoading = true;
        await countUserByType().then(res => {
          // 接口业务失败（如后端 NPE 返回 A0001）时 data 为 null，
          // 直接 forEach 会抛 TypeError 打挂整页，这里统一取回退空数组
          const data = responseData(res, []);
          this.userTypeOpts = JSON.parse(JSON.stringify(data));
          let count = 0;
          data.forEach(el => {
            count = count + el.count;
          });
          this.userTypeCountList = data;
          this.userTypeCountList.unshift({'appletType': null, 'count': count, 'appletTypeName': '全部'})
          
          if(type == 'init'){
            this.appletType = this.userTypeCountList[0].appletType
          }
          this.getAppletUserList()
          this.appletUserLoading = false;
        })
      },
      
      handlePaginationChange(params) {
        this.homePagination = params;
        this.getAppletUserList();
      },
      handleNodeClick(data) {
        this.appletType = data.appletType;
        this.allParentNames = data.appletTypeName == '全部' ? '全部' : '全部 > ' + data.appletTypeName;
        this.homePagination.pageNo = 1;
        this.getAppletUserList()
      },
      async getAppletUserList() {
        this.appletUserLoading = true;
        await getAppletUserPageList({
          pageSize: this.homePagination.pageSize,
          pageNo: this.homePagination.pageNo,
          vague: this.userSearchText,
          appletType: this.appletType
        }).then(res => {
          this.tableData = res.data.records;
          this.tableData.map(item => {
            item.baseWhAdminName = item.baseWhAdmin==1 ? '是' : '否';
          });
          this.appletUserLoading = false;
          this.homePagination.total = res.data.total;
        })
      },
      editUser(item) {
        if (item) {
          this.appletUserForm.appletUserId = item.appletUserId
          this.appletUserForm.name = item.name
          this.appletUserForm.loginAccount = item.phone
          this.appletUserForm.remark = item.remark
          this.appletUserForm.appletType = item.appletType
          this.appletUserForm.baseWhAdmin = item.baseWhAdmin
          this.appletUserForm.baseWhIdArr = item.baseWhIds && item.baseWhIds.split(',') || [];
        }
        this.editUserDiaVisible = true
      },
      handleClose() {
        this.editUserDiaVisible = false
        this.$refs['form'].clearValidate();
      },
      async saveUser(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let params = {
              appletUserId: this.appletUserForm.appletUserId,
              name: this.appletUserForm.name,
              phone: this.appletUserForm.loginAccount,
              remark: this.appletUserForm.remark,
              appletType: this.appletUserForm.appletType,
              baseWhAdmin: this.appletUserForm.baseWhAdmin,
              baseWhIds: this.appletUserForm.baseWhIdArr.join(',') || '',
            }
            await updateAppletUser(params).then(res => {
              if (res.code === '00000') {
                this.$message.success('保存成功');
              }
            })
            this.getUserType('refresh')
            
            this.editUserDiaVisible = false
            this.appletUserForm = {
              appletUserId: '',
              name: '',
              loginAccount: '',
              remark: '',
              appletType: '',
              baseWhAdmin: 0,
              baseWhIdArr: [],
            }
          } else {
            return false;
          }
        });
      },
      
      inputHover() {
        if (localStorage.getItem('appletHisSearchItem')) {
          this.appletHisSearchItem = localStorage.getItem('appletHisSearchItem')
        }
        setTimeout(() => {
          this.hisSearchRecFlag = true
        }, 200);
      },
      clickHis(item) {
        this.userSearchText = item
        this.goSearch()
      },
      goSearch() {
        this.hisSearchRecFlag = false
        this.homePagination.pageNo = 1;
        this.getAppletUserList()
        if (localStorage.getItem('appletHisSearchItem')) {
          this.appletHisSearchItem = localStorage.getItem('appletHisSearchItem')
        }
        this.appletHisSearchItem += this.appletHisSearchItem.length ? ',' + this.userSearchText : this.userSearchText
        localStorage.setItem('appletHisSearchItem', this.uniqueAndLimitSearchItems(this.appletHisSearchItem))
      },

      uniqueAndLimitSearchItems(searchItems) {
        let items = searchItems.split(',');
        let uniqueItems = [...new Set(items)];
        uniqueItems = uniqueItems.filter(element => element !== this.userSearchText);
        uniqueItems.unshift(this.userSearchText)
        uniqueItems = uniqueItems.filter(item => item && item.trim() !== '');
        uniqueItems = uniqueItems.slice(0, 5);
        return uniqueItems.join(',');
      },
    }
  };
</script>

<style scoped lang="scss">
  @import '@/assets/scss/elementSelf.scss';

  .container {
    padding-bottom: 10px;
    box-sizing: border-box;
    display: flex;
    height: calc(100vh - 60px);
    background-color: #ffff;
  }

  .sidebar {
    width: 220px;
    background-color: #fff;
    padding: 10px;
    padding-left: 40px;
    box-sizing: border-box;
    border-right: 1px solid #e6e6e6;

    .countTypeItem{
      display: flex;
      align-items: center;
      height: 32px;
      cursor: pointer;
      font-size: 14px;
      color: #333333;
      text-align: left;
      &:hover{
        background: #F8F9FA;
        border-radius: 2px;
      }
      .sj{
        width: 10px;
        font-size: 10px;
        margin-right: 6px;
      }
    }
    .activeType{
      color: #FF7200;
    }
    .childNode{
      padding-left: 16px;
    }
  }
  .main-content {
    flex: 1;
    width: calc(100% - 220px);
    padding: 10px 24px 10px 10px;
    box-sizing: border-box;

    .toolBox {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding-left: 10px;
      .selectPath {
        font-size: 12px;
        color: #999999;
      }
      .tool {
        .el-input {
          width: 240px;
          ::v-deep .el-input__inner {
            height: 32px;
          }
          ::v-deep .el-icon-search,
          ::v-deep .el-icon-circle-close {
            position: relative;
            bottom: 4px;
          }
        }
        .hisSearchRec {
          position: absolute;
          top: 50px;
          z-index: 2;
          width: 240px;
          max-height: 230px;
          background: #FFFFFF;
          box-shadow: 0px 2px 6px 2px rgba(12, 27, 50, 0.1);
          border-radius: 2px;

          p {
            cursor: pointer;
            font-size: 12px;
            color: #999999;
            padding: 20px 0 5px 10px;
          }
          span {
            width: 240px;
            height: 36px;
            line-height: 36px;
            background: #fff;
            display: inline-block;
            font-size: 12px;
            color: #222222;
            box-sizing: border-box;
            padding-left: 10px;
            cursor: pointer;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }

          span:hover {
            background: #F6F6F6;
          }
        }
      }
    }

    .editBtn{
      cursor: pointer;
      color: #ff7200;
      padding-right: 20px;
      vertical-align: middle;
      font-size: 12px;
      text-decoration: underline;
    }
    .ellipsis {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      width: 115px;
      margin-right: 10px;
    }
    &::v-deep .el-table {
      font-size: $font-size-small;

      thead th {
        background-color: #ffffff;
      }

      .el-table__body-wrapper::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }

      .el-table__body-wrapper::-webkit-scrollbar-thumb {
        background-color: #E5E5E5;
        border-radius: 6px;
      }
    }

    .pageFooter{
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 10px;
    }
    &::v-deep .el-pagination{
      padding-right: 0 !important;
    }
    &::v-deep .el-pagination__total{
      margin-right: 0 !important;
    }
  }

  .el-select {
    width: 100%;
  }


  ::v-deep .yellowIcon {
    .el-icon-arrow-down {
      transform: rotate(0deg);
    }

    .el-icon--right {
      margin-left: 2px;
    }
  }

</style>