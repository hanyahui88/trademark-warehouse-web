const trademarkWarehouse = [
  {
      path: '/consultMag',
      name: 'consultMag',
      component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/consultMag/consultMag'),
      meta: {
        name: '商标咨询',
        breadCrumbName: '商标咨询'
      }
  },
  {
      path: '/consultDetail',
      name: 'consultDetail',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/consultMag/consultDetail'),
      meta: {
        name: '咨询详情',
        breadCrumbName: '咨询详情'
      }
  },
  {
      path: '/consRecEntry',
      name: 'consRecEntry',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/consultMag/consRecEntry'),
      meta: {
        name: '录入咨询记录',
        breadCrumbName: '录入咨询记录'
      }
  },
  {
      path: '/customerMag',
      name: 'customerMag',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/customerMag/customerMag'),
      meta: {
        name: '客户管理',
        breadCrumbName: '客户管理'
      }
  },
  {
      path: '/applicantMag',
      name: 'applicantMag',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/applicantMag/applicantMag'),
      meta: {
        name: '申请人管理',
        breadCrumbName: '申请人管理'
      }
  },
  {
      path: '/receiveAccountMag',
      name: 'receiveAccountMag',
      component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/receiveAccountMag/receiveAccountMag'),
      meta: {
        name: '收款账号管理',
        breadCrumbName: '收款账号管理'
      }
  },
  {
    path: '/contractMag',
    name: 'contractMag',
    component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/contractMag/contractMag'),
    meta: {
      name: '合同管理',
      breadCrumbName: '合同管理'
    }
  },
  {
    path: '/contractGenerate',
    name: 'contractGenerate',
    component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/contractMag/contractGenerate'),
    meta: {
      name: '生成合同',
      breadCrumbName: '生成合同'
    }
  },
  {
    path: '/contractPreview',
    name: 'contractPreview',
    component: () => import( /* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/contractMag/contractPreview'),
    meta: {
      name: '合同预览',
      breadCrumbName: '合同预览'
    }
  },
  {
    path: '/orderMag',
    name: 'orderMag',
    component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/orderMag/orderMag'),
    meta: {
      name: '订单管理',
      breadCrumbName: '订单管理'
    }
  },
  {
    path: '/orderApprovalMag',
    name: 'orderApprovalMag',
    component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/orderApprovalMag/orderApprovalMag'),
    meta: {
      name: '订单核款',
      breadCrumbName: '订单核款'
    }
  },
  {
    path: '/orderMagDetail',
    name: 'orderMagDetail',
    component: () => import(/* webpackChunkName: "trademarkSales" */ '@/views/trademarkSales/orderMagDetail/orderMagDetail'),
    meta: {
      name: '订单详情',
      breadCrumbName: '订单详情'
    }
  },
];

export default trademarkWarehouse
