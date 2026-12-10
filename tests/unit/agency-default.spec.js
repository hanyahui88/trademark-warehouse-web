import { resolveAgencyId, resolveAgencyName } from '@/config/agency'
import base from '@/utils/js/base'

describe('机构信息默认值（单机部署写死 15991）', () => {
  beforeEach(() => localStorage.clear())

  it('没有主站注入时返回写死的机构', () => {
    expect(resolveAgencyId()).toBe('15991')
    expect(resolveAgencyName()).toBe('广东中圆知识产权有限公司')
  })

  it('所有请求的公共参数都带上机构', () => {
    const param = base.getBaseParam()
    expect(param.agencyId).toBe('15991')
    expect(param.agencyName).toBe('广东中圆知识产权有限公司')
  })

  it('localStorage 里是 "null"/空串时仍回落到写死值', () => {
    localStorage.setItem('storageWhAgencyId', 'null')
    localStorage.setItem('storageWhAgencyName', '')
    expect(resolveAgencyId()).toBe('15991')
    expect(resolveAgencyName()).toBe('广东中圆知识产权有限公司')
  })

  it('主站注入的机构优先（嵌入式部署行为不变）', () => {
    localStorage.setItem('storageWhAgencyId', '888')
    localStorage.setItem('storageWhAgencyName', '某代理机构')
    expect(base.getBaseParam().agencyId).toBe('888')
    expect(base.getBaseParam().agencyName).toBe('某代理机构')
  })
})

describe('机构参数输出（供查询对象与 URL 拼接复用）', () => {
  beforeEach(() => localStorage.clear())

  it('默认情况下输出写死机构的参数对象', async () => {
    const { agencyParams } = await import('@/config/agency')
    expect(agencyParams()).toEqual({
      agencyId: '15991',
      agencyName: '广东中圆知识产权有限公司',
    })
  })

  it('默认情况下输出写死机构的 URL 查询串', async () => {
    const { agencyQueryString } = await import('@/config/agency')
    expect(agencyQueryString()).toBe('agencyId=15991&agencyName=广东中圆知识产权有限公司')
  })
})

describe('内嵌部署的机构隔离', () => {
  beforeEach(() => localStorage.clear())

  function asEmbedded(fn) {
    const originalTop = window.top
    Object.defineProperty(window, 'top', { value: {}, configurable: true })
    try {
      return fn()
    } finally {
      Object.defineProperty(window, 'top', { value: originalTop, configurable: true })
    }
  }

  it('被主站内嵌且主站未注入机构时，不冒用 15991', () => {
    asEmbedded(() => {
      expect(resolveAgencyId()).toBe('')
      expect(resolveAgencyName()).toBe('')
      expect(base.getBaseParam().agencyId).toBe('')
    })
  })

  it('被主站内嵌但主站注入了机构时，用注入值', () => {
    asEmbedded(() => {
      localStorage.setItem('storageWhAgencyId', '888')
      localStorage.setItem('storageWhAgencyName', '某代理机构')
      expect(resolveAgencyId()).toBe('888')
      expect(resolveAgencyName()).toBe('某代理机构')
    })
  })
})
