<template>
  <q-toolbar class="workout-toolbar">
    <q-toolbar-title class="workout-brand">
      Workout
    </q-toolbar-title>

    <nav class="workout-navigation" aria-label="Main navigation">
      <q-btn
        flat no-caps icon="fitness_center" label="Programs"
        :to="{ name: 'root' }" :aria-current="currentLocation('root', 'trainingProgramExercises')"
      />
      <q-btn
        flat no-caps icon="calendar_today" label="Calendar"
        :to="{ name: 'calendar' }" :aria-current="currentLocation('calendar', 'calendarDay')"
      />
      <q-btn
        flat no-caps icon="person_outline" label="Profile"
        :to="{ name: 'profile' }" :aria-current="currentLocation('profile')"
      />
      <q-btn
        v-if="getUserInfo.admin"
        flat no-caps icon="admin_panel_settings" label="Admin panel"
        :to="{ name: 'adminPanelExercises' }" :aria-current="currentLocation('adminPanelExercises')"
      />
      <form :action="`${getRootPath}users/sign_out`" method="post">
        <input type="hidden" name="_method" value="delete">
        <input type="hidden" name="authenticity_token" :value="getToken">
        <q-btn flat no-caps type="submit" icon="logout" label="Sign out" />
      </form>
    </nav>
  </q-toolbar>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  computed: {
    ...mapGetters('system', ['getRootPath', 'getUserInfo', 'getToken']),
  },
  methods: {
    currentLocation(route, childRoute) {
      if (this.$route.name === route) return 'page';
      if (childRoute && this.$route.name === childRoute) return 'location';
    },
  },
};
</script>

<style scoped>
.workout-toolbar {
  max-width: 72rem;
  margin-inline: auto;
  padding-inline: max(1rem, env(safe-area-inset-left)) max(1rem, env(safe-area-inset-right));
  gap: 0.75rem;
}

.workout-brand {
  font-weight: 700;
  padding: 0;
}

.workout-navigation {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.workout-navigation :deep(.q-btn) {
  min-height: 44px;
}

.workout-navigation :deep([aria-current]) {
  background: #dfede6;
  color: var(--q-primary);
}

@media (max-width: 720px) {
  .workout-toolbar {
    flex-wrap: wrap;
    gap: 0.125rem;
    padding-block: 0.5rem;
  }

  .workout-brand,
  .workout-navigation {
    flex-basis: 100%;
  }

  .workout-navigation {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 0;
  }

  .workout-navigation :deep(.q-btn) {
    padding: 0.25rem;
    font-size: 0.6875rem;
    line-height: 1.2;
  }

  .workout-navigation form :deep(.q-btn) {
    width: 100%;
  }

  .workout-navigation :deep(.q-btn__content) {
    flex-direction: column;
    gap: 0.25rem;
  }

  .workout-navigation :deep(.q-icon) {
    margin: 0;
    font-size: 1.25rem;
  }
}
</style>
