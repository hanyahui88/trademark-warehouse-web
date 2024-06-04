<template>
  <van-popup
    v-model="show"
    round
    @close="close"
    :style="{ height: 'auto' }"
  >
    <div class="content-box">
        <div class="title">复制商标名</div>
        <textarea v-model="value" class="textarea"> </textarea>
        <div class="submit" @click="submit">确认复制</div>
        <div class="cancel" @click="close">取消</div>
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
    content: {
      type: String,
      value: ''
    }
  },
  data() {
    return {
      show: false,
      value: ""
    }
  },
  watch: {
    isShow(value) {
      this.show = value
      if (value) {
        this.value = this.content
      }
    }
  },
  methods: {
    copyTextToClipboard(text) {
      if (navigator.userAgent.match(/ipad|iphone/i)) {
        var el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        Toast('复制成功')
      } else {
        // 对于非 iOS 设备，可能需要使用其他方法或库，如 clipboard.js  
        // 这里只是简单示例，可能需要根据实际情况进行调整  
        if (document.queryCommandSupported('copy')) {
          var textarea = document.createElement('textarea');
          textarea.textContent = text;
          textarea.style.position = 'fixed'; // 避免页面滚动  
          document.body.appendChild(textarea);
          textarea.select();
          try {
            var successful = document.execCommand('copy');
            Toast('复制成功')
          } catch (err) {
            Toast('复制失败，请手动长按复制')
          }
          document.body.removeChild(textarea);
        }
      }
    },
    submit() {
      if (this.value) {
        this.copyTextToClipboard(this.value)
      } else {
        return Toast('内容不能为空')
      }
      this.close()
    },
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
*{
  box-sizing: border-box;
}
.content-box {
  width: 89.33vw;
  background: #ffffff;
  border-radius: 1.07vw;
  padding: 5.33vw 5.33vw 6.4vw 5.33vw ;
}

.content-box .title {
  font-weight: bold;
  font-size: 4.27vw;
  color: #222222;
  line-height: 4.8vw;
  text-align: center;
  margin-bottom: 5.33vw;
}

.content-box .textarea {
  border: none;
  outline: none;
  box-sizing: border-box;
  width: 100%;
  height: 50.93vw;
  font-size: 3.47vw;
  color: #222222;
  line-height: 5.33vw;
  text-align: justify;
  background: #f8f8f8;
  border-radius: 1.6vw;
  padding: 4.27vw;
  margin-bottom: 9.6vw;
}
.content-box .textarea::-webkit-scrollbar {
  display: none;
}
.content-box .submit {
  height: 10.67vw;
  background: linear-gradient(270deg, #ff8703 0%, #ff7200 100%);
  border-radius: 5.33vw;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4.27vw;
  color: #ffffff;
  line-height: 10.67vw;
  margin-bottom: 7.47vw;
}

.content-box .cancel {
  font-size: 4.27vw;
  color: #666666;
  line-height: 4.27vw;
  text-align: center;
}
</style>
