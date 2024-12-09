import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';
let mock = "/mock"

//成单统计
export const getOrderStatisticList = (params) => {
  return request.post(prefix + '/statistic/getOrderStatisticList', params);
};
//成单明细
export const getOrderStatisticDetailList = (params) => {
  return request.post(prefix + '/statistic/getOrderStatisticDetailList', params);
};
//合作排名
export const getOrderStatisticRankList = (params) => {
  return request.post(prefix + '/statistic/getOrderStatisticRankList', params);
};
