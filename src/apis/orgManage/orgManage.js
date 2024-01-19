import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 查询岗位列表
export const getRoleList = (params) => {
  return request.post(prefix + '/role/getRoleList', params);
};
// 新增岗位权限
export const addRole = (params) => {
  return request.post(prefix + '/role/addRole', params);
};
// 删除岗位
export const deleteRole = (params) => {
  return request.post(prefix + '/role/deleteRole', params);
};
// 编辑岗位权限
export const updateRole = (params) => {
  return request.post(prefix + '/role/updateRole', params);
};
