<template>
  <div class="areaSelectInput">
    <!-- type="text" -->
    <input
      v-model="postCodeAddress"
      class="area-inp"
      :placeholder="hideCloseIcon ? '请选择地址对应的省市县' : '请选择常住城市>>'"
      name=""
      autocomplete="off"
      clearable
      type="text"
      @click="selectAreaShow"
      @change="changeAddress"
    />
    <i
      v-show="!hideCloseIcon && postCodeAddress !== ''"
      class="el-icon-circle-close"
      :style="transformIcon"
      @click="clearAreaSelectInput"
    ></i>

    <div
      v-if="selectAreaBoo"
      id="area-select-box"
      class="area-select-box"
    >
      <ul class="area-select-title clear">
        <li
          v-for="(val, index) in selectTitle"
          :key="index"
          class="area-select-name"
          :data-val="val.value"
          :class="index == titleActive ? 'active' : ''"
          @click="selectedTitle"
        >
          {{ val.name }}
        </li>
      </ul>
      <!-- 省块 -->
      <ul
        v-show="tabProvinceShow"
        class="area-select-container"
      >
        <li
          v-for="(val, key) in provinceName"
          :key="key"
        >
          <span class="area-sort">{{ key }}</span>
          <div class="area-detail">
            <span
              v-for="(value, index) in val"
              :key="index"
              class="area-list"
              :data-id="value.id"
              :data-name="value.name"
              :data-code="value.code"
              :data-parent="value.parent"
              :data-level="value.level"
              :class="value.name == selectedProvinceName ? 'active' : ''"
              @click="selectedItem"
            >{{ value.name }}</span>
          </div>
        </li>
      </ul>
      <!-- 城市块 -->
      <ul
        v-show="tabCityShow"
        class="area-select-container"
      >
        <li
          v-for="(val, key) in cityName"
          :key="key"
        >
          <span class="area-sort">{{ key }}</span>
          <div class="area-detail">
            <span
              v-for="(value, index) in val"
              :key="index"
              class="area-list"
              :data-id="value.id"
              :data-name="value.name"
              :data-code="value.code"
              :data-parent="value.parent"
              :data-level="value.level"
              :class="value.name == selectedCityName ? 'active' : ''"
              @click="selectedItem"
            >{{ value.name }}</span>
          </div>
        </li>
      </ul>
      <!-- 县区块 -->
      <ul
        v-show="tabAreaShow"
        class="area-select-container"
      >
        <li
          v-for="(val, key) in areaName"
          :key="key"
        >
          <span class="area-sort">{{ key }}</span>
          <div class="area-detail">
            <span
              v-for="(value, index) in val"
              :key="index"
              class="area-list"
              :data-id="value.id"
              :data-name="value.name"
              :data-code="value.code"
              :data-parent="value.parent"
              :data-level="value.level"
              :class="value.name == selectedAreaName ? 'active' : ''"
              @click="selectedItem"
            >{{ value.name }}</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
<script>
import { getRegion } from "@/apis/common/common";
import { pinyinSort } from '@/utils/js/tool';

