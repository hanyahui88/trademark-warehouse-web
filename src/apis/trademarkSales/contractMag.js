import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 创建合同 - 根据咨询列表
export const createContract = (params) => {
  return request.post(prefix + '/contract/createContract', params);
};
// 查询合同详情
export const queryContractInfo = (params) => {
  return request.post(prefix + '/contract/queryContractInfo', params);
};