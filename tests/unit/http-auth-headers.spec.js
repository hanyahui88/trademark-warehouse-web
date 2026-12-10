import { buildAuthHeaders } from '@/utils/http/authHeaders'

describe('请求鉴权头构造', () => {
  it('token 有效时同时带 token 与 qdsToken 头', () => {
    expect(buildAuthHeaders('abc123')).toEqual({ token: 'abc123', qdsToken: 'abc123' })
  })

  it('token 为 undefined/null/空串时不发送任何鉴权头', () => {
    for (const invalid of [undefined, null, '', '   ', 0, {}]) {
      expect(buildAuthHeaders(invalid)).toEqual({})
    }
  })

  it("token 为字符串 'undefined'/'null' 时不发送鉴权头（全站登出回归）", () => {
    for (const invalid of ['undefined', 'null', 'NULL', ' undefined ']) {
      expect(buildAuthHeaders(invalid)).toEqual({})
    }
  })

  it('token 两侧空白被裁剪后发送', () => {
    expect(buildAuthHeaders('  real-token  ')).toEqual({ token: 'real-token', qdsToken: 'real-token' })
  })
})
