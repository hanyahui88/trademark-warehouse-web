jest.mock('@/apis/common/common', () => ({ login: jest.fn() }))

import { mount } from '@vue/test-utils'
import Vue from 'vue'
import ElementUI from 'element-ui'
import { login } from '@/apis/common/common'
import LoginPage from '@/views/login/index.vue'
import { readLocalSession } from '@/utils/session'

Vue.use(ElementUI)

const push = jest.fn()

const mountPage = () =>
  mount(LoginPage, {
    mocks: { $router: { push } },
    stubs: { transition: false },
  })

describe('登录页', () => {
  beforeEach(() => {
    login.mockReset()
    push.mockClear()
    localStorage.clear()
  })

  it('账密正确后保存本地会话并跳转欢迎页', async () => {
    login.mockResolvedValue({
      code: '00000',
      data: { token: 'tk1', userIde: 'ide1', name: '张三', phone: '13800000001' },
    })
    const wrapper = mountPage()

    await wrapper.find('input[name="phone"]').setValue('13800000001')
    await wrapper.find('input[name="password"]').setValue('123456')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
    expect(login).toHaveBeenCalledWith({ phone: '13800000001', password: '123456' })
    expect(readLocalSession()).toMatchObject({ token: 'tk1', userIde: 'ide1' })
    expect(push).toHaveBeenCalledWith('/dashboard')
  })

  it('登录失败时留在登录页且不写会话', async () => {
    login.mockResolvedValue({ code: 'S0201', msg: '登陆失败' })
    const wrapper = mountPage()

    await wrapper.find('input[name="phone"]').setValue('13800000001')
    await wrapper.find('input[name="password"]').setValue('wrong')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(readLocalSession()).toBeNull()
    expect(push).not.toHaveBeenCalled()
    expect(wrapper.find('.login-error').text()).toContain('登陆失败')
  })
})

function flushPromises() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}
