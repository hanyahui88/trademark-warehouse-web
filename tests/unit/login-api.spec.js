jest.mock('@/utils/http/index', () => {
  const post = jest.fn()
  const BaseRequest = jest.fn(() => ({ post }))
  BaseRequest.__post = post
  return { __esModule: true, default: BaseRequest }
})

import BaseRequest from '@/utils/http/index'
import { login } from '@/apis/common/common'

const post = BaseRequest.__post

describe('登录接口契约', () => {
  beforeEach(() => post.mockClear())

  it('用手机号和密码打后端 /warehouse/user/login', async () => {
    post.mockResolvedValue({ code: '00000', data: { token: 't1', userIde: 'ide' } })

    const res = await login({ phone: '13800000001', password: '123456' })

    expect(post).toHaveBeenCalledWith('/warehouse/user/login', {
      phone: '13800000001',
      password: '123456',
    })
    expect(res.data.token).toBe('t1')
  })
})
