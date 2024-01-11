
const userInfo = {
    namespaced: true,
    state: {
        curPagePath: 'trademarkWarehouse', // 当前页面路由
        roleMenuList: [], // 菜单列表
        rolePermissionList: [], // 功能列表
        warehouseLoginInfoOffice: '',
        agentInfo: {},
        currentRoute: null, // 当前路由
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
      
      setLoginInfoOffice(state, payload) {
        state.warehouseLoginInfoOffice = payload;
      },
      
      setAgentInfo(state, payload) {
        state.agentInfo = payload
      },
      
      setCurrentRoute (state, route) {
        state.currentRoute = route
      },
    },
    actions: {}
};

export default userInfo;