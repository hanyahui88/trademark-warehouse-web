import { resolveStatisticalDimension } from '@/views/dataStatistics/statisticalDimension'

const USERS = [
  { departmentId: 10, departmentName: '销售一部', userIdStr: 'u1' },
  { departmentId: 20, departmentName: '销售二部', userIdStr: 'u2' },
]

describe('成单统计的统计维度初始化', () => {
  it('管理员（roleCode=1）默认按部门统计，级联提供按部门/按人员两项', () => {
    const r = resolveStatisticalDimension(USERS, 1)

    expect(r.statisticalDimension).toBe('department')
    expect(r.options).toEqual([
      { value: 'department', label: '按部门' },
      { value: 'staff', label: '按人员', children: r.salesmanList },
    ])
  })

  it('roleCode 为字符串 "1" 时同样按管理员处理', () => {
    expect(resolveStatisticalDimension(USERS, '1').statisticalDimension).toBe('department')
  })

  it('非管理员默认按人员统计，并选中第一个部门', () => {
    const r = resolveStatisticalDimension(USERS, 2)

    expect(r.statisticalDimension).toEqual(['staff', 10])
    expect(r.options).toEqual([{ value: 'staff', label: '按人员', children: r.salesmanList }])
  })

  it('本地账密登录态没有 roleCode 且部门列表为空时退化为按人员，不抛异常', () => {
    expect(() => resolveStatisticalDimension([], undefined)).not.toThrow()
    expect(resolveStatisticalDimension([], undefined).statisticalDimension).toBe('staff')
  })

  it('数据权限接口没有返回 userDtoList 时不抛异常', () => {
    for (const empty of [undefined, null, []]) {
      const r = resolveStatisticalDimension(empty, undefined)
      expect(r.salesmanList).toEqual([])
      expect(r.statisticalDimension).toBe('staff')
    }
  })

  it('同部门去重，只保留首次出现的部门', () => {
    const r = resolveStatisticalDimension(
      [
        { departmentId: 10, departmentName: '销售一部', userIdStr: 'u1' },
        { departmentId: 10, departmentName: '销售一部', userIdStr: 'u3' },
        { departmentId: 20, departmentName: '销售二部', userIdStr: 'u2' },
      ],
      2
    )

    expect(r.salesmanList.map(d => d.departmentId)).toEqual([10, 20])
  })

  it('每个部门补齐级联组件需要的 value/label', () => {
    const r = resolveStatisticalDimension(USERS, 1)

    expect(r.salesmanList[0]).toMatchObject({ value: 10, label: '销售一部' })
    expect(r.salesmanList[1]).toMatchObject({ value: 20, label: '销售二部' })
  })

  it('不修改传入的原始数组', () => {
    const input = [{ departmentId: 10, departmentName: '销售一部' }]

    resolveStatisticalDimension(input, 1)

    expect(input).toEqual([{ departmentId: 10, departmentName: '销售一部' }])
  })
})
