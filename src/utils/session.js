import base from '@/utils/js/base'

// 本地账密登录会话：与主站 UAA 注入的 ?qdsToken= 链路并存、互不覆盖
const SESSION_KEY = 'whLocalSession'
const LOGIN_INFO_KEY = 'warehouseLoginInfoOffice_' + document.domain
const SESSION_TTL_DAYS = 7

// 保存会话，并回填既有链路读取的两个键（请求头 token、守卫的登录态判断）
export function saveLocalSession(data) {
  const session = {
    token: data.token,
    userIde: data.userIde,
    name: data.name || '',
    phone: data.phone || '',
  }
  base.localStorageSet(SESSION_KEY, session, SESSION_TTL_DAYS)
  base.localStorageSet('whTokenValue', session.token, SESSION_TTL_DAYS)

  const loginInfo = encodeURIComponent(
    JSON.stringify({
      userId: session.userIde,
      userName: session.name,
      userPhone: session.phone,
      userImg: '',
    })
  )
  base.setCookie(LOGIN_INFO_KEY, loginInfo, SESSION_TTL_DAYS)
  localStorage.setItem(LOGIN_INFO_KEY, loginInfo)

  return session
}

export function readLocalSession() {
  const session = base.localStorageGet(SESSION_KEY)
  if (!session || !session.token || !session.userIde) {
    return null
  }
  return session
}

export function clearLocalSession() {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem('whTokenValue')
  localStorage.removeItem(LOGIN_INFO_KEY)
  base.clearCookie(LOGIN_INFO_KEY)
}

// 登录信息缓存（登录时写入，userId 存的是加密后的用户 id）。
// 刷新页面后 store 会丢，需要从这里恢复。
export function readLoginInfo() {
  const raw =
    base.getCookie(LOGIN_INFO_KEY) || localStorage.getItem(LOGIN_INFO_KEY)
  if (!raw || raw === 'undefined' || raw === 'null') {
    return null
  }
  try {
    return JSON.parse(decodeURIComponent(raw))
  } catch (e) {
    return null
  }
}

// 登录人的加密 id：本地会话优先；刷新后用登录信息缓存兜底（不能返回明文 id）
export function resolveUserId() {
  const session = readLocalSession()
  if (session && session.userIde) {
    return session.userIde
  }
  const loginInfo = readLoginInfo()
  return (loginInfo && loginInfo.userId) || ''
}

// 业务接口的登录人身份：后端会对 userIde / userIdStr 做 AES 解密，
// 两个字段都必须是登录返回的加密 id。
// 完全没有登录信息（未登录）时返回空对象，交给主站网关处理。
export function identityParams() {
  const userId = resolveUserId()
  return userId ? { userIde: userId, userIdStr: userId } : {}
}

// 会话 token 读取：whTokenValue 由 base.localStorageSet 带过期时间存储，
// 过期/缺失时统一返回空串，避免调用方拿到 null/undefined 后当成有效值发出去
export function readTokenValue() {
  const token = base.localStorageGet('whTokenValue')
  return typeof token === 'string' && token ? token : ''
}

// URL 注入的 token 只有确实有效时才允许覆盖本地会话。
// 弹窗专用页（如 /otherData）被菜单直连/刷新/收藏夹打开时 query 上没有 qdsToken，
// 若无条件写入会把有效 token 覆盖成 undefined，随后所有请求带着字符串 "undefined"
// 打到后端拿到 S0202，守卫再清空会话 → 整个应用（含其它标签页）被登出。
const INVALID_TOKEN_LITERALS = ['undefined', 'null', '']

export function isValidTokenValue(token) {
  if (typeof token !== 'string') return false
  const trimmed = token.trim()
  return !!trimmed && INVALID_TOKEN_LITERALS.indexOf(trimmed.toLowerCase()) === -1
}

export function acceptTokenFromQuery(qdsToken) {
  if (!isValidTokenValue(qdsToken)) {
    return false
  }
  base.localStorageSet('whTokenValue', qdsToken.trim(), SESSION_TTL_DAYS)
  return true
}
