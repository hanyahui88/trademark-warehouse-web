<template>
  <div v-loading="homeLoading" class="trademarkWarehouse"></div>
</template>
<script>
import base from '@/utils/js/base';
import GPagination from '@/components/g-pagination';

import { mapState } from 'vuex';
export default {
  components: {
    // GPagination,
  },
  computed: {
    ...mapState('userInfo', {
      rolePermissionList: state => state.rolePermissionList,
      roleDepartmentId: state => state.roleDepartmentId,
      warehouseLoginInfoOffice: state => state.warehouseLoginInfoOffice,
    }),
  },
  data() {
    return {
      homeLoading: false,
      homePagination: {
        pageSize: 20,
        pageNo: 1,
        total: 0
      },
    };
  },
  created() {},
  mounted() {},
  methods: {
    
  },
};
</script>