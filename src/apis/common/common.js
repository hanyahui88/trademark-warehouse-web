import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/';
let bsPreFix = '/bsapi';

// 查询用户的角色权限
export const getRoleMenu = (params) => {
  return request.post(prefix + 'source/role/getRoleMenuNew',params)
};

// 获取灰度账号
export const queryConstantOptimizeInfo = (params) => {
  return request.post(bsPreFix + '/legend4/common/queryConstantOptimizeInfo', params);
};

// 退出
export const logout = params => {
  return request.post(qdsuaa + '/uaa/auth/user/logout',params)
}
// 根据token获取登录用户信息
export const getLoginInfo = params =>{
  return request.post(qdsuaa +'/uaa/auth/sap/getLoginInfo',params)
}

// 埋点
export const clickRecord = (params) => {
  return request.post("/api/source/sourceadmin/clickRecord", params);
};
// 获取字典的值
export const sysDict = (params) => {
  return request.post("/api/brace/dict/findByEntity", params);
};
// 图片上传
export const imgUpload = (params) => {
  return request.postMul('/bsapi/upload/upload',params);
}

// 分享商标
export const addShare = (params) => {
  return request.post(prefix + 'source/share/addShare', params);
};

// 二维码操作
export const createQrcode = (params) => {
  return request.post(prefix + 'brace/bsMa/wxaCode', params);
};

// 图片转为base64
export const oss2Base64 = (params) => {
  return request.post(prefix + 'brace/tools/oss2Base64', params);
};
// 图片转为base64--纯图
export const getColorBase64ImageByNetUrl = (params) => {
  return request.post(prefix + 'source/getColorBase64ImageByNetUrl', params);
};
