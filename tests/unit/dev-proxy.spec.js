const { match } = require('http-proxy-middleware/dist/context-matcher')
const config = require('../../vue.config.js')

describe('本地开发代理', () => {
  const proxy = config.devServer.proxy

  it('/warehouse 请求真的命中代理规则（dev-server 实际匹配逻辑）', () => {
    const hitKeys = Object.keys(proxy).filter(key => match(key, '/warehouse/user/login?x=1', {}))
    expect(hitKeys).toHaveLength(1)

    const rule = proxy[hitKeys[0]]
    expect(rule.target).toBe(process.env.API_TARGET || 'http://127.0.0.1:30600')
    expect(rule.changeOrigin).toBe(true)
    // 后端 context-path 也是 /warehouse，不能再重写掉前缀
    expect(rule.pathRewrite).toBeUndefined()
  })

  it('业务请求不再代理到 apre 网关或 UAA', () => {
    const prefixes = Object.keys(proxy)
    expect(prefixes.some(p => p.replace(/^\^/, '').startsWith('/api'))).toBe(false)
    expect(prefixes.some(p => p.replace(/^\^/, '').startsWith('/qdsuaa'))).toBe(false)
  })
})
