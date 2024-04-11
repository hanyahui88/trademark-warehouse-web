import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 查询岗位列表
export const getRoleList = (params) => {
  return request.post(prefix + '/role/getRoleList', params);
};