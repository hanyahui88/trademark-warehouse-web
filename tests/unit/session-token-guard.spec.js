import {
  saveLocalSession,
  clearLocalSession,
  readTokenValue,
  acceptTokenFromQuery,
} from '@/utils/session'

const LOGIN_DATA = { token: 'existing-token', userIde: 'IDE123', name: '张三', phone: '13800000001' }

describe('会话 token 的 URL 注入', () => {
  afterEach(() => {
    clearLocalSession()
    localStorage.removeItem('whTokenValue')
  })

  it('URL 带有效 qdsToken 时写入本地会话 token', () => {
    expect(acceptTokenFromQuery('tok-from-url')).toBe(true)
    expect(readTokenValue()).toBe('tok-from-url')
  })

  it('URL 未带 qdsToken 时保留已有 token（弹窗专用页被直接打开的场景）', () => {
    saveLocalSession(LOGIN_DATA)

    expect(acceptTokenFromQuery(undefined)).toBe(false)
    expect(readTokenValue()).toBe('existing-token')
  })

  it("qdsToken 为 'undefined' / 'null' / 空白时一律视为无效，不覆盖已有会话", () => {
    saveLocalSession(LOGIN_DATA)

    for (const invalid of [null, '', '   ', 'undefined', 'null', 'NULL']) {
      expect(acceptTokenFromQuery(invalid)).toBe(false)
    }
    expect(readTokenValue()).toBe('existing-token')
  })

  it('没有任何会话时也拒绝无效 token，token 读取返回空串而非 undefined', () => {
    expect(acceptTokenFromQuery('undefined')).toBe(false)
    expect(readTokenValue()).toBe('')
  })
})
