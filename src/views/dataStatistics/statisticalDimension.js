/**
 * 成单统计页的统计维度初始化。
 *
 * 输入：数据权限接口返回的原始 userDtoList + 登录人 roleCode；
 * 输出：级联组件需要的 options、默认选中值 statisticalDimension、去重后的部门列表 salesmanList。
 *
 * 这里刻意不依赖登录态一定带 roleCode —— 本地账密登录签发的会话里没有该字段，
 * 因此 roleCode 可能是 undefined；同时部门列表也可能为空，两种情况都必须给出可用的默认值，
 * 不能像之前那样直接取 salesmanList[0].departmentId 而抛 TypeError。
 */
export function resolveStatisticalDimension(userDtoList, roleCode) {
  const seenDepartmentIds = []
  const salesmanList = (Array.isArray(userDtoList) ? userDtoList : []).reduce((acc, item) => {
    if (!item || seenDepartmentIds.indexOf(item.departmentId) !== -1) {
      return acc
    }
    seenDepartmentIds.push(item.departmentId)
    acc.push(Object.assign({}, item, { value: item.departmentId, label: item.departmentName }))
    return acc
  }, [])

  const isAdmin = roleCode == 1
  const options = isAdmin
    ? [
      { value: 'department', label: '按部门' },
      { value: 'staff', label: '按人员', children: salesmanList },
    ]
    : [{ value: 'staff', label: '按人员', children: salesmanList }]

  const statisticalDimension = isAdmin
    ? 'department'
    : salesmanList.length
      ? ['staff', salesmanList[0].departmentId]
      : 'staff'

  return { salesmanList: salesmanList, options: options, statisticalDimension: statisticalDimension }
}

export default resolveStatisticalDimension
