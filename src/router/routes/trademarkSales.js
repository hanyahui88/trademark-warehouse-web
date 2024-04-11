const trademarkWarehouse = [
  {
      path: '/consultMag',
      name: 'consultMag',
      component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/consultMag'),
      meta: {
        name: '商标咨询',
        breadCrumbName: '商标咨询'
      }
  },
  {
      path: '/consultDetail',
      name: 'consultDetail',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/consultDetail'),
      meta: {
        name: '咨询详情',
        breadCrumbName: '咨询详情'
      }
  },
  
];

export default trademarkWarehouse
