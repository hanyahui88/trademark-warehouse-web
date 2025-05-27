const trademarkOperation = [
  {
      path: '/trademarkRegistration',
      name: 'trademarkRegistration',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "trademarkOperation" */ '@/views/trademarkOperation/trademarkRegistration'),
      meta: {
        name: '商标注册',
        breadCrumbName: '商标注册'
      }
  },
  {
    path: '/trademarkNotarization',
    name: 'trademarkNotarization',
    component: () => import(/* webpackChunkName: "trademarkOperation" */ '@/views/trademarkOperation/trademarkNotarization'),
    meta: {
      name: '商标公证',
      breadCrumbName: '商标公证'
    }
  },
  {
    path: '/trademarkTransfer',
    name: 'trademarkTransfer',
    component: () => import(/* webpackChunkName: "trademarkOperation" */ '@/views/trademarkOperation/trademarkTransfer'),
    meta: {
      name: '商标转让',
      breadCrumbName: '商标转让'
    }
  },
];

export default trademarkOperation
