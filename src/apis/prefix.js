/**
 * 所有业务接口统一收敛到 /api/warehouse 前缀。
 *
 * 访问后端接口统一加 /api 前缀，其后仍为后端 /warehouse 业务路径
 * （trademark-warehouse_pro 以 server.servlet.context-path=/warehouse 暴露）。
 */
export const API_PREFIX = '/api/warehouse'

export default API_PREFIX
