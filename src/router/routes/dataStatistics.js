const dataStatistics = [
  {
      path: '/singleOrderSta',
      name: 'singleOrderSta',
      component: () => import(/* webpackChunkName: "dataStatistics" */ '@/views/dataStatistics/singleOrderSta'),
      meta: {
        name: '成单统计',
        breadCrumbName: '成单统计'
      }
  },
  {
      path: '/orderDetails',
      name: 'orderDetails',
      component: () => import( /* webpackChunkName: "dataStatistics" */ '@/views/dataStatistics/orderDetails'),
      meta: {
        name: '成单明细',
        breadCrumbName: '成单明细'
      }
  },
  {
      path: '/collaborRank',
      name: 'collaborRank',
      component: () => import( /* webpackChunkName: "dataStatistics" */ '@/views/dataStatistics/collaborRank'),
      meta: {
        name: '合作排名',
        breadCrumbName: '合作排名'
      }
  },
];

export default dataStatistics
