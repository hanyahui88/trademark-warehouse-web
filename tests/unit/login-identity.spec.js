import base from '@/utils/js/base'
import {
  saveLocalSession,
  identityParams,
  resolveUserId,
  clearLocalSession,
} from '@/utils/session'

const LOGIN_INFO_KEY = 'warehouseLoginInfoOffice_' + document.domain

function seedLoginInfo(userId) {
  localStorage.setItem(
    LOGIN_INFO_KEY,
    encodeURIComponent(JSON.stringify({ userId, userName: '张三', userPhone: '13800000000' }))
  )
}

describe('登录人加密 id（userIde / userIdStr）', () => {
  beforeEach(() => {
    localStorage.clear()
    clearLocalSession()
  })

  afterEach(() => {
    clearLocalSession()
    localStorage.removeItem(LOGIN_INFO_KEY)
  })

  it('刷新后 store 为空，公共参数仍从登录信息取到加密 id', () => {
    seedLoginInfo('ENC904')

    const param = base.getBaseParam()

    expect(param.userIde).toBe('ENC904')
    expect(param.userIdStr).toBe('ENC904')
  })

  it('本地会话里的 userIde 优先于缓存登录信息', () => {
    seedLoginInfo('ENC_OLD')
    saveLocalSession({ token: 't1', userIde: 'ENC_NEW', name: '张三', phone: '138' })

    expect(resolveUserId()).toBe('ENC_NEW')
  })

  it('未登录时公共参数里的身份为空', () => {
    const param = base.getBaseParam()

    expect(param.userIde).toBe('')
    expect(param.userIdStr).toBe('')
  })
})

describe('identityParams 同时携带两个身份字段', () => {
  afterEach(() => clearLocalSession())

  it('登录后同时返回 userIde 和 userIdStr', () => {
    saveLocalSession({ token: 't1', userIde: 'IDE123', name: '张三', phone: '13800000000' })

    expect(identityParams()).toEqual({ userIde: 'IDE123', userIdStr: 'IDE123' })
  })
})
