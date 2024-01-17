<template>
  <div id="niceAllType">
    <div class="form-info">
      {{ checkedSmallType }}
      <ul class="nice-classify">
        <li v-for="(item, index) in intClsListCy" :key="item.id"
          :class="{ 'active': item.active, 'haveData': item.have > 0 }" @click.stop="clickActive(item, index)">
          <el-tooltip trigger="hover" placement="top-start" effect="light" popper-class="risk-popper-pop-my">
            <template #content>
              <div v-for="(it, i) in item.children" :key="it" @click.stop="clickActiveType(it, i, item)"
                class="nice-classify-small-type" :class="{ 'active': checkedSmallType.includes(it) }">{{ it }}</div>
            </template>
            <span>{{ item.fullName }}</span>
          </el-tooltip>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
  export default {
    name: '',
    components: {},
    data() {
      return {

      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let arr = []
          this.checkedSmallType.map((it) => {
            if (!item.children.includes(it)) arr.push(it)
          })
          this.checkedSmallType = [...arr]
          let index = this.checkedSmallType.indexOf(String(item.id));
          if (index !== -1) {
            this.checkedSmallType.splice(index, 1);
          }
          item.have = 0
        } else {
          item.active = true
          item.have = item.children.length
          this.checkedSmallType = [...this.checkedSmallType, ...item.children]
          this.checkedSmallType.push(String(item.id))
        }
        const setData = new Set(this.checkedSmallType);
        this.checkedSmallType = [...setData];
      },
      // 小类
      clickActiveType(it, index, item) {
        const idx = this.checkedSmallType.indexOf(it)
        if (idx != -1) {
          this.checkedSmallType.splice(idx, 1)
          item.have -= 1
          item.active = false
          return
        } else {
          this.checkedSmallType.push(it)
          item.have += 1
          if (item.have == item.children.length) {
            item.active = true
          }
        }
      }
    },
  }
</script>

<style lang='scss' scoped>
  .nice-classify {
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 12px;

    li {
      float: left;
      cursor: pointer;

      span {
        width: 96px;
        height: 32px;
        line-height: 32px;
        padding-left: 8px;
        border: 1px solid #e4e4e4;
        margin-left: -1px;
        margin-top: -1px;
        display: block;
        text-align: left;
      }
    }

    .active span {
      position: relative;
      background: #ff7200;
      border-radius: 1px 0px 0px 0px;
      color: #fff;
    }

    .haveData {
      border-color: #ffb072;
      color: #ff7200;
      background: #FFF0E5;
    }
  }
</style>
<style lang="scss">
  .risk-popper-pop-my {
    width: 305px !important;
    padding: 10px;
    background: #FFFFFF;
    box-shadow: 0px 0px 6px 2px rgba(12, 27, 50, 0.1);
    transform: translateY(12px);

    .nice-classify-small-type {
      display: inline-block;
      width: 48px;
      background: #FFF3F2;
      border-radius: 12px;
      font-size: 12px;
      font-family: MicrosoftYaHei;
      color: #666;
      text-align: center;
      margin: 0 4px 8px;
      cursor: pointer;
    }

    .active {
      background: #ff7200;
      color: #fff;
    }
  }
</style>