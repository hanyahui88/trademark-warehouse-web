export default {
  install (Vue) {
    // 防止重复点击
    Vue.directive('preventReClick', {
      inserted(el, binding) {
        el.addEventListener("click", () => {
          if (!el.disabled) {
            // 添加禁用样式类
            el.classList.add("is-disabled")
            el.disabled = true
            setTimeout(() => {
              el.disabled = false
              // 移除禁用样式类
              el.classList.remove("is-disabled")
            }, binding.value || 1000)
          }
        })
      }
    })
  }
}