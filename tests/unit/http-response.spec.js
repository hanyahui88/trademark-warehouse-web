import { isOkResponse, responseData } from '@/utils/http/response'

describe('接口响应取值', () => {
  it('code 为 00000 时判定为成功', () => {
    expect(isOkResponse({ code: '00000', data: [] })).toBe(true)
  })

  it('业务失败码、空响应、非 00000 一律判定为失败', () => {
    for (const res of [undefined, null, {}, { code: 'A0001' }, { code: 'A0004' },
                       { code: 'S0202', msg: 'token过期' }, { code: 200 }, 'oops']) {
      expect(isOkResponse(res)).toBe(false)
    }
  })

  it('成功且有数据时原样返回 data', () => {
    expect(responseData({ code: '00000', data: [{ a: 1 }] }, [])).toEqual([{ a: 1 }])
    expect(responseData({ code: '00000', data: { idStr: 'XZ' } }, {})).toEqual({ idStr: 'XZ' })
  })

  it('业务失败时返回回退值而非 null（用户管理 data.forEach 崩溃回归）', () => {
    expect(responseData({ code: 'A0001', msg: '系统遇到一点小障碍，请稍后重试' }, [])).toEqual([])
    expect(responseData({ code: 'S0202', msg: 'token过期' }, {})).toEqual({})
    expect(responseData(undefined, [])).toEqual([])
  })

  it('成功但 data 为 null/undefined 时返回回退值（商标详情 res.data.idStr 崩溃回归）', () => {
    expect(responseData({ code: '00000', data: null }, {})).toEqual({})
    expect(responseData({ code: '00000' }, [])).toEqual([])
  })

  it('未提供回退值时返回 null', () => {
    expect(responseData({ code: 'A0001' })).toBeNull()
    expect(responseData({ code: '00000', data: null })).toBeNull()
  })

  it('data 为假值但合法时（0/false/空串）原样返回', () => {
    expect(responseData({ code: '00000', data: 0 }, 99)).toBe(0)
    expect(responseData({ code: '00000', data: false }, true)).toBe(false)
    expect(responseData({ code: '00000', data: '' }, 'x')).toBe('')
  })
})
