jest.mock('@/apis/common/common', () => ({
  zyImgUpload: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
}))
jest.mock('@/apis/trademarkSales/consultMag', () => ({
  addSaleApplicant: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
  updateSaleApplicant: jest.fn().mockResolvedValue({ code: '00000', data: {} }),
}))

import { mount, createLocalVue } from '@vue/test-utils'
import ElementUI from 'element-ui'
import Vuex from 'vuex'
import preventReClick from '@/utils/directives/preventRepeatClick'
import ApplicantWindow from '@/views/trademarkSales/applicantMag/applicantWindow.vue'
import { addSaleApplicant, updateSaleApplicant } from '@/apis/trademarkSales/consultMag'

const localVue = createLocalVue()
localVue.use(ElementUI)
localVue.use(Vuex)
localVue.use(preventReClick)

const flushPromises = () => new Promise(resolve => setTimeout(resolve, 0))

function makeStore() {
  return new Vuex.Store({
    modules: {
      userInfo: {
        namespaced: true,
        state: { warehouseLoginInfoOffice: { userId: 'ENC1', userName: '张三', userPhone: '13800000001' } },
      },
    },
  })
}

describe('新增申请人弹窗的保存反馈', () => {
  let msg

  beforeEach(() => {
    jest.clearAllMocks()
    msg = { warning: jest.fn(), error: jest.fn(), success: jest.fn(), info: jest.fn() }
    localVue.prototype.$message = Object.assign(jest.fn(), msg)
  })

  function mountWindow() {
    return mount(ApplicantWindow, {
      localVue,
      store: makeStore(),
      propsData: {},
      stubs: { AreaSelect: true },
    })
  }

  function findSaveButton(wrapper) {
    return wrapper.findAll('button').filter(b => b.text().replace(/\s/g, '').includes('保存')).at(0)
  }

  it('企业账号空表单点击保存时提示补充证照信息', async () => {
    const wrapper = mountWindow()
    expect(wrapper.vm.accountType).toBe('1')

    await findSaveButton(wrapper).trigger('click')
    await flushPromises()

    expect(msg.warning).toHaveBeenCalledWith('请补充证照信息')
  })

  it('个人账号空表单点击保存时同样提示补充证照信息', async () => {
    const wrapper = mountWindow()
    await wrapper.findAll('input.el-radio-button__orig-radio').at(1).setChecked()
    expect(wrapper.vm.accountType).toBe('2')

    await findSaveButton(wrapper).trigger('click')
    await flushPromises()

    expect(msg.warning).toHaveBeenCalledWith('请补充证照信息')
  })

  it('证照不全时不得提交任何数据', async () => {
    const wrapper = mountWindow()

    await findSaveButton(wrapper).trigger('click')
    await flushPromises()

    expect(addSaleApplicant).not.toHaveBeenCalled()
    expect(updateSaleApplicant).not.toHaveBeenCalled()
  })
})
