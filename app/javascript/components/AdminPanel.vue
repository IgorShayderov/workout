<template>
  <router-view></router-view>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  inject: ['showFlashMessage'],
  beforeRouteEnter(to, from, next) {
    next(async (vueInstance) => {
      const isUserAdmin = await vueInstance.isUserAdmin();

      if (!isUserAdmin) {
        vueInstance.$router.push({ name: 'root' });
        vueInstance.showFlashMessage('You must be admin to be able to use admin panel');
      }
    });
  },
  methods: {
    ...mapActions('system', ['isUserAdmin']),
  },
};
</script>
