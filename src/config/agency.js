// 单机/本地部署的默认机构：主站会通过 storageWhAgencyId / storageWhAgencyName 注入，
// 没有注入时（本地账号密码登录）统一用这家机构，避免业务接口拿到空 agencyId。
export const DEFAULT_AGENCY_ID = '15991'
export const DEFAULT_AGENCY_NAME = '广东中圆知识产权有限公司'

// localStorage 里可能是空串、"null"、"undefined"（旧代码直接 setItem 了变量），统一当作未注入
function pick(key, fallback) {
  const value = localStorage.getItem(key)
  if (value === null) {
    return fallback
  }
  const trimmed = String(value).trim()
  if (!trimmed || trimmed === 'null' || trimmed === 'undefined') {
    return fallback
  }
  return trimmed
}

// 只有独立部署（自己打开一个窗口）才允许兜底到写死的机构；
// 被主站 iframe 内嵌时机构必须由主站注入，否则宁可保持为空也不能冒用别家机构。
function isStandalone() {
  return typeof window === 'undefined' || window.self === window.top
}

export function resolveAgencyId() {
  return pick('storageWhAgencyId', isStandalone() ? DEFAULT_AGENCY_ID : '')
}

export function resolveAgencyName() {
  return pick('storageWhAgencyName', isStandalone() ? DEFAULT_AGENCY_NAME : '')
}

// 查询对象里直接展开：{ ...agencyParams() }
export function agencyParams() {
  return {
    agencyId: resolveAgencyId(),
    agencyName: resolveAgencyName(),
  }
}

// 手工拼 URL 时使用：`...?x=1&${agencyQueryString()}`
export function agencyQueryString() {
  const { agencyId, agencyName } = agencyParams()
  return `agencyId=${agencyId}&agencyName=${agencyName}`
}
