<template>
  <section class="q-pa-md">
    <q-banner rounded class="bg-white">
      <h1 class="text-h5 q-my-none">Page not found</h1>
      <template #action>
        <q-btn flat no-caps color="primary" label="Back to workouts" :to="{ name: 'root' }" />
      </template>
    </q-banner>
  </section>
</template>
