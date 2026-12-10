const mockGetTopMenuTree = jest.fn()

jest.mock('@/store', () => ({
  commit: jest.fn(),
  state: { userInfo: { commonInfo: {}, warehouseLoginInfoOffice: {} } },
}))

jest.mock('@/apis/common/common', () => ({
  getTopMenuTree: (...args) => mockGetTopMenuTree(...args),
  getUserRoleData: jest.fn().mockResolvedValue({ code: '00000', data: { menuList: [], departmentDtoList: [] } }),
  getUserInfo: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
}))

import router from '@/router'
import { saveLocalSession, clearLocalSession } from '@/utils/session'

const MENUS = [{ code: 'brand_dashboard', name: '工作台', href: '/dashboard', children: [] }]

describe('未匹配路由的兜底', () => {
  beforeEach(async () => {
    mockGetTopMenuTree.mockReset()
    clearLocalSession()
    if (!document.head.querySelector('title')) {
      document.head.appendChild(document.createElement('title'))
    }
    await router.push('/login')
  })

  it('已登录访问未定义路由时回落到工作台，而不是停在空白外壳', async () => {
    saveLocalSession({ token: 'tk1', userIde: 'ide1', name: '张三', phone: '13800000001' })
    mockGetTopMenuTree.mockResolvedValue({ code: '00000', data: MENUS })

    await router.push('/route-not-exist-e2e')

    expect(router.currentRoute.path).toBe('/dashboard')
  })

  it('未登录访问未定义路由时回落到登录页', async () => {
    await router.push('/some-random-path')

    expect(router.currentRoute.path).toBe('/login')
  })

  it('兜底路由不会吞掉已定义的业务路由', () => {
    const defined = ['/customerMag', '/trademarkWarehouse', '/basicSetting', '/singleOrderSta']

    for (const path of defined) {
      const { route } = router.resolve(path)
      expect(route.path).toBe(path)
      expect(route.matched.length).toBeGreaterThan(0)
      expect(route.matched[0].path).toBe(path)
    }
  })

  it('未定义路径解析后落到工作台', () => {
    expect(router.resolve('/route-not-exist-e2e').route.path).toBe('/dashboard')
    expect(router.resolve('/a/b/c/deep-link').route.path).toBe('/dashboard')
  })

  it('兜底规则位于路由表末尾，且重定向到工作台', () => {
    const routes = router.options.routes
    const fallback = routes[routes.length - 1]

    expect(fallback.path).toBe('*')
    expect(fallback.redirect).toBe('/dashboard')
  })
})
