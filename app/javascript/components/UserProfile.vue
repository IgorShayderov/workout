<template>
  <section class="user-profile q-pa-md">
    <h1 class="text-h4 q-mt-none q-mb-lg">
      Profile
    </h1>

    <q-card flat bordered>
      <q-list separator>
        <q-item>
          <q-item-section avatar>
            <q-icon name="person" color="primary" />
          </q-item-section>
          <q-item-section>
            <q-item-label caption>Name</q-item-label>
            <q-item-label class="user-profile__value">{{ userInfo.name }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="mail" color="primary" />
          </q-item-section>
          <q-item-section>
            <q-item-label caption>E-mail</q-item-label>
            <q-item-label class="user-profile__value">{{ userInfo.email }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card>
  </section>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  computed: {
    ...mapGetters('system', { userInfo: 'getUserInfo' }),
  },
};
</script>

<style scoped>
.user-profile {
  max-width: 36rem;
  margin-inline: auto;
}

.user-profile__value {
  overflow-wrap: anywhere;
}
</style>
