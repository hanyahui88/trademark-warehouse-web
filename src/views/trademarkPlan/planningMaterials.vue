<template>
  <div v-loading="homeLoading" class="planningMaterials">
    <div class="topSession">
      <div class="cgWra">
        <div class="cgItem" v-for="(item, index) in cgList" :key="index" :class="{activeIntCls: item.dictValue == activeIntCls}" @click="changeCg(item)">{{ item.dictLabel }}</div>
      </div>
    </div>
    <div class="btmSession" :style="{height: clientHeight - 230 + 'px'}">
      <div class="materialsWra">
        <div class="leftWra">
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">单字</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt1" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('1',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(1)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial1" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial1"></div>
            </div>
          </div>
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">词汇</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt2" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('2',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(2)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial2" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial2"></div>
            </div>
          </div>
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">品牌</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt3" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('3',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(3)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial3" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial3"></div>
            </div>
          </div>
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">单词</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt4" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('4',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(4)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial4" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial4"></div>
            </div>
          </div>
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">广告语</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt5" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('5',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(5)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial5" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial5"></div>
            </div>
          </div>
          <div class="itemWra">
            <div class="itemWraTit">
              <div class="tit">其他</div>
              <div class="titOpts">
                <el-input size="mini" class="searchIpt" v-model="ipt6" placeholder="搜索" prefix-icon="el-icon-search" @input="highlightMatches('6',$event)"></el-input>
                <el-tooltip class="item" effect="light" content="编辑" placement="top">
                  <img src="@/assets/images/trademarkPlan/icon-edit-full.png" class="editIcon" alt="" 
                  v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showEditDia(6)" />
                </el-tooltip>
              </div>
            </div>
            <div class="itemWraCon">
              <div v-if="!highlightedMaterial6" class="noData">暂无素材</div>
              <div class="mainCont" v-else v-html="highlightedMaterial6"></div>
            </div>
          </div>
        </div>
        <div class="rightWra itemWra">
          <div class="itemWraTit">
            <div class="tit">品牌故事</div>
            <div class="titOpts">
              <el-input size="mini" class="searchIpt" v-model="ipt7" placeholder="搜索" prefix-icon="el-icon-search" @input="searchStory"></el-input>
              <el-tooltip class="item" effect="light" content="新增" placement="top">
                <img src="@/assets/images/trademarkPlan/icon-add.png" class="editIcon" alt="" 
                v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_add')" @click="showStoryEditDia()" />
              </el-tooltip>
            </div>
          </div>
          <div class="storyWraCon">
            <div v-if="highlightStoryList.length == 0" class="noData">暂无素材</div>
            <div v-else>
              <div class="storyItem" v-for="(item, index) in highlightStoryList" :key="item.idStr">
                <div class="storyOpt">故事{{ index+1 }} <span class="editIcon" v-if="rolePermissionList.some(obj => obj.code == 'brand_plan_material_update')" @click="showStoryEditDia(item)"></span></div>
                <div class="storyCon" v-html="item.materialContent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <materialsEditDia :show-visible="editDiaVisible" :editType="editType" :intCls="activeIntCls" :intClsName="activeIntClsName" :editId="editId" :oldContent="oldContent" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></materialsEditDia>
    <storyEditDia :show-visible="editStoryDiaVisible" :editStoryInfo="editStoryInfo" :intCls="activeIntCls" :intClsName="activeIntClsName" @closeDialog="closeDialog" @updateSuccess="refreshWarehouseList"></storyEditDia>
  </div>
</template>
<script>
import { mapState } from 'vuex';
import { sysDict } from '@/apis/common/common';
import materialsEditDia from './components/planningMaterials/materialsEditDia.vue'
import storyEditDia from './components/planningMaterials/storyEditDia.vue'

import { getPlanMaterialList } from "@/apis/trademarkPlan/trademarkPlan";
export default {
  data() {
    return {
      homeLoading: false,
      cgList: [],
      activeIntCls: '',
      activeIntClsName: '',

      clientHeight: 0,

      ipt1: '',
      ipt2: '',
      ipt3: '',
      ipt4: '',
      ipt5: '',
      ipt6: '',
      ipt7: '',
      materialsList: [],
      material1: '',
      material2: '',
      material3: '',
      material4: '',
      material5: '',
      material6: '',
      highlightedMaterial1: '',
      highlightedMaterial2: '',
      highlightedMaterial3: '',
      highlightedMaterial4: '',
      highlightedMaterial5: '',
      highlightedMaterial6: '',
      brandStoryList: [],
      highlightStoryList: [],


      editType: null,
      editDiaVisible: false,
      editId: '',
      oldContent: '',
      editStoryInfo: null,
      editStoryDiaVisible: false,
    };
  },
  components: {
    materialsEditDia,
    storyEditDia
  },
  computed: {
    ...mapState('userInfo', {
      rolePermissionList: state => state.rolePermissionList,
      roleDepartmentId: state => state.roleDepartmentId,
      warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
    }),
  },
  mounted() {
    this.clientHeight = document.body.clientHeight;
    window.addEventListener("resize", this.updateHeight);
    this.updateHeight();
    this.getCgList();
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.updateHeight);
  },
  methods: {
    updateHeight(){
      // 计算新高度（例如：窗口高度 - 其他元素高度）
      this.clientHeight = document.body.clientHeight;
    },
    async getCgList(){
      let res = await sysDict({ dictType: "BRAND_CLASS" })
      this.cgList = res.data;
      this.activeIntCls = this.cgList[0].dictValue;
      this.activeIntClsName = this.cgList[0].dictLabel;
      this.getMaterialsList();
    },
    changeCg(item){
      this.activeIntCls = item.dictValue;
      this.activeIntClsName = item.dictLabel;
      this.getMaterialsList();
    },
    async getMaterialsList(){
      this.homeLoading = true;
      let res = await getPlanMaterialList({intCls: Number(this.activeIntCls) });
      this.homeLoading = false;
      if(res.code == '00000'){
        this.materialsList = res.data;
        this.material1 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 1)[0]?.materialContent || '';
        this.material2 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 2)[0]?.materialContent || '';
        this.material3 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 3)[0]?.materialContent || '';
        this.material4 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 4)[0]?.materialContent || '';
        this.material5 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 5)[0]?.materialContent || '';
        this.material6 = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 6)[0]?.materialContent || '';
        this.highlightedMaterial1 = this.material1;
        // console.log(this.material6);
        // this.material6 = this.material6.replace(/,/g, '<br/>')
        // console.log(this.material6);
        this.highlightedMaterial2 = this.material2;
        this.highlightedMaterial3 = this.material3;
        this.highlightedMaterial4 = this.material4;
        this.highlightedMaterial5 = this.material5;
        this.highlightedMaterial6 = this.material6;
        this.brandStoryList = this.materialsList && this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == 7) || [];
        this.highlightStoryList = this.brandStoryList;
      } else {
        this.$message.error(res.msg);
        this.materialsList = [];
        this.material1 = '';
        this.material2 = '';
        this.material3 = '';
        this.material4 = '';
        this.material5 = '';
        this.material6 = '';
        this.highlightedMaterial1 = this.material1;
        this.highlightedMaterial2 = this.material2;
        this.highlightedMaterial3 = this.material3;
        this.highlightedMaterial4 = this.material4;
        this.highlightedMaterial5 = this.material5;
        this.highlightedMaterial6 = this.material6;
        this.brandStoryList = [];
        this.highlightStoryList = [];
      }
    },
    showEditDia(type){
      this.editType = type;
      this.editId = this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == type)[0]?.idStr || "";
      this.oldContent = this.materialsList.length > 0 && this.materialsList.filter(item => item.materialCode == type)[0]?.materialContent || "";
      this.editDiaVisible = true;
    },
    showStoryEditDia(item=null){
      if(item && item.idStr){
        this.editStoryInfo = this.brandStoryList.filter(bsl => bsl.idStr == item.idStr)[0] || {};
      } else {
        this.editStoryInfo = item;
      }
      this.editStoryDiaVisible = true;
    },

    refreshWarehouseList() {
      this.ipt7 = '';
      this.getMaterialsList();
    },
    closeDialog() {
      this.editType = null;
      this.editId = '';
      this.oldContent = '';
      this.editDiaVisible = false;

      this.editStoryInfo = null;
      this.editStoryDiaVisible = false;
    },
    async searchStory(){
      if (!this.ipt7.trim()) {
        this.brandStoryList = this.materialsList.filter(item => item.materialCode == 7);
        this.highlightStoryList = this.brandStoryList;
        return;
      } else {
        let res = await getPlanMaterialList({intCls: this.activeIntCls, materialCode: 7, keyword: this.ipt7})
        this.brandStoryList = res.data || [];
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt7), 'gi');
          let deepArr = JSON.parse(JSON.stringify(this.brandStoryList));

          deepArr.forEach(item => {
            item.materialContent = item.materialContent.replace(regex, match => {
              return `<span class="materialHighlight">${match}</span>`;
            });
          });
          this.highlightStoryList = deepArr
        } catch (e) {
          this.highlightStoryList = this.brandStoryList;
        }
      }
      
    },

    highlightMatches(type,event) {
      if(type == 1){
        if (!this.ipt1.trim()) {
          this.highlightedMaterial1 = this.material1;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt1), 'gi');
          this.highlightedMaterial1 = this.material1.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial1 = this.material1;
        }
      } else if(type == 2){
        if (!this.ipt2.trim()) {
          this.highlightedMaterial2 = this.material2;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt2), 'gi');
          this.highlightedMaterial2 = this.material2.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial2 = this.material2;
        }
      } else if(type == 3){
        if (!this.ipt3.trim()) {
          this.highlightedMaterial3 = this.material3;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt3), 'gi');
          this.highlightedMaterial3 = this.material3.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial3 = this.material3;
        }
      } else if(type == 4){
        if (!this.ipt4.trim()) {
          this.highlightedMaterial4 = this.material4;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt4), 'gi');
          this.highlightedMaterial4 = this.material4.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial4 = this.material4;
        }
      } else if(type == 5){
        if (!this.ipt5.trim()) {
          this.highlightedMaterial5 = this.material5;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt5), 'gi');
          this.highlightedMaterial5 = this.material5.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial5 = this.material5;
        }
      } else if(type == 6){
        if (!this.ipt6.trim()) {
          this.highlightedMaterial6 = this.material6;
          return;
        }
        try {
          const regex = new RegExp(this.escapeRegExp(this.ipt6), 'gi');
          this.highlightedMaterial6 = this.material6.replace(regex, match => {
            return `<span class="materialHighlight">${match}</span>`;
          });
        } catch (e) {
          this.highlightedMaterial6 = this.material6;
        }
      }
      
    },
    
    escapeRegExp(string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  },
  
};
</script>
<style lang="scss">
.materialHighlight {
  background: #8AE3FF !important;
  font-weight: bold !important;
}
</style>
<style lang="scss" scoped>
@import "@/assets/scss/elementSelf.scss";
.planningMaterials {
  font-family: MicrosoftYaHei !important;
  min-height: calc(100vh - 120px);
  .topSession{
    background: #fff;
    padding: 20px 40px 14px;
    box-sizing: border-box;
    // box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
    .cgWra{
      max-width: 1254px;
      min-width: 1154px;
      display: flex;
      flex-wrap: wrap;
    }
    .cgItem{
      width: 90px;
      height: 30px;
      background: #F6F6F7;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: #666666;
      cursor: pointer;
      margin: 0 6px 6px 0;
      &:hover{
        background: rgba(255,114,0,0.08);
        color: #FF7200;
      }
    }
    .activeIntCls{
      background: #FF7200 !important;
      color: #ffffff !important;
    }
  }
  .btmSession{
    padding: 10px;
    box-sizing: border-box;
    .materialsWra{
      display: flex;
      width: 100%;
      height: 100%;
      .leftWra{
        width: calc(100% - 400px);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-gap: 10px;
        height: 100%;
        grid-auto-rows: 1fr;
      }
      .rightWra{
        width: 390px;
        margin-left: 10px;
        // height: 662px;
        height: 100%;
      }
    }
    
    .itemWra{
      background: #FFFFFF;
      box-shadow: 0px 0px 8px 0px rgba(12,27,50,0.1);
      border-radius: 4px;
      // height: 326px;
      padding: 14px 8px;
      box-sizing: border-box;
      overflow: hidden;
      .itemWraTit{
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
        .tit{
          padding-left: 6px;
          font-weight: bold;
          font-size: 14px;
          color: #222222;
        }
        .titOpts{
          display: flex;
          align-items: center;
          justify-content: flex-end;
          .searchIpt{
            width: 130px;
            margin-right: 6px;
            height: 28px;
            border-radius: 4px;
            // border: 1px solid #F4F4F4;
            ::v-deep .el-input__inner{
              background: #FBFBFB;
              border-radius: 4px;
              color: #333333;
              border-color: #f4f4f4 !important;
            }
          }
          .editIcon{
            cursor: pointer;
            width: 28px;
            height: 28px;
          }
        }
      }
      .noData{
        display: flex;
        align-items: center;
        justify-content: center;
        color: #BBBBBB;
        width: 100%;
        height: 100%;
      }
      .itemWraCon{
        background: #FAFAFA;
        border-radius: 4px;
        padding: 10px 14px;
        box-sizing: border-box;
        width: 100%;
        height: 268px;
        overflow: auto;
        font-size: 12px;
        color: #333333;
        line-height: 22px;
        height: calc(100% - 36px);
        .mainCont{
          overflow-wrap: break-word;
          word-break: break-word;
        }
      }
      .storyWraCon{
        width: 100%;
        height: 606px;
        overflow: auto;
        font-size: 12px;
        color: #333333;
        line-height: 22px;
        &::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        &::-webkit-scrollbar-thumb {
          background-color: #E5E5E5;
          border-radius: 5px;
        }

        &::-webkit-scrollbar-track {
          background-color: #fefefe;
        }
        
        .storyItem{
          background: #FAFAFA;
          border-radius: 4px;
          padding: 10px 14px;
          box-sizing: border-box;
          margin-bottom: 10px;
          display: flex;
          min-height: 64px;
          .storyOpt{
            font-size: 12px;
            color: #333333;
            line-height: 20px;
            width: 50px;
            position: relative;
            .editIcon{
              width: 14px;
              height: 14px;
              display: inline-block;
              cursor: pointer;
              background-image: url('@/assets/images/trademarkPlan/icon-edit.png');
              background-size: cover; /* 让背景图片覆盖整个元素 */
              transition: background-image 0.3s ease; /* 添加过渡效果 */
              position: absolute;
              left: 0;
              bottom: 5px;
              &:hover{
                background-image: url('@/assets/images/trademarkPlan/icon-edit-act.png');
              }
            }
          }
          .storyCon{
            width: calc(100% - 50px);
            // display: -webkit-box;
            // -webkit-line-clamp: 3;     /* 限制显示的行数 */
            // -webkit-box-orient: vertical;
            // overflow: auto;
            // text-overflow: ellipsis;
            max-height: 66px;
            line-height: 22px;
            overflow: auto;
            word-break: break-word;
          }
        }
      }
    }
  }
}
</style>