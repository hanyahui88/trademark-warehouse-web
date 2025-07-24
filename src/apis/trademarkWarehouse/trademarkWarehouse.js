import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 查询商标仓库列表
export const getWarehousePageList = (params) => {
  return request.post(prefix + '/warehouse/getWarehousePageList', params);
};

// 商标属性列表
export const getBaseAttrList = (params) => {
  return request.post(prefix + '/baseAttr/getBaseAttrList', params);
};
// 所属标签列表
export const getBaseLabelList = (params) => {
  return request.post(prefix + '/baseLabel/getBaseLabelList', params);
};
// 子库管理列表
export const getBaseStoreList = (params) => {
  return request.post(prefix + '/baseWarehouse/getBaseWarehouseList', params);
};
// 得到列表字典对应数量
export const getWarehouseFieldCount = (params) => {
  return request.post(prefix + '/warehouse/getWarehouseFieldCount', params);
};

// 批量备注
export const addRemark = (params) => {
  return request.post(prefix + '/warehouse/addRemark', params);
};
// 批量上下架
export const brandUpOrDown = (params) => {
  return request.post(prefix + '/warehouse/brandUpOrDown', params);
};
// 批量添加标签
export const addLabel = (params) => {
  return request.post(prefix + '/warehouse/addLabel', params);
};
// 批量添加属性
export const addAttr = (params) => {
  return request.post(prefix + '/warehouse/addAttr', params);
};
// 批量添加分配仓库
export const addStore = (params) => {
  return request.post(prefix + '/warehouse/addStore', params);
};
// 获取商标密钥
export const getBrandEncryptionKey = (params) => {
  return request.post(prefix + '/warehouse/getBrandEncryptionKey', params);
};

// 根据条件获取数据.
export const getConditionList = (params) => {
  return request.post(prefix + '/condition/getConditionList', params);
};
// 保存筛选条件
export const saveCondition = (params) => {
  return request.post(prefix + '/condition/saveCondition', params);
};

// 查询商标仓库详情
export const getWarehouseById = (params) => {
  return request.post(prefix + '/warehouse/getWarehouseById', params);
};
// 批量导入图片
export const batchImportImage = (params) => {
  return request.postMul(prefix + '/warehouse/batchImportImage', params);
};
// 批量导入商标
export const batchImport = (params) => {
  return request.postMul(prefix + '/warehouse/batchImport', params);
};
// 查询批量导入历史记录
export const queryImportHistoryList = (params) => {
  return request.post(prefix + '/warehouse/queryImportHistoryList', params);
};
// 查询导出历史记录
export const queryExportHistoryList = (params) => {
  return request.post(prefix + '/warehouse/getWarehouseExportReportPageList', params);
};
// 查询导出历史记录
export const deleteWarehouseExportReport = (params) => {
  return request.post(prefix + '/warehouse/deleteWarehouseExportReport', params);
};
// 商标仓库导出excel表格
export const exportWarehouse = (params) => {
  return request.post(prefix + '/warehouse/exportWarehouse', params);
};

// 根据关联仓库id查询附件信息
export const getAttachmentListByWarehouseId = (params) => {
  return request.post(prefix + '/attachment/getAttachmentListByWarehouseId', params);
};

export const getWarehouseByRegNoAndIntCls = (params) => {
  return request.post(prefix + '/warehouse/getWarehouseByRegNoAndIntCls', params);
};
// 详情保存/编辑
export const saveAttachment = (params) => {
  return request.post(prefix + '/attachment/saveAttachment', params);
};
// 根据条件获取数据
export const getOperateLoglist = (params) => {
  return request.post(prefix + '/operateLog/getOperateLogList', params);
};
// 根据id批量逻辑删除
export const batchRemove = (params) => {
  return request.post(prefix + '/condition/removeById', params);
};
// 根据条件分页获取.
export const findPage = (params) => {
  return request.post(prefix + '/importHistory/findPage', params);
};