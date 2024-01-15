const trademarkWarehouse = [
  {
      path: '/trademarkWarehouse',
      name: 'trademarkWarehouse',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "trademarkWarehouse" */ '@/views/trademarkWarehouse/trademarkWarehouse'),
      meta: {
        name: '交易商标仓库',
        breadCrumbName: '全网闲置转让商标查询'
      }
  },
  {
      path: '/trademarkDetails',
      name: 'trademarkDetails',
      component: () => import(/* webpackChunkName: "trademarkWarehouse" */ '@/views/trademarkWarehouse/trademarkDetails'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '全网闲置转让商标查询'
      }
  },
  {
      path: '/basicSetting',
      name: 'basicSetting',
      component: () => import(/* webpackChunkName: "basicSetting" */ '@/views/basicSetting/index'),
      meta: {
        name: '交易商标基础配置',
        breadCrumbName: '全网闲置转让商标查询'
      }
  },
];

export default trademarkWarehouse
