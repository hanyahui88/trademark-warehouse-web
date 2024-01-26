import * as type from '../mutation-types';
import base from '@/utils/js/base';


const warehouse = {
  namespaced: true,
  state: {
    selectBrandArr: [], // 已选的商标
  },
  getters: {},
  mutations: {
    [type.SET_SELECTED_BRAND_ARR](state, payload) {
      state.selectBrandArr = payload;
    },
  },
  actions: {}
};

export default warehouse;
