import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 商标属性
// 商标属性列表
export const getBaseAttrList = (params) => {
  return request.post(prefix + '/baseAttr/getBaseAttrList', params);
};
// 商标属性 添加/编辑
export const saveBaseAttr = (params) => {
  return request.post(prefix + '/baseAttr/saveBaseAttr', params);
};
// 商标属性 展示隐藏状态切换
export const showOrHideBaseAttr = (params) => {
  return request.post(prefix + '/baseAttr/showOrHideBaseAttr', params);
};

// 所属标签
// 所属标签列表
export const getBaseLabelList = (params) => {
  return request.post(prefix + '/baseLabel/getBaseLabelList', params);
};
// 所属标签 添加/编辑
export const saveBaseLabel = (params) => {
  return request.post(prefix + '/baseLabel/saveBaseLabel', params);
};
// 根据id单个逻辑删除
export const deleteById = (params) => {
  return request.post(prefix + '/baseLabel/deleteById', params);
};