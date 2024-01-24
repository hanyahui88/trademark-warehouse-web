const nineGridShare = [
  {
    path: '/nineGridShare',
    name: 'nineGridShare',
    component: () => import(/* webpackChunkName: "nineGridShare" */ '@/views/nineGridShare/nineGridShare'),
    meta: {
      name: '九宫格分享',
      breadCrumbName: '九宫格分享'
    }
  },
];

export default nineGridShare;
