import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 商标注册
// 查询商标注册列表
export const getBrandRegisterPageList = (params) => {
  return request.post(prefix + '/brandRegister/getBrandRegisterPageList', params);
};
// 导出excel
export const brandRegisterExport = (params) => {
  return request.post(prefix + '/brandRegister/export', params);
};
// 导出excel
export const brandRegisterImport = (params) => {
  return request.postMul(prefix + '/brandRegister/batchImport', params);
};
// 批量修改状态
export const brandRegisterUpdateSubmitStatus = (params) => {
  return request.post(prefix + '/brandRegister/updateSubmitStatus', params);
};
// 批量分配人员
export const brandRegisterSubmitPerson = (params) => {
  return request.post(prefix + '/brandRegister/updateSubmitPerson', params);
};
// 批量同步至仓库
export const batchSyncWarehouse = (params) => {
  return request.post(prefix + '/brandRegister/batchSyncWarehouse', params);
};
// 商标注册所属仓库
export const getBrandRegisterBelongPorts = (params) => {
  return request.post(prefix + '/brandRegister/getBrandRegisterBelongPorts', params);
};


// 商标公证
// 查询商标公证列表
export const getBrandNotarizationPageList = (params) => {
  return request.post(prefix + '/brandNotarization/getBrandNotarizationPageList', params);
};
// 批量导入
export const brandNotarizationImport = (params) => {
  return request.postMul(prefix + '/brandNotarization/batchImport', params);
};
// 导出excel
export const brandNotarizationExport = (params) => {
  return request.post(prefix + '/brandNotarization/export', params);
};
// 批量分配人员
export const brandNotarizationSubmitPerson = (params) => {
  return request.post(prefix + '/brandNotarization/updateSubmitPerson', params);
};

// 转让商标
// 查询商标转让列表
export const getBrandTransferPageList = (params) => {
  return request.post(prefix + '/brandTransfer/getBrandTransferPageList', params);
};
// 导出excel
export const brandTransferExport = (params) => {
  return request.post(prefix + '/brandTransfer/export', params);
};
// 导出excel
export const brandTransferImport = (params) => {
  return request.postMul(prefix + '/brandTransfer/batchImport', params);
};
// 批量分配人员
export const brandTransferSubmitPerson = (params) => {
  return request.post(prefix + '/brandTransfer/updateSubmitPerson', params);
};
// 批量修改转让进度
export const brandTransferSubmitProgress = (params) => {
  return request.post(prefix + '/brandTransfer/updateTransferProgress', params);
};


// 查询部门下所有用户
export const getUserByDepartment = (params) => {
  return request.post(prefix + '/user/getUserByDepartment', params);
};
// 取消提案
export const cancelProposal = (params) => {
  return request.post(prefix + '/brandRegister/cancelProposal', params);
};
// 查询商标公证平台信息
export const getNotarizationPlatformList = (params) => {
  return request.post(prefix + '/brandNotarization/getNotarizationPlatformList', params);
};
// 查询商标递交平台列表
export const getBrandDeliveryPlatformList = (params) => {
  return request.post(prefix + '/brandTransfer/getBrandDeliveryPlatformList', params);
};
