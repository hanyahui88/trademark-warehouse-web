const trademarkWarehouse = [
  {
    path: '/dashboard',
    name: 'dashboard',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "dashboard" */ '@/views/dashboard/dashboard'),
    meta: {
      name: '工作台',
      breadCrumbName: '工作台'
    }
},
  {
      path: '/trademarkWarehouse',
      name: 'trademarkWarehouse',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "trademarkWarehouse" */ '@/views/trademarkWarehouse/trademarkWarehouse'),
      meta: {
        name: '交易商标仓库',
        breadCrumbName: '商标仓库'
      }
  },
  {
      path: '/trademarkDetails',
      name: 'trademarkDetails',
      component: () => import(/* webpackChunkName: "trademarkWarehouse" */ '@/views/trademarkWarehouse/trademarkDetails'),
      meta: {
        name: '商标详情',
        breadCrumbName: '商标详情'
      }
  },
  {
      path: '/basicSetting',
      name: 'basicSetting',
      component: () => import(/* webpackChunkName: "basicSetting" */ '@/views/basicSetting/index'),
      meta: {
        name: '基础配置',
        breadCrumbName: '基础配置'
      }
  },
];

export default trademarkWarehouse
