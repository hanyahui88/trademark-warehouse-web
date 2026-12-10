import BaseRequest from "@/utils/http/index";
import { API_PREFIX as prefix } from '@/apis/prefix';
let request = new BaseRequest('');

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
