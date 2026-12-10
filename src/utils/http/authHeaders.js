import { isValidTokenValue } from '@/utils/session'

/**
 * 构造请求鉴权头。
 *
 * token 无效（缺失/空/字符串 "undefined"、"null"）时返回空对象，即不发送鉴权头，
 * 让后端按「无 token」返回 S0203，而不是把一个假 token 发过去被判成「会话过期」S0202。
 * 这两种码在前端的处理路径不同：S0203 走网关/登录跳转，S0202 会触发守卫清空本地会话。
 */
export function buildAuthHeaders(tokenValue) {
  if (!isValidTokenValue(tokenValue)) {
    return {}
  }
  const token = tokenValue.trim()
  return { token: token, qdsToken: token }
}

export default buildAuthHeaders
