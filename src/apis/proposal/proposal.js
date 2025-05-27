import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';
let mock = '/mock';

// 提案设计
// 分页查询商标设计
export const getDesignPage = (params) => {
  return request.post(prefix + '/design/getDesignPage', params);
};
// 根据id查询商标设计
export const getDesignById = (params) => {
  return request.post(prefix + '/design/getDesignById', params);
};
// 更新商标设计
export const updateDesign = (params) => {
  return request.post(prefix + '/design/updateDesign', params);
};
// 创建商标设计
export const createDesign = (params) => {
  return request.post(prefix + '/design/createDesign', params);
};
// 更新提案精品状态
export const updateDesignBoutique = (params) => {
  return request.post(prefix + '/design/updateDesignBoutique', params);
};
// 批量审核
export const batchAudit = (params) => {
  return request.post(prefix + '/design/batchAudit', params);
};
// 批量分配
export const batchAssign = (params) => {
  return request.post(prefix + '/design/batchAssign', params);
};
// 查询用户数据权限的商标设计端口列表，用于查询下拉
export const getBelongPortList = (params) => {
  return request.post(prefix + '/design/getBelongPortList', params);
};
// 批量导出
export const exportDesign = (params) => {
  return request.post(prefix + '/design/exportDesign', params);
};
// 批量导入图片
export const batchImportImage = (params) => {
  return request.postMul(prefix + '/design/batchImportImage', params);
};
// 查询导入模板
export const getImportTemplate = (params) => {
  return request.post(prefix + '/importTemplate/getImportTemplate', params);
};

