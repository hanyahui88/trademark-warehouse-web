
const userInfo = {
    namespaced: true,
    state: {
        curPagePath: 'brand_wh_wh', // 当前页面路由
        roleMenuList: [], // 菜单列表
        rolePermissionList: [], // 功能列表
        roleDepartmentId: '', // 部门id
        warehouseLoginInfoOffice: {},
    },
    getters: {},
    mutations: {
      setCurPagePath(state, payload) {
        state.curPagePath = payload;
      },
      setRoleMenuList(state, payload) {
        state.roleMenuList = payload;
      },
      setRolePermissionList(state, payload) {
        state.rolePermissionList = payload;
      },
      setRoleDepartmentId(state, payload) {
        state.roleDepartmentId = payload;
      },
      
      
      setLoginInfoOffice(state, payload) {
        state.warehouseLoginInfoOffice = payload;
      },
      
    },
    actions: {}
};

export default userInfo;