<template>
  <van-popup
    v-model="show"
    closeable
    position="bottom"
    round
    @close="close"
    :style="{ height: '90%' }"
  >
    <div class="box">
      <div class="header">九宫格设置</div>
       <div class="scroll-div">
      <div class="part">
          <div class="label">标题</div>
          <div class="value">
              <input class="input" v-model="configObj.title" type="text" />
          </div>
      </div>
      <div class="part">
          <div class="label">布局</div>
          <div class="layout">
              <div class="input-number">
                  <div class="reduce" @click="reduceRow">
                      <img src="@/assets/images/wechat-grid-share/icon-cut-num.svg" class="icon" />
                  </div>
                  <div class="value">{{configObj.row}} 行</div>
                  <div class="add" @click="addRow">
                      <img src="@/assets/images/wechat-grid-share/icon-add-num.svg" class="icon" />
                  </div>
              </div>
              <div class="input-number">
                  <div class="reduce" @click="reduceCol">
                      <img src="@/assets/images/wechat-grid-share/icon-cut-num.svg" class="icon" />
                  </div>
                  <div class="value">{{configObj.col}} 列</div>
                  <div class="add" @click="addCol">
                      <img src="@/assets/images/wechat-grid-share/icon-add-num.svg" class="icon" />
                  </div>
              </div>
          </div>
      </div>
      <div class="part">
          <div class="label">显示信息</div>
          <div class="show-item-info">
              <div class="item" :class="item.checked ? 'checked' :''" @click="checkShowItemInfo(index)" v-for="(item,index) in configObj.showItemInfo" :key="index">{{item.label}}</div>
          </div>
      </div>
      <div class="part">
          <div class="label">联系人</div>
          <div class="value">
              <input class="input" v-model="configObj.users" type="text" maxlength="50" placeholder="请输入联系人" />
          </div>
      </div>
      <div class="part">
          <div class="label">联系方式</div>
          <div class="value">
              <input class="input" v-model="configObj.phoneNo" type="text" maxlength="11" placeholder="请输入联系方式" />
          </div>
      </div>
      <div class="part">
          <div class="label">商标排序</div>
          <div class="brand-sort">
              <div class="item" :class="item.checked ? 'checked' :''" @click="checkBrandSort(index)" v-for="(item,index) in configObj.brandSort" :key="index">{{item.label}}</div>
          </div>
      </div>
      <div class="part">
          <div class="label">同名多类</div>
          <div class="same-name">
              <div class="item" :class="configObj.filterSameName ? 'checked' :''" @click="checkFilterSameName">过滤同名多类</div>
          </div>
      </div>
     </div>
     <div class="footer">
        <div class="btn" @click="submit">下一步</div>
    </div>
    </div>
</van-popup>
</template>

