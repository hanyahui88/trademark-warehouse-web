import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 创建合同 - 根据咨询列表
export const createContract = (params) => {
  return request.post(prefix + '/contract/createContract', params);
};
// 查询合同列表
export const queryContractList = (params) => {
  return request.post(prefix + '/contract/queryContractList', params);
};
// 查询合同详情
export const queryContractInfo = (params) => {
  return request.post(prefix + '/contract/queryContractInfo', params);
};
// 更新付款方式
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
// 查询工商信息
export const queryCompanyByKeyword = params => {
  return request.post(bsPreFix + '/account/queryCompanyByKeyword',params)
}

// 根据名称查询列表-合同配置使用
export const getReceivingPageByName = params => {
  return request.post(prefix + '/receivingAccount/getReceivingPageByName', params)
}
// 保存或更新客户信息 - 买方
export const saveOrUpdateClientBuyer = params => {
  return request.post(prefix + '/client/saveOrUpdateClientBuyer',params)
}
// 更新合同
export const updateContract = params => {
  return request.post(prefix + '/contract/updateContract', params)
}
//查询客户列表-分页
export const getSaleCustomerPage = (params) => {
  return request.post(prefix + '/saleCustomer/getSaleCustomerPage', params);
};
//单个保存附件.
export const saveOneContractFile = (params) => {
  return request.post(prefix + '/contractAttachment/saveOneContractFile', params);
};
//查询客户列表-分页
export const downMaterialZip = (params) => {
  return request.post(prefix + '/attachment/downMaterial', params);
};
//删除合同
export const deleteContract = (params) => {
  return request.post(prefix + '/contract/deleteContract', params);
};
//审核合同
export const checkContract = (params) => {
  return request.post(prefix + '/contract/checkContract', params);
};
//生成商标转让协议
export const generateContract = (params) => {
  return request.post(prefix + '/contract/generateContract', params);
};
//确认合同
export const confirmContract = (params) => {
  return request.post(prefix + '/contract/confirmContract', params);
};


// 发送材料到邮箱
export const sendFileMail = params => {
  return request.post(prefix + '/attachment/sendFileMail',params);
}
// 确认合同
export const saveTmSourceOrder = params => {
  return request.post(prefix + '/order/saveTmSourceOrder',params);
}

// 合同判断联系手机是否已有跟进人
export const checkCustomerPhone = params => {
  return request.post(prefix + '/saleCustomer/checkCustomerPhone',params);
}
