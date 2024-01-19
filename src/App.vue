<template>
  <div
    id="app"
    ref="main"
    :class="{'app-white': whiteBgRouter.includes($route.path)}"
  >
    <home-header v-if="!isDialog"></home-header>
    <div class="render-payload" v-if="!isDialog">
      <div class="breadCrumbName">{{ breadCrumbName }}</div>
      <router-view></router-view>
    </div>
    <router-view v-if="isDialog"></router-view>
  </div>
</template>
<script>
import { mapState } from 'vuex'
import HomeHeader from '@/components/home-header';

export default {
  components: {
    HomeHeader
  },
  data() {
    return {
      breadCrumbName: '商标仓库', // 面包屑名字
      whiteBgRouter: ['/brandInfo', '/nineGridShare'], // 背景为白色的
      isDialog: false
    }
  },
  computed: {
    ...mapState('userInfo', {

    }),
  },
  watch: {
    $route(newVal){
      let main = this.$refs.main;
      console.log(newVal);
      if (newVal.name === 'otherData') {
        this.isDialog = true;
      } else {
        this.isDialog = false;
      }
      main.scrollTo(0,0);
      this.breadCrumbName = newVal.meta.breadCrumbName || '商标仓库';
    }
  },
  methods: {

    backTop(){
      var target = 0,leader = 0,timer = null;
      clearInterval(timer);
      timer = setInterval(function(){
        // target 目标值 leader初始时是滚动的高度
        var step = (target - leader)/10;
        // 如果大于0向上取整小于0向下取整
        step = step > 0 ? Math.ceil(step) : Math.floor(step);
        // leader发生改变
        leader = leader + step;
        // 返回到哪一个地方
        window.scrollTo(0,leader);
        if (leader == target) {
        clearInterval(timer);
        }
      },30)
    },

  }
}
</script>
<style lang="scss" scoped>
#app {
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: left;
  color: #2c3e50;
  background-color: #f5f5f5;
  font-family: MicrosoftYaHei;
}
.render-payload {
  padding-top: 2px;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-width: 1440px;
}
#app.app-white {
  background-color: #fff;
}
.breadCrumbName{
  padding: 0 20px;
  line-height: 36px;
  height: 36px;
  background: #fff;
  margin-bottom: 10px;
}
</style>
