jest.mock('@/utils/http/index', () => {
  const calls = []
  const record = method => url => {
    calls.push({ method, url: String(url) })
    return Promise.resolve({ code: '00000', data: null })
  }
  function FakeBaseRequest() {}
  ;['post', 'postNoStore', 'postMul', 'postPdf', 'postForm', 'get', 'put', 'delete'].forEach(m => {
    FakeBaseRequest.prototype[m] = record(m)
  })
  FakeBaseRequest.__calls = calls
  return { __esModule: true, default: FakeBaseRequest }
})

import BaseRequest from '@/utils/http/index'
import * as basicSetting from '@/apis/basicSetting/basicSetting'
import * as common from '@/apis/common/common'
import * as dataStatistics from '@/apis/dataStatistics/dataStatistics'
import * as appletUser from '@/apis/orgManage/appletUser'
import * as orgManage from '@/apis/orgManage/orgManage'
import * as proposal from '@/apis/proposal/proposal'
import * as trademarkOperation from '@/apis/trademarkOperation/trademarkOperation'
import * as trademarkPlan from '@/apis/trademarkPlan/trademarkPlan'
import * as consultMag from '@/apis/trademarkSales/consultMag'
import * as contractMag from '@/apis/trademarkSales/contractMag'
import * as trademarkWarehouse from '@/apis/trademarkWarehouse/trademarkWarehouse'

const calls = BaseRequest.__calls

const apiModules = {
  basicSetting,
  common,
  dataStatistics,
  appletUser,
  orgManage,
  proposal,
  trademarkOperation,
  trademarkPlan,
  consultMag,
  contractMag,
  trademarkWarehouse,
}

const urlOf = exportName => {
  const hit = calls.filter(c => c.exportName === exportName)
  return hit.length ? hit[hit.length - 1].url : null
}

describe('接口前缀统一收敛到 /warehouse', () => {
  beforeAll(() => {
    for (const [moduleName, mod] of Object.entries(apiModules)) {
      for (const [fnName, fn] of Object.entries(mod)) {
        if (typeof fn !== 'function') continue
        const before = calls.length
        fn({})
        // 用调用位置标记导出名，便于按函数断言
        for (let i = before; i < calls.length; i++) {
          calls[i].exportName = `${moduleName}.${fnName}`
        }
      }
    }
  })

  it('所有业务接口都以 /warehouse/ 开头，且没有漏测的模块', () => {
    expect(calls.length).toBeGreaterThanOrEqual(190)

    const notWarehouse = calls
      .filter(c => !c.url.startsWith('/warehouse/'))
      .map(c => `${c.method} ${c.url}  <- ${c.exportName}`)
    expect(notWarehouse).toEqual([])
  })

  it('已知的路径不一致按后端控制器对齐', () => {
    // 真值来自后端：@RequestMapping("contractAttachment") + @PostMapping("downMaterial"/"sendFileMail")
    expect(urlOf('contractMag.downMaterialZip')).toBe('/warehouse/contractAttachment/downMaterial')
    expect(urlOf('contractMag.sendFileMail')).toBe('/warehouse/contractAttachment/sendFileMail')
    // 真值来自后端：@RequestMapping("user") + @PostMapping("login")
    expect(urlOf('common.login')).toBe('/warehouse/user/login')
    // 真值来自后端：@RequestMapping("menu") + @PostMapping("getTopMenuTree")
    expect(urlOf('common.getTopMenuTree')).toBe('/warehouse/menu/getTopMenuTree')
    // brace 字典迁入本服务：/warehouse/dict/findByEntity
    expect(urlOf('common.sysDict')).toBe('/warehouse/dict/findByEntity')
  })

  it('不再出现 /api、/bsapi、/qdsuaa 或跨域绝对地址', () => {
    const legacy = calls
      .filter(c => /^\/(api|bsapi|qdsuaa|mock)\//.test(c.url) || /^https?:\/\//.test(c.url))
      .map(c => `${c.method} ${c.url}  <- ${c.exportName}`)
    expect(legacy).toEqual([])
  })
})
