/**
 * 与主站宿主页面的通信桥。
 *
 * 本系统既可以独立部署，也可以被主站以 iframe 内嵌。内嵌时登出需要通知父窗口，
 * 但独立部署时 window.parent === window，直接 postMessage 等于「给自己发消息」，
 * 会被 main.js 里的 message 监听器收到并清空登录态 —— 于是任何一次会话校验失败
 * 都会演变成一次自我登出（并连带清掉同源其它标签页的会话）。
 *
 * 宿主窗口属于外部边界，统一通过参数注入，便于测试。
 */
export function isEmbeddedInHost(win) {
  const target = win || window
  try {
    return target.self !== target.top
  } catch (e) {
    // 跨域访问 window.top 可能抛异常，此时按内嵌处理反而危险，保守当作独立部署
    return false
  }
}

export function notifyHostLogout(win) {
  const target = win || window
  if (!isEmbeddedInHost(target)) {
    return false
  }
  try {
    target.parent.postMessage('logout', '*')
    return true
  } catch (e) {
    // 父窗口跨域不可达时忽略：本地登出仍然会继续执行
    return false
  }
}

export default { isEmbeddedInHost, notifyHostLogout }
