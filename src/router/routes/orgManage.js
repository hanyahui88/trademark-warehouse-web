const trademarkWarehouse = [
  {
      path: '/staffManagement',
      name: 'staffManagement',
      component: () => import(/* webpackChunkName: "orgManage" */ '@/views/orgManage/orgEM'),
      meta: {
        name: '组织员工管理',
        breadCrumbName: '组织员工管理'
      }
  },
  {
      path: '/positionManagement',
      name: 'positionManagement',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/permMgmt'),
      meta: {
        name: '权限管理',
        breadCrumbName: '权限管理'
      }
  },
  {
      path: '/otherData',
      name: 'otherData',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/permMgmt/otherData'),
      meta: {
        name: '他人权限',
        breadCrumbName: '他人权限'
      }
  },
  {
    path: '/appletUserMag',
    name: 'appletUserMag',
    component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/appletMag/appletUserMag'),
    meta: {
      name: '用户管理',
      breadCrumbName: '用户管理'
    }
  },
];

export default trademarkWarehouse
