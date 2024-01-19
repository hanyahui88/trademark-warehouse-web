import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 商标属性列表
export const getBaseAttrList = (params) => {
  return request.post(prefix + '/baseAttr/getBaseAttrList', params);
};
// 所属标签列表
export const getBaseLabelList = (params) => {
  return request.post(prefix + '/baseLabel/getBaseLabelList', params);
};
