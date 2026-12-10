jest.mock('@/apis/common/common', () => ({ logout: jest.fn() }))

import { mount } from '@vue/test-utils'
import Vue from 'vue'
import ElementUI from 'element-ui'
import Vuex from 'vuex'
import HomeHeader from '@/components/home-header.vue'
import * as type from '@/store/mutation-types'
import { logout } from '@/apis/common/common'
import { saveLocalSession, readLocalSession, clearLocalSession } from '@/utils/session'

Vue.use(ElementUI)

const replace = jest.fn()

function flushPromises() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

function makeStore(userInfo) {
  return new Vuex.Store({
    modules: {
      userInfo: {
        namespaced: true,
        state: {
          warehouseLoginInfoOffice: userInfo,
          curPagePath: '',
          roleMenuList: [],
          rolePermissionList: [],
        },
        mutations: {
          [type.setLoginInfoOffice](state, payload) {
            state.warehouseLoginInfoOffice = payload
          },
          [type.setRoleMenuList](state, payload) {
            state.roleMenuList = payload
          },
          [type.setRolePermissionList](state, payload) {
            state.rolePermissionList = payload
          },
          [type.setCurPagePath](state, payload) {
            state.curPagePath = payload
          },
        },
      },
    },
  })
}

function mountHeader(userInfo) {
  const store = makeStore(userInfo)
  const wrapper = mount(HomeHeader, {
    store,
    mocks: {
      $router: { replace },
      $route: { meta: {} },
    },
    stubs: { 'el-menu': true, 'el-submenu': true, 'el-menu-item': true },
  })
  wrapper.vm.testStore = store
  return wrapper
}

describe('顶部栏登录态', () => {
  beforeEach(() => {
    localStorage.clear()
    clearLocalSession()
    logout.mockReset()
    replace.mockClear()
  })

  it('登录后右上角显示当前账号名字和退出按钮', () => {
    const wrapper = mountHeader({ userId: 'ENC1', userName: '张三', userPhone: '13800000001' })

    expect(wrapper.find('.nav-right').text()).toContain('张三')
    expect(wrapper.find('.logout-btn').exists()).toBe(true)
  })

  it('头像用名字首字，没有名字时用手机号后两位', () => {
    const named = mountHeader({ userId: 'ENC1', userName: '张三' })
    expect(named.find('.avatar').text()).toBe('张')

    const phoneOnly = mountHeader({ userId: 'ENC1', userName: '', userPhone: '13800000001' })
    expect(phoneOnly.find('.avatar').text()).toBe('01')
  })

  it('没有名字时用手机号兜底显示', () => {
    const wrapper = mountHeader({ userId: 'ENC1', userName: '', userPhone: '13800000001' })

    expect(wrapper.find('.nav-right').text()).toContain('13800000001')
  })

  it('未登录不显示账号与退出按钮', () => {
    const wrapper = mountHeader({})

    expect(wrapper.find('.logout-btn').exists()).toBe(false)
    expect(wrapper.find('.nav-right-user').exists()).toBe(false)
  })

  it('点击退出会调用后端退出接口、清空本地会话并回到登录页', async () => {
    logout.mockResolvedValue({ code: '00000' })
    saveLocalSession({ token: 'tk1', userIde: 'ENC1', name: '张三', phone: '13800000001' })
    const wrapper = mountHeader({ userId: 'ENC1', userName: '张三' })

    await wrapper.find('.logout-btn').trigger('click')
    await flushPromises()

    expect(logout).toHaveBeenCalled()
    expect(readLocalSession()).toBeNull()
    expect(replace).toHaveBeenCalledWith('/login')
    expect(wrapper.vm.testStore.state.userInfo.warehouseLoginInfoOffice).toEqual({})
  })

  it('后端退出接口失败也要清掉本地登录态', async () => {
    logout.mockRejectedValue(new Error('network'))
    saveLocalSession({ token: 'tk1', userIde: 'ENC1', name: '张三', phone: '13800000001' })
    const wrapper = mountHeader({ userId: 'ENC1', userName: '张三' })

    await wrapper.find('.logout-btn').trigger('click')
    await flushPromises()

    expect(readLocalSession()).toBeNull()
    expect(replace).toHaveBeenCalledWith('/login')
  })
})
