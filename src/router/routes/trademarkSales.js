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
      path: '/customerWindowAdd',
      name: 'customerWindow',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/trademarkSales/customerMag/customerWindow'),
      meta: {
        name: '新增客户',
        breadCrumbName: '新增客户',
      }
  },
  {
      path: '/customerWindowEdit',
      name: 'customerWindow',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/trademarkSales/customerMag/customerWindow'),
      meta: {
        name: '编辑客户',
        breadCrumbName: '编辑客户',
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
      path: '/applicantMagWindowAdd',
      name: 'applicantMagWindow',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/trademarkSales/applicantMag/applicantMagWindow'),
      meta: {
        name: '新增申请人',
        breadCrumbName: '新增申请人',
      }
  },
  {
      path: '/applicantMagWindowEdit',
      name: 'applicantMagWindow',
      component: () => import( /* webpackChunkName: "orgManage" */ '@/views/trademarkSales/applicantMag/applicantMagWindow'),
      meta: {
        name: '编辑申请人',
        breadCrumbName: '编辑申请人',
      }
  },
];

export default trademarkWarehouse
