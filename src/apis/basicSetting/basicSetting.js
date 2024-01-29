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

// 子库管理
// 子库管理列表
export const getBaseWarehouseList = (params) => {
  return request.post(prefix + '/baseWarehouse/getBaseWarehouseList', params);
};
// 子库管理 添加/编辑
export const saveBaseWarehouse = (params) => {
  return request.post(prefix + '/baseWarehouse/saveBaseWarehouse', params);
};
// 根据id单个逻辑删除
export const BWdeleteById = (params) => {
  return request.post(prefix + '/baseWarehouse/deleteById', params);
};

// 根据id单个逻辑删除
export const deleteById = (params) => {
  return request.post(prefix + '/baseLabel/deleteById', params);
};

//查找部门列表
export const getDepartmentList = (params) => {
  return request.post(prefix + '/department/getDepartmentList', params);
};

//根据主键查找
export const findUserById = (params) => {
  return request.post(prefix + '/user/findUserById', params);
};
//根据条件分页获取
export const getUserPageList = (params) => {
  return request.post(prefix + '/user/getUserPageList', params);
};
//根据条件分页获取 NoStore
export const getUserPageListNoStore = (params) => {
  return request.postNoStore(prefix + '/user/getUserPageList', params);
};
//保存
export const saveUser = (params) => {
  return request.post(prefix + '/user/saveUser', params);
};
//根据id批量逻辑删除
export const batchDeleteUser = (params) => {
  return request.post(prefix + '/user/batchDeleteUser', params);
};
//批量移动员工
export const batchMoveUser = (params) => {
  return request.post(prefix + '/user/batchMoveUser', params);
};

//组织员工管理-查找部门树
export const getDepartmentTree = (params) => {
  return request.post(prefix + '/department/getDepartmentTree', params);
};
//组织员工管理-保存部门
export const saveDepartment = (params) => {
  return request.post(prefix + '/department/saveDepartment', params);
};
//组织员工管理-修改部门
export const updateDepartmentById = (params) => {
  return request.post(prefix + '/department/updateDepartmentById', params);
};
//组织员工管理-根据id删除部门
export const deleteDepartmentById = (params) => {
  return request.post(prefix + '/department/deleteDepartmentById', params);
};