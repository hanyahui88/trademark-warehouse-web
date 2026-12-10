/**
 * 统一响应取值。
 *
 * 后端所有异常都包成 HTTP 200 + 业务码（A0001/A0004/S0202...），
 * 而 utils/http 的响应拦截器只弹提示、仍把整个响应体 resolve 出去，
 * 于是每个调用点都要自己判空 —— 漏判就是「data.forEach is not a function」
 * 「Cannot read properties of undefined (reading 'idStr')」这类整页崩溃。
 * 这里把判空收敛成两个函数，调用方拿到的永远是可用值。
 */
export function isOkResponse(res) {
  return !!res && typeof res === 'object' && res.code === '00000'
}

export function responseData(res, fallback) {
  const fallbackValue = arguments.length > 1 ? fallback : null
  if (!isOkResponse(res) || res.data === null || res.data === undefined) {
    return fallbackValue
  }
  return res.data
}

export default { isOkResponse, responseData }
