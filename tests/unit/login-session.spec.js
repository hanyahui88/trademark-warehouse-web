import { saveLocalSession, identityParams, clearLocalSession } from '@/utils/session'

describe('本地登录会话', () => {
  afterEach(() => clearLocalSession())

  it('登录后 identityParams 带回后端返回的 userIde', () => {
    saveLocalSession({ token: 't1', userIde: 'IDE123', name: '张三', phone: '13800000000' })
    expect(identityParams()).toEqual({ userIde: 'IDE123', userIdStr: 'IDE123' })
  })

  it('未登录时返回空对象，保持主站网关链路行为', () => {
    expect(identityParams()).toEqual({})
  })
})
