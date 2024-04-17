import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 查询岗位列表
export const getRoleList = (params) => {
  return request.post(prefix + '/role/getRoleList', params);
};

//组织员工管理-查找部门树
export const getDepartmentTree = (params) => {
  return request.post(prefix + '/department/getDepartmentTree', params);
};

//查询商标咨询详情
//查询申请人列表-分页
export const getConsultById = (params) => {
  return request.post(prefix + '/consult/getConsultById', params);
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
