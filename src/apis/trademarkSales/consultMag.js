import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';
let mock = "/mock"

//组织员工管理-查找部门树
export const getDepartmentTreeByUserId = (params) => {
  return request.post(prefix + '/department/getDepartmentTreeByUserId', params);
};

// 查询当前用户可查看数据权限的用户
export const getDataPermissionUserList = (params) => {
  return request.post(prefix + '/user/getDataPermissionUserList', params);
};
// 商标咨询导出excel表格
export const exportConsult = (params) => {
  return request.post(prefix + '/consult/exportConsult', params);
};

// 查询商标咨询-全部列表
export const getConsultByAllPageList = (params) => {
  return request.post(prefix + '/consult/getConsultByAllPageList', params);
};
// 查询商标咨询-按咨询商标列表
export const getConsultByBrandPageList = (params) => {
  return request.post(prefix + '/consult/getConsultByBrandPageList', params);
};
// 查询商标咨询-按咨询客户列表
export const getConsultByCustomerPageList = (params) => {
  return request.post(prefix + '/consult/getConsultByCustomerPageList', params);
};
// 查询商标咨询详情
export const getConsultById = (params) => {
  return request.post(prefix + '/consult/getConsultById', params);
};
// 录入咨询记录
export const addConsult = (params) => {
  return request.post(prefix + '/consult/addConsult', params);
};
// 跟进反馈
export const followUpFeedback = (params) => {
  return request.post(prefix + '/consult/followUpFeedback', params);
};
// 取消预留
export const cancelReservation = (params) => {
  return request.post(prefix + '/consult/cancelReservation', params);
};
// 取消预留
export const deleteConsult = (params) => {
  return request.post(prefix + '/consult/deleteConsult', params);
};


// 客户列表
//查询客户列表-分页
export const getSaleCustomerPage = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerPage', params);
};
//新增客户
export const addSaleCustomer = (params) => {
  return request.post(prefix + '/saleCustomer/addSaleCustomer', params);
};
//修改客户
export const updateSaleCustomer = (params) => {
  return request.post(prefix + '/saleCustomer/updateSaleCustomer', params);
};
//根据名称查询标签
export const getLabelListByName = (params) => {
  return request.post(prefix + '/saleCustomer/getLabelListByName', params);
};

// 申请人列表
//查询申请人列表-分页
export const getSaleApplicantPage = (params) => {
  return request.post(prefix + '/saleApplicant/getSaleApplicantPage', params);
};
//新增申请人
export const addSaleApplicant = (params) => {
  return request.post(prefix + '/saleApplicant/addSaleApplicant', params);
};
//修改申请人
export const updateSaleApplicant = (params) => {
  return request.post(prefix + '/saleApplicant/updateSaleApplicant', params);
};

// 收款账号管理
//收款账号管理-分页.
export const getReceivingAccountPage = (params) => {
  return request.post(prefix + '/receivingAccount/getReceivingAccountPage', params);
};
//新增客户
export const addReceivingAccount = (params) => {
  return request.post(prefix + '/receivingAccount/addReceivingAccount', params);
};
//修改客户
export const updateReceivingAccount = (params) => {
  return request.post(prefix + '/receivingAccount/updateReceivingAccount', params);
};
//停用、启用账号
export const updateAccountStatus = (params) => {
  return request.post(prefix + '/receivingAccount/updateAccountStatus', params);
};
//修改当前余额
export const updateAccountBalance = (params) => {
  return request.post(prefix + '/receivingAccount/updateAccountBalance', params);
};
//选择部门列表
export const getDepartmentTree = (params) => {
  return request.post(prefix + '/department/getDepartmentTree', params);
};

// 订单管理
//查询分页订单列表
export const getOrderPageList = (params) => {
  return request.post(prefix + '/order/getOrderPageList', params);
};
//查询订单详情
export const getOrderDetail = (params) => {
  return request.post(prefix + '/order/getOrderDetail', params);
};
//取消订单
export const cancelOrder = (params) => {
  return request.post(prefix + '/order/cancelOrder', params);
};
//入账
export const verificationOrder = (params) => {
  return request.post(prefix + '/order/verificationOrder', params);
};
//订单上传付款凭证
export const savePayOrderFile = (params) => {
  return request.post(prefix + '/order/savePayOrderFile', params);
};
//更新订单状态
export const updateOrderStatus = (params) => {
  return request.post(prefix + '/order/updateOrderStatus', params);
};
//查询合同附件
export const queryContractAttachment = (params) => {
  return request.post(prefix + '/contractAttachment/queryContractAttachment', params);
};
//修改预留时间
export const updateReserveTime = (params) => {
  return request.post(prefix + '/consult/updateReserveTime', params);
};
//设置客户等级
export const addSaleCustomerLevel = (params) => {
  return request.post(prefix + '/saleCustomer/addSaleCustomerLevel', params);
};
//获取客户等级
export const getSaleCustomerLevel = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerLevel', params);
};
//查询客户详情
export const getSaleCustomerInfo = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerInfo', params);
};
//查询客户管理列表
export const getSaleCustomerPageList = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerPageList', params);
};