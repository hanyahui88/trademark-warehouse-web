import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 查询岗位列表
export const getRoleList = (params) => {
  return request.post(prefix + '/role/getRoleList', params);
};
// 新增岗位权限
export const addRole = (params) => {
  return request.post(prefix + '/role/addRole', params);
};
// 删除岗位
export const deleteRole = (params) => {
  return request.post(prefix + '/role/deleteRole', params);
};
// 编辑岗位权限
export const updateRole = (params) => {
  return request.post(prefix + '/role/updateRole', params);
};

// 权限管理-查询岗位的菜单及数据权限
export const getRoleMenuAndData = (params) => {
  return request.post(prefix + '/menu/getRoleMenuAndData', params);
};
// 权限管理-保存岗位的菜单权限及数据权限
export const updateRoleMenuAndData = (params) => {
  return request.post(prefix + '/menu/updateRoleMenuAndData', params);
};
// 权限管理-查询用户的菜单及数据权限
export const getUserMenuAndData = (params) => {
  return request.post(prefix + '/menu/getUserMenuAndData', params);
};
// 权限管理-保存用户的菜单权限及数据权限
export const updateUserMenuAndData = (params) => {
  return request.post(prefix + '/menu/updateUserMenuAndData', params);
};


// 权限管理-查询菜单树
export const getMenuTree = (params) => {
  return request.post(prefix + '/menu/getMenuTree', params);
};
// 权限管理-查询岗位菜单及数据权限-选择可查看的部门
export const getDepartmentDataTree = (params) => {
  return request.post(prefix + '/department/getDepartmentDataTree', params);
};
// 权限管理-查询岗位菜单及数据权限-选择可查看的部门
export const getDepartmentDataTreeNoStore = (params) => {
  return request.postNoStore(prefix + '/department/getDepartmentDataTree', params);
};


// 查询用户所属的部门
export const getDepartmentByUserId = (params) => {
  return request.post(prefix + '/department/getDepartmentByUserId', params);
};