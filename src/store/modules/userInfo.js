import * as type from '../mutation-types';

const userInfo = {
    namespaced: true,
    state: {
        curPagePath: 'brand_dashboard', // 当前页面路由
        roleMenuList: [], // 菜单列表
        rolePermissionList: [], // 功能列表
        roleDepartmentId: '', // 部门id
        warehouseLoginInfoOffice: {},
        roleInfo: {},
        commonInfo: {
          storageWhAgencyId: null,
          storageWhAgencyName: null,
          storageWhSaToken: null,
          whTokenValue: null,
        },
    },
    getters: {},
    mutations: {
      [type.setCurPagePath](state, payload) {
        state.curPagePath = payload;
      },
      [type.setRoleMenuList](state, payload) {
        state.roleMenuList = payload;
      },
      [type.setRolePermissionList](state, payload) {
        state.rolePermissionList = payload;
      },
      [type.setRoleDepartmentId](state, payload) {
        state.roleDepartmentId = payload;
      },
      
      
      [type.setRoleInfo](state, payload) {
        state.roleInfo = payload;
      },
      [type.setLoginInfoOffice](state, payload) {
        state.warehouseLoginInfoOffice = payload;
      },

      [type.setCommonInfo](state, payload) {
        state.commonInfo = payload;
      },
      
    },
    actions: {}
};

export default userInfo;