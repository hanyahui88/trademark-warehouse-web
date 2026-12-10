import { parseJsonSafely } from '@/utils/js/safeJson'

describe('JSON 安全解析', () => {
  it('合法 JSON 正常解析出原值', () => {
    expect(parseJsonSafely('[{"a":1}]', [])).toEqual([{ a: 1 }])
    expect(parseJsonSafely('{"a":1}', {})).toEqual({ a: 1 })
    expect(parseJsonSafely('123', 0)).toBe(123)
    expect(parseJsonSafely('false', true)).toBe(false)
  })

  it('空字符串/空白/非字符串输入返回回退值，不抛异常', () => {
    for (const raw of ['', '   ', undefined, null, 123, {}]) {
      expect(() => parseJsonSafely(raw, [])).not.toThrow()
      expect(parseJsonSafely(raw, [])).toEqual([])
    }
  })

  it('非法 JSON 返回回退值，不抛异常（九宫格分享页空数据崩溃回归）', () => {
    for (const raw of ['{oops', '[1,', 'undefined', 'NaN']) {
      expect(() => parseJsonSafely(raw, [])).not.toThrow()
      expect(parseJsonSafely(raw, [])).toEqual([])
    }
  })

  it('未提供回退值时返回 null', () => {
    expect(parseJsonSafely('')).toBeNull()
    expect(parseJsonSafely('{oops')).toBeNull()
  })

  it('字面量 "null" 解析为 null', () => {
    expect(parseJsonSafely('null', [])).toBeNull()
  })
})
