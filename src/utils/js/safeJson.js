/**
 * 安全解析 JSON 字符串。
 *
 * 接口在「无数据」时经常返回空串或 null，直接 JSON.parse 会抛
 * SyntaxError: Unexpected end of JSON input 并把整页打挂（九宫格分享页曾如此）。
 * 解析失败或入参不是字符串时返回调用方给的回退值。
 */
export function parseJsonSafely(raw, fallback) {
  const fallbackValue = arguments.length > 1 ? fallback : null
  if (typeof raw !== 'string' || !raw.trim()) {
    return fallbackValue
  }
  try {
    return JSON.parse(raw)
  } catch (e) {
    return fallbackValue
  }
}

export default parseJsonSafely
