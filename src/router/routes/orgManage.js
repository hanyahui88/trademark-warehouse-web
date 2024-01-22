const trademarkWarehouse = [
  {
      path: '/staffManagement',
      name: 'staffManagement',
      component: () => import(/* webpackChunkName: "orgManage" */ '@/views/orgManage/orgEM'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '组织员工管理'
      }
  },
  {
      path: '/positionManagement',
      name: 'positionManagement',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/permMgmt'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '岗位/员工权限'
      }
  },
  {
      path: '/otherData',
      name: 'otherData',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/permMgmt/otherData'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '他人权限'
      }
  },
];

export default trademarkWarehouse
