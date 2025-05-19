const trademarkPlan = [
  {
      path: '/planningDirection',
      name: 'planningDirection',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "trademarkPlan" */ '@/views/trademarkPlan/planningDirection'),
      meta: {
        name: '策划方向',
        breadCrumbName: '策划方向'
      }
  },
  {
    path: '/planningMaterials',
    name: 'planningMaterials',
    component: () => import(/* webpackChunkName: "trademarkPlan" */ '@/views/trademarkPlan/planningMaterials'),
    meta: {
      name: '策划素材',
      breadCrumbName: '策划素材'
    }
  },
  {
    path: '/proposalManagement',
    name: 'proposalManagement',
    component: () => import(/* webpackChunkName: "trademarkPlan" */ '@/views/trademarkPlan/proposalManagement'),
    meta: {
      name: '提案管理',
      breadCrumbName: '提案管理'
    }
  },
];

export default trademarkPlan
