import BaseRequest from "@/utils/http/index";
import { API_PREFIX as prefix } from '@/apis/prefix';
let request = new BaseRequest('');

// 根据类型统计用户
export const countUserByType = (params) => {
  return request.post(prefix + '/appletUser/countUserByType', params);
};
// 查询用户管理列表
export const getAppletUserPageList = (params) => {
  return request.post(prefix + '/appletUser/getAppletUserPageList', params);
};
// 查询用户信息
export const getAppletUserInfo = (params) => {
  return request.post(prefix + '/appletUser/getAppletUserInfo', params);
};
// 修改用户信息
export const updateAppletUser = (params) => {
  return request.post(prefix + '/appletUser/updateAppletUser', params);
};
// 子库管理列表
export const getBaseStoreList = (params) => {
  return request.post(prefix + '/baseWarehouse/getBaseWarehouseList', params);
};