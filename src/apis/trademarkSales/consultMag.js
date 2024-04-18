import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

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
// 跟进反馈
export const followUpFeedback = (params) => {
  return request.post(prefix + '/consult/followUpFeedback', params);
};