export default {
  name: "AreaSelect",
  props: {
    defaultAreaValue: {
      type: String,
      default: ""
    },
    hideCloseIcon: {
      type: Boolean,
      default: false
    },
    transformIcon: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      selectTitle: [
        {
          name: "省份",
          value: "province"
        },
        {
          name: "城市",
          value: "city"
        },
        {
          name: "区县",
          value: "area"
        }
      ],
      tabProvinceShow: true,
      tabAreaShow: false,
      tabCityShow: false,
      titleActive: 0, // 选中的省市区标题，默认省
      selectedVal: 1, // 选中的省市区值,默认第一个
      selectAreaBoo: false,
      provinceName: {}, // 要展示的省市县
      cityName: {}, // 要展示的城市
      areaName: {}, // 要展示的区县
      provinceList: {}, // 所有省
      provinceData: [],
      cityList: {}, // 所有城市
      areaList: {}, // 所有区县
      selectedProvinceName: "", // 选中的省
      selectedCityName: "", // 选中的市
      selectedAreaName: "", // 选中的县区
      postCodeAddress: null,
      idList: {
        prov: "",
        provStr: "",
        city: "",
        cityStr: "",
        area: "",
        areaStr: ""
      }
    };
  },
  watch: {
    defaultAreaValue: {
      handler(val) {
        this.postCodeAddress = val;
        console.log(val);
        // if (val != '') {
        //   this.postCodeAddress = val;
        // }
      },
      immediate: true
    }
  },
  async mounted() {
    let that = this;
    await that.getRegion();
    that.$emit("init", that.idList);
    that.$nextTick(() => {
      document.addEventListener("click", function (e) {
        // 营业执照所在省市区输入框失去焦点事件;
        let codeBox = document.getElementById("area-select-box");
        if (codeBox && !codeBox.contains(e.target) && e.target.className !== "area-inp") {
          // console.log(codeBox, 21);
          that.selectAreaBoo = false;
          that.$emit("toggleShow", that.idList);
        }
      });
    });
  },
  methods: {
    selectAreaShow() {
      this.selectAreaBoo = true;
    },
    changeAddress() {
      this.postCode = "";
      this.$emit("toggleShow", this.idList);
    },
    clearAreaSelectInput() {
      this.postCodeAddress = "";
      Object.assign(this.$data.idList, this.$options.data().idList);
      this.$emit("toggleShow", this.idList);
    },
    async getRegion() {
      let { code, data } = await getRegion({
        appKey: "quandashi4940841937",
        signMethod: "md5",
        timestamp: new Date().getTime(),
        sign: new Date().getTime() + "" + Math.floor(Math.random() * 10000 + 1)
      });
      let cityData = [];
      let areaData = [];

      if (data.list) {
        data.list.forEach(val => {
          switch (val.level) {
            case 1:
              if (
                val.name !== "澳门特别行政区" &&
                val.name !== "香港特别行政区" &&
                val.name !== "台湾省"
              ) {
                this.provinceData.push(val);
              }
              break;
            case 2:
              if (val.parent !== 32 && val.parent !== 33 && val.parent !== 34) {
                if (!Object.prototype.hasOwnProperty.call(cityData, val.parent)) {
                  cityData[val.parent] = [];
                }
                cityData[val.parent].push(val);
              }
              break;
            case 3:
              if (!Object.prototype.hasOwnProperty.call(areaData, val.parent)) {
                areaData[val.parent] = [];
              }
              areaData[val.parent].push(val);
              break;
            default:
              break;
          }
        });
        this.provinceList = pinyinSort(this.provinceData, "name");
        this.provinceName = this.provinceList;
        this.cityList = cityData;
        this.areaList = areaData;
      }
    },
    selectArea(prov, city, area) {
        if(prov > 0) {
            this.provinceData.forEach((v) => {
                if(v.id == prov) {
                    this.idList.prov = v.id;
                    this.selectedProvinceName = v.name;
                    this.idList.provStr = this.selectedProvinceName;
                }
            })
        }
        if(city > 0) {
            if(this.cityList[prov]) {
                this.cityList[prov].forEach((v) => {
                    if(v.id == city) {
                        this.idList.city = v.id;
                        this.selectedCityName = v.name;
                        this.idList.cityStr = this.selectedCityName;
                    }
                })
            }
        }
        if(area > 0) {
            if(this.areaList[city]) {
                this.areaList[city].forEach((v) => {
                    if(v.id == area) {
                        this.idList.area = v.id;
                        this.selectedAreaName = v.name;
                        this.idList.areaStr = this.selectedAreaName;
                    }
                })
            }
        }
        this.postCodeAddress =
              this.selectedProvinceName + this.selectedCityName + this.selectedAreaName;
        this.$emit("toggleShow", this.idList);
    },
    // 获取省市区
    selectedItem(e) {
      let level = e.target.dataset.level;
      this.selectedVal = e.target.dataset.id;
      switch (level) {
        case "1":
          this.selectedProvinceName = e.target.dataset.name;
          for (let key in this.cityList) {
            if (key == e.target.dataset.id) {
              this.cityName = pinyinSort(this.cityList[key], "name");
            }
          }
          this.postCodeAddress = this.selectedProvinceName;
          this.tabProvinceShow = false;
          this.tabCityShow = true;
          this.tabAreaShow = false;
          this.titleActive = 1;
          this.postCode = "";
          this.idList.prov = e.target.dataset.id;
          this.idList.provStr = this.selectedProvinceName;
          break;

        case "2":
          this.selectedCityName = e.target.dataset.name;
          this.idList.city = e.target.dataset.id;
          this.idList.cityStr = this.selectedCityName;
          if (Object.prototype.hasOwnProperty.call(this.areaList, e.target.dataset.id)) {
            // 如果有县区
            this.areaName = pinyinSort(this.areaList[e.target.dataset.id], "name");
            this.postCodeAddress = this.selectedProvinceName + this.selectedCityName;
            this.tabProvinceShow = false;
            this.tabCityShow = false;
            this.tabAreaShow = true;
            this.titleActive = 2;
            this.postCode = "";
          } else {
            // 如果没有县区
            this.postCodeAddress =
              this.selectedProvinceName + this.selectedCityName + this.selectedAreaName;
            // this.selectArea = false;
            this.selectAreaBoo = false;
            this.postCode = e.target.dataset.code;
            this.idList.area = 0;
            this.idList.areaStr = "";
            this.$emit("toggleShow", this.idList, this.postCode);
            this.tabProvinceShow = false;
            this.tabCityShow = true;
            this.tabAreaShow = false;
            this.titleActive = 1;
          }

          break;
        case "3":
          this.selectedAreaName = e.target.dataset.name;
          this.idList.area = e.target.dataset.id;
          this.idList.areaStr = this.selectedAreaName;
          this.postCodeAddress =
            this.selectedProvinceName + this.selectedCityName + this.selectedAreaName;
          // this.selectArea = false;
          this.selectAreaBoo = false;
          this.postCode = e.target.dataset.code;
          this.$emit("toggleShow", this.idList, this.postCode);
          break;
        default:
          break;
      }
    }, // 省市区三级联动
    selectedTitle(e) {
      let titleIndex = e.target.dataset.val;
      switch (titleIndex) {
        case "province":
          this.titleActive = 0;
          this.tabProvinceShow = true;
          this.tabCityShow = false;
          this.tabAreaShow = false;
          break;
        case "city":
          this.titleActive = 1;
          for (let key in this.cityList) {
            if (key == this.selectedVal) {
              this.cityName = pinyinSort(this.cityList[key], "name");
            }
          }
          this.tabProvinceShow = false;
          this.tabCityShow = true;
          this.tabAreaShow = false;
          break;
        case "area":
          this.titleActive = 2;
          for (let key in this.areaList) {
            if (key == this.selectedVal) {
              this.areaName = pinyinSort(this.areaList[key], "name");
            }
          }
          this.tabProvinceShow = false;
          this.tabCityShow = false;
          this.tabAreaShow = true;
          break;
        default:
          break;
      }
    } // 选择省市区标题切换显示
  }
};
</script>
<style scoped lang="scss">
.areaSelectInput {
  line-height: 32px;
  margin-top: 3px;
  width: 210px;
  border: 1px solid #dcdfe6;
  border-radius: 2px;
  padding: 0 14px;
  input::placeholder {
    color: #c0c4cc;
  }
  input {
    width: 100%;
  }

  i {
    position: absolute;
    left: 190px;
    top: 50%;
    transform: translate(0, -50%);
    color: #c0c4cc;
  }
  i:hover {
    color: #606266;
  }
  .area-inp {
    color: #606266;
    height: 28px;
    outline: none;
  }
  .area-inp:active {
    border: none;
  }
}
.area-select-box {
  width: 310px;
  height: 270px;
  border: 1px solid #d6d6d6;
  margin-top: -1px;
  position: absolute;
  background-color: #fff;
  left: 0;
  z-index: 999;
  overflow: auto;

  .area-select-title {
    width: 100%;
    li.area-select-name {
      float: left;
      width: 32.33%;
      height: 32px;
      line-height: 32px;
      text-align: center;
      border-bottom: 1px solid #d6d6d6;
      cursor: pointer;
    }
    li.area-select-name:nth-child(2) {
      border-left: 1px solid #d6d6d6;
      border-right: 1px solid #d6d6d6;
    }

    li.active {
      border-bottom: none;
      color: #ff7200;
    }
  }

  .area-select-container {

    flex-direction: row;
    width: 100%;
    height: 268px;
    padding-left: 10px;
    box-sizing: border-box;
    li {
      display: flex;
      width: 100%;
    }
    .area-sort {
      justify-items: flex-start;
      display: inline-block;
      width: 50px;
      height: 32px;
      vertical-align: top;
    }
    .area-detail {
      display: inline-block;
      width: 100%;
      min-height: 32px;

      .area-list {
        margin-right: 10px;
        cursor: pointer;
      }

      span.active {
        color: #ff7200;
      }
    }
  }
}
</style>
