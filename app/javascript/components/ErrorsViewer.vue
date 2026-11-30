<template>
  <q-banner
    v-show="messages.length"
    class="errors-viewer bg-red-1 text-negative"
    role="alert"
    rounded
  >
    <strong>Errors encountered</strong>
    <ul class="errors-viewer__errors">
      <li v-for="(message, index) in messages" :key="index">{{ message }}</li>
    </ul>
  </q-banner>
</template>

<script>
export default {
  props: {
    errors: {
      type: [Object, Array],
      required: true,
    },
  },
  computed: {
    messages() {
      if (Array.isArray(this.errors)) return this.errors;

      return Object.entries(this.errors).flatMap(([field, errors]) => {
        const label = field.charAt(0).toUpperCase() + field.slice(1).replaceAll('_', ' ');
        return errors.map((error) => `${label} ${error}`);
      });
    },
  },
};
</script>

<style scoped>
.errors-viewer {
  margin-block: 0.75rem;
}

.errors-viewer__errors {
  margin: 0.25rem 0 0;
  padding-inline-start: 1.25rem;
}
</style>
