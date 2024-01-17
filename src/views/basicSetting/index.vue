<template>
  <div id="basicSetting">
    <div class="tradeMenu">
      <el-menu default-active="1" @select="handleSelect">
        <el-menu-item index="1">
          <span slot="title">商标属性</span>
        </el-menu-item>
        <el-menu-item index="2">
          <span slot="title">所属标签</span>
        </el-menu-item>
        <el-menu-item index="3">
          <span slot="title">字库属性</span>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="basicSettingTable">
      <basic-setting v-if="active == '1'"></basic-setting>
      <belong-label v-if="active == '2'"></belong-label>
      <font-libprop v-if="active == '3'"></font-libprop>
    </div>
  </div>
</template>

<script>
  import basicSetting from "./brandAttr.vue";
  import belongLabel from "./belongLabel.vue";
  import fontLibprop from "./fontLibProp.vue";
  export default {
    name: '',
    components: {
      basicSetting,
      belongLabel,
      fontLibprop,
    },
    data() {
      return {
        active:'1'
      };
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},

    methods: {
    handleSelect (index) {
      this.active = index;
    }
  },
  }
</script>

<style lang='scss' scoped>
  #basicSetting {
    height: calc(100vh - 110px);
    display: flex;
    flex-direction: row;
    font-size: 12px;

    .tradeMenu {
      display: inline-block;
      width: 20%;
      height: 100%;
      background-color: #fff;
    }

    .basicSettingTable {
      margin-left: 10px;
      padding: 10px;
      box-sizing: border-box;
      background: #fff;
      width: 100%;
      font-size: 12px;
    }
  }
</style>