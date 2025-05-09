import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';
let mock = '/mock';

// 查询顶部菜单接口
export const getTopMenuTree = (params) => {
  return request.post(prefix + '/menu/getTopMenuTree',params)
};
// 查询用户角色菜单及数据权限及部门
export const getUserRoleData = (params) => {
  return request.post(prefix + '/menu/getUserRoleData',params)
};
// 获取本系统用户信息
export const getUserInfo = (params) => {
  return request.post(prefix + '/user/getUserInfo',params)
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
// zy图片上传
export const zyImgUpload = (params) => {
  return request.postMul('/bsapi/zuul/upload/upload2other',params);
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


// 保存redis信息(只保存一条记录)
export const addRedisData = (params) => {
  return request.post(prefix + '/common/addRedisData',params)
};
// 查询redis记录(保存一条记录)
export const getRedisData = (params) => {
  return request.post(prefix + '/common/getRedisData',params)
};

// 保存redis信息(只保存一条记录)storage无法获取五件套
export const addRedisDataNoStore = (params) => {
  return request.postNoStore(prefix + '/common/addRedisData',params)
};
// 保存查询redis记录(保存一条记录)storage无法获取五件套
export const getRedisDataNoStore = (params) => {
  return request.postNoStore(prefix + '/common/getRedisData',params)
};
// 获取中国省市区 https://apre-phoenix.quandashi.com/
export function getRegion(params) {
  return request.post('https://apre-phoenix.quandashi.com/common/queryRegionsMills', params);
}
// 图形检索_返回所有数据
export const getRegNosByBase64 = (params) => {
  return request.post(bsPreFix + '/brand/图形检索_返回所有数据', params);
};
// 商标咨询、订单管理 标签保存
export const saveBrandLabel = (params) => {
  return request.post(prefix + '/baseLabel/saveBrandLabel', params);
};
// 商标咨询、订单管理 标签查询
export const getBrandLabel = (params) => {
  return request.post(prefix + '/baseLabel/getBrandLabel', params);
};
// 查询用户数据权限的用户的所有部门
export const getDeptByDataPermission = (params) => {
  return request.post(prefix + '/department/getDeptByDataPermission', params);
};

// 查询导入模板
// params: {importType:导入类型 1-策划方向 2-商标设计 3-商标注册 4-商标公证 5-商标转让}
export const getImportTemplate = (params) => {
  return request.post(prefix + '/importTemplate/getImportTemplate', params);
};