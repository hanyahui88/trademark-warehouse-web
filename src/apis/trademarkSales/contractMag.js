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
// 查询合同详情
export const updatePayInfo = (params) => {
  return request.post(prefix + '/contract/updatePayInfo', params);
};
// 查询历史搜索记录
export const getHistoricalSearch = params => {
  return request.post(prefix + '/client/getHistoricalSearch', params)
}

// 保存搜索记录
export const saveHistoricalSearch = params => {
  return request.post(prefix + '/client/saveHistoricalSearch', params)
}
//查询客户列表-分页
export const getSaleCustomerPage = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerPage', params);
};
//查询客户列表-分页
export const downMaterialZip = (params) => {
  return request.post(prefix + '/attachment/downMaterial', params);
};
// 发送材料到邮箱
export const sendFileMail = params => {
  return request.post(prefix + '/attachment/sendFileMail',params);
}
// 确认合同
export const saveTmSourceOrder = params => {
  return request.post(prefix + '/order/saveTmSourceOrder',params);
}
