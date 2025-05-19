const proposalDesign = [
  {
    path: '/designManage',
    name: 'designManage',
    component: () => import(/* webpackChunkName: "trademarkPlan" */ '@/views/proposalDesign/designManage'),
    meta: {
      name: '提案设计',
      breadCrumbName: '提案设计'
    }
  },
];

export default proposalDesign
