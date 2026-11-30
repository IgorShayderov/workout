<template>
  <q-layout view="hHh lpR fFf" class="workout-layout">
    <q-header bordered class="workout-header">
      <TheNavigation />
    </q-header>

    <q-page-container>
      <q-page class="workout-page">
        <main>
          <router-view />
        </main>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script>
import { mapActions } from 'vuex';
import TheNavigation from './components/TheNavigation.vue';

export default {
  components: { TheNavigation },
  provide() {
    return { showFlashMessage: this.showFlashMessage };
  },
  created() {
    const token = document.querySelector('meta[name="csrf-token"]')?.content ?? '';
    this.saveToken(token);
  },
  mounted() {
    if (document.referrer.includes('/users/sign_in')) {
      this.showFlashMessage('You have successfully logged in');
    }
  },
  methods: {
    ...mapActions('system', ['saveToken']),
    showFlashMessage(message) {
      this.$q.notify({ message, timeout: 5000, attrs: { role: 'status' } });
    },
  },
};
</script>
