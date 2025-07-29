import BaseRequest from "@/utils/http/index";
let request = new BaseRequest('');
let qdsuaa = '/qdsuaa'
let prefix = '/api/warehouse';
let bsPreFix = '/bsapi';

// 策划方向
// 分页查询策划方向
export const getPlanningDirectionPage = (params) => {
  return request.post(prefix + '/planningDirection/getPlanningDirectionPage', params);
};
// 创建策划方向
export const createPlanningDirection = (params) => {
  return request.post(prefix + '/planningDirection/createPlanningDirection', params);
};
// 更新策划方向
export const updatePlanningDirection = (params) => {
  return request.post(prefix + '/planningDirection/updatePlanningDirection', params);
};
// 根据ID查询策划方向
export const getPlanningDirectionById = (params) => {
  return request.post(prefix + '/planningDirection/getPlanningDirectionById', params);
};
// 批量导出策划方向
export const exportPlanningDirection = (params) => {
  return request.post(prefix + '/planningDirection/exportPlanningDirection', params);
};
// 批量导入策划方向
export const batchImportDirection = (params) => {
  return request.postMul(prefix + '/planningDirection/batchImportDirection', params);
};
// 查询用户数据权限的端口列表，用于查询下拉
export const getDirectionBelongPortList = (params) => {
  return request.post(prefix + '/planningDirection/getBelongPortList', params);
};




// 策划素材
// 查询策划素材
export const getPlanMaterialList = (params) => {
  return request.post(prefix + '/planMaterial/getPlanMaterialList', params);
};
// 编辑素材
export const updatePlanMaterial = (params) => {
  return request.post(prefix + '/planMaterial/updatePlanMaterial', params);
};
// 保存品牌故事
export const saveMaterialBrandStory = (params) => {
  return request.post(prefix + '/planMaterial/saveMaterialBrandStory', params);
};



// 提案管理
// 分页查询提案
export const getProposalPage = (params) => {
  return request.post(prefix + '/proposal/getProposalPage', params);
};
// 创建提案
export const createProposal = (params) => {
  return request.post(prefix + '/proposal/createProposal', params);
};
// 更新提案
export const updateProposal = (params) => {
  return request.post(prefix + '/proposal/updateProposal', params);
};
// 更新提案精品状态
export const updateProposalBoutique = (params) => {
  return request.post(prefix + '/proposal/updateProposalBoutique', params);
};
// 根据id查询提案
export const getProposalById = (params) => {
  return request.post(prefix + '/proposal/getProposalById', params);
};
// 批量提交
export const batchSubmit = (params) => {
  return request.post(prefix + '/proposal/batchSubmit', params);
};
// 批量审核
export const batchAudit = (params) => {
  return request.post(prefix + '/proposal/batchAudit', params);
};
// 批量导出
export const exportProposal = (params) => {
  return request.post(prefix + '/proposal/exportProposal', params);
};
// 查询用户数据权限的提案端口列表，用于查询下拉
export const getBelongPortList = (params) => {
  return request.post(prefix + '/proposal/getBelongPortList', params);
};
// 查询当前用户可查看数据权限的用户
export const getDataPermissionUserList = (params) => {
  return request.post(prefix + '/user/getDataPermissionUserList', params);
};
// 查询用户数据权限的用户的所有部门
export const getDeptByDataPermission = (params) => {
  return request.post(prefix + '/department/getDeptByDataPermission', params);
};

// 批量取消
export const batchCancel = (params) => {
  return request.post(prefix + '/proposal/batchCancel', params);
};

// 复制提案
export const copyProposal = (params) => {
  return request.post(prefix + '/proposal/copyProposal', params);
};
// 删除提案
export const deleteProposal = (params) => {
  return request.post(prefix + '/proposal/deleteProposal', params);
};
// 批量导入提案
export const batchImportProposal = (params) => {
  return request.postMul(prefix + '/proposal/batchImportProposal', params);
};
// 导入历史记录根据条件分页获取.
export const importHistoryByPage = (params) => {
  return request.post(prefix + '/importHistory/findPage', params);
};
// 查询提案数据权限.
export const getProposalPermissionsList = (params) => {
  return request.post(prefix + '/proposal/getProposalPermissionsList', params);
};
// 添加/修改提案权限.
export const saveProposalPermissions = (params) => {
  return request.post(prefix + '/proposal/saveProposalPermissions', params);
};


