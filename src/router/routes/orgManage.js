const trademarkWarehouse = [
  {
      path: '/staffManagement',
      name: 'staffManagement',
      component: () => import(/* webpackChunkName: "orgManage" */ '@/views/orgManage/orgEM'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '全网闲置转让商标查询'
      }
  },
  {
      path: '/positionManagement',
      name: 'positionManagement',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/orgManage/permMgmt'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '全网闲置转让商标查询'
      }
  },
];

export default trademarkWarehouse