<script>
import { Toast } from 'vant';
export default {
  props: {
    isShow: {
      type: Boolean,
      value: false
    },
    config: {
      type: Object,
      value: {}
    }
  },
  data() {
    return {
      show: false,
      configObj: {}
    }
  },
  watch: {
    isShow(value) {
      this.show = value
      if (value) {
        this.configObj = JSON.parse(JSON.stringify(this.config))
      }
    }
  },
  methods: {
    reduceRow() {
      if (this.configObj.row <= 1) {
        this.$set(this.configObj, 'row', 1)
        Toast('最小行数为1');
      } else {
        this.$set(this.configObj, 'row', this.configObj.row - 1)
      }
    },
    addRow() {
      if (this.configObj.row >= 20) {
        this.$set(this.configObj, 'row', 20)
        Toast('最大行数为20');
      } else {
        this.$set(this.configObj, 'row', this.configObj.row + 1)
      }
    },
    reduceCol() {
      if (this.configObj.col <= 1) {
        this.$set(this.configObj, 'col', 1)
        Toast('最小列数为1');
      } else {
        this.$set(this.configObj, 'col', this.configObj.col - 1)
      }
    },
    addCol() {
      if (this.configObj.col >= 20) {
        this.$set(this.configObj, 'col', 20)
        Toast('最大行数为20');
      } else {
        this.$set(this.configObj, 'col', this.configObj.col + 1)
      }
    },
    checkShowItemInfo(index) {
      this.$set(this.configObj.showItemInfo[index], 'checked', !this.configObj.showItemInfo[index]['checked'])
    },
    checkBrandSort(index) {
      let brandSort = this.configObj.brandSort
      brandSort.forEach((item, ind) => {
        if (index == ind) {
          item.checked = true
        } else {
          item.checked = false
        }
      })
      this.$set(this.configObj, 'brandSort', brandSort)
    },
    checkFilterSameName() {
      this.$set(this.configObj, 'filterSameName', !this.configObj.filterSameName)
    },
    checkEmpty(value) {
      if (Array.isArray(value)) {
        return value.length === 0
      } else {
        return !(value !== null && value !== '' && value !== undefined)
      }
    },
    submit() {
      if (this.checkEmpty(this.configObj.title)) {
        return Toast('标题不能为空');
      }
      if (this.checkEmpty(this.configObj.users)) {
        return Toast('联系人不能为空');
      }
      if (this.checkEmpty(this.configObj.phoneNo)) {
        return Toast('联系方式不能为空');
      }
      if (!/^1[3-9]\d{9}$/.test(this.configObj.phoneNo)) {
        return Toast('联系方式格式错误');
      }
      localStorage.setItem('gridShareContactInfo', JSON.stringify({
        users: this.configObj.users,
        phoneNo: this.configObj.phoneNo
      }))
      this.$emit('submit', this.configObj)
      this.close()
    },
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}
input {
  border: none;
  outline: none;
}
.box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.header {
  text-align: center;
  font-weight: bold;
  font-size: 4.27vw;
  color: #222222;
  line-height: 5.87vw;
  padding: 5.33vw 0 6.4vw;
}
.scroll-div {
  flex: 1 1 1px;
  width: 100%;
  padding: 0 4.53vw 0 5.33vw;
  overflow-y: auto;
}

.scroll-div ::-webkit-scrollbar {
  display: none;
}

.part {
  width: 100%;
  padding-bottom: 6.4vw;
}
.part > div:nth-of-type(2) {
  width: 100%;
}
.part .label {
  font-weight: bold;
  font-size: 3.73vw;
  color: #222222;
  line-height: 3.73vw;
  margin-bottom: 4.27vw;
}

.part .input {
  box-sizing: border-box;
  width: 100%;
  height: 9.6vw;
  background: #f6f6f6;
  border-radius: 1.6vw;
  font-weight: 400;
  font-size: 3.73vw;
  color: #222222;
  line-height: 9.6vw;
  padding: 0 4.27vw;
}

.part .show-item-info,
.part .brand-sort {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 8.53vw;
  line-height: 8.53vw;
  grid-gap: 2.13vw 2.13vw;
}

.part .show-item-info .item,
.part .brand-sort .item,
.part .same-name .item {
  text-align: center;
  background: #f6f6f6;
  border-radius: 4.27vw;
  font-size: 3.47vw;
  color: #222222;
  border: 1px solid #f6f6f6;
}

.part .show-item-info .item.checked,
.part .brand-sort .item.checked,
.part .same-name .item.checked {
  background: #fff6ed;
  border-radius: 4.27vw;
  border: 1px solid #ffb374;
  color: #ff7200;
}

.part .same-name {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: 8.53vw;
  line-height: 8.53vw;
  grid-gap: 2.13vw 2.13vw;
}

.part .layout {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: 9.6vw;
  line-height: 8.53vw;
  grid-gap: 0 4vw;
}

.part .layout .input-number {
  display: flex;
  align-items: center;
  border-radius: 1.6vw;
  border: 1px solid #e4e4e4;
}

.part .layout .input-number .reduce,
.part .layout .input-number .add {
  width: 9.87vw;
  display: flex;
  align-items: center;
  justify-content: center;
}

.part .layout .input-number .reduce .icon,
.part .layout .input-number .add .icon {
  width: 4.27vw;
  height: 4.27vw;
}

.part .layout .input-number .value {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  border-right: 1px solid #e4e4e4;
  border-left: 1px solid #e4e4e4;
}

.footer {
  width: 100%;
  padding: 2.67vw;
  border-top: 1px solid #eee;
}

.footer .btn {
  width: 100%;
  height: 10.67vw;
  background: linear-gradient(270deg, #ff8703 0%, #ff7200 100%);
  border-radius: 5.33vw;
  text-align: center;
  line-height: 10.67vw;
  font-size: 4.27vw;
  color: #ffffff;
}
</style>