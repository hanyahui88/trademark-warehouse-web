const fs = require('fs')
const path = require('path')

const routerSource = fs.readFileSync(
  path.join(__dirname, '../../src/router/index.js'),
  'utf8'
)

// 本地登录没有 Phoenix 网关注入 userIde，所有身份相关接口必须自己带上
describe('菜单/用户接口必须携带本系统登录人身份', () => {
  it('不存在无参调用', () => {
    expect(routerSource).not.toMatch(/getTopMenuTree\(\s*\)/)
    expect(routerSource).not.toMatch(/getUserRoleData\(\s*\)/)
  })

  it('统一使用 identityParams() 提供身份', () => {
    expect(routerSource).toMatch(/getTopMenuTree\(identityParams\(\)\)/)
    expect(routerSource).toMatch(/getUserRoleData\(identityParams\(\)\)/)
  })
})
