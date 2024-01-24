import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse/';
let bsPreFix = '/bsapi';

// 查询用户的角色权限
export const getRoleMenu = (params) => {
  return request.post('/api/source/role/getRoleMenuNew',params)
};
// 查询顶部菜单接口
export const getTopMenuTree = (params) => {
  return request.post(prefix + '/menu/getTopMenuTree',params)
};
// 查询用户角色菜单及数据权限及部门
export const getUserRoleData = (params) => {
  return request.post(prefix + '/menu/getUserRoleData',params)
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
  return request.post('/api/source/share/addShare', params);
};

// 二维码操作
export const createQrcode = (params) => {
  return request.post('/api/brace/bsMa/wxaCode', params);
};

// 图片转为base64
export const oss2Base64 = (params) => {
  return request.post('/api/brace/tools/oss2Base64', params);
};

