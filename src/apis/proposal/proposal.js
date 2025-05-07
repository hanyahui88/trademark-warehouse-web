import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';
let mock = '/mock';

// 提案设计
// 分页查询提案
export const getProposalPage = (params) => {
  return request.post(mock + '/proposal/getProposalPage', params);
};
// 根据id查询提案
export const getProposalById = (params) => {
  return request.post(mock + '/proposal/getProposalById', params);
};
// 更新提案精品状态
export const updateProposalBoutique = (params) => {
  return request.post(mock + '/proposal/updateProposalBoutique', params);
};
// 批量审核
export const batchAudit = (params) => {
  return request.post(mock + '/proposal/batchAudit', params);
};
// 批量分配人员
export const updateSubmitPerson = (params) => {
  return request.post(mock + '/brandNotarization/updateSubmitPerson', params);
};
// 创建提案
export const createProposal = (params) => {
  return request.post(mock + '/proposal/createProposal', params);
};
// 批量导出
export const exportProposal = (params) => {
  return request.post(mock + '/proposal/exportProposal', params);
};

