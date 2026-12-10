const mockCommits = []
const mockGetTopMenuTree = jest.fn()

jest.mock('@/store', () => ({
  commit: (name, payload) => mockCommits.push([name, payload]),
  state: { userInfo: { commonInfo: {} } },
}))

jest.mock('@/apis/common/common', () => ({
  getTopMenuTree: (...args) => mockGetTopMenuTree(...args),
  getUserRoleData: jest.fn().mockResolvedValue({ code: '00000', data: { menuList: [], departmentDtoList: [] } }),
  getUserInfo: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
  getLoginInfo: jest.fn(),
  queryConstantOptimizeInfo: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
}))

import router from '@/router'
import { saveLocalSession, clearLocalSession } from '@/utils/session'

const MENUS = [{ code: 'brand_dashboard', name: '控制台', children: [] }]

const goToDashboard = () => router.push('/dashboard')

describe('欢迎页的菜单来源', () => {
  beforeEach(async () => {
    mockCommits.length = 0
    mockGetTopMenuTree.mockReset()
    clearLocalSession()
    if (!document.head.querySelector('title')) {
      document.head.appendChild(document.createElement('title'))
    }
    // 回到中立起点：vue-router 对同路径 push 会按重复导航中止，守卫不再执行
    await router.push('/login')
  })

  it('本地登录会话存在时，菜单请求带上会话里的 userIde 并灌入 roleMenuList', async () => {
    saveLocalSession({ token: 'tk1', userIde: 'ide1', name: '张三', phone: '13800000001' })
    mockGetTopMenuTree.mockResolvedValue({ code: '00000', data: MENUS })

    await goToDashboard()

    expect(mockGetTopMenuTree).toHaveBeenCalledWith({ userIde: 'ide1', userIdStr: 'ide1' })
    expect(mockCommits).toContainEqual(['userInfo/setRoleMenuList', MENUS])
  })

  it('已有登录缓存（主站写入的加密 id）时，菜单请求同样带上两个身份字段', async () => {
    localStorage.setItem('whTokenValue', JSON.stringify({ ldata: 'uaa-token', expire: null }))
    localStorage.setItem(
      'warehouseLoginInfoOffice_' + document.domain,
      encodeURIComponent(JSON.stringify({ userId: 'uaa-uid', userName: '', userPhone: '', userImg: '' }))
    )
    mockGetTopMenuTree.mockResolvedValue({ code: '00000', data: MENUS })

    await goToDashboard()

    expect(mockGetTopMenuTree).toHaveBeenCalledWith({ userIde: 'uaa-uid', userIdStr: 'uaa-uid' })
  })

  it('独立部署且没有会话时，访问欢迎页被导向登录页', async () => {
    await goToDashboard()

    expect(router.currentRoute.path).toBe('/login')
    expect(mockGetTopMenuTree).not.toHaveBeenCalled()
  })
})
