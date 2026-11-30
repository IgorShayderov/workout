<template>
  <q-btn
    class="training-program-exercise"
    :class="{ 'training-program-exercise_selected': selected }"
    :label="title"
    :outline="!selected"
    :aria-pressed="selected"
    color="primary"
    unelevated
    no-caps
    @click="$emit('toggle-exercise')"
  />
</template>

<script>
export default {
  emits: ['toggle-exercise'],
  props: {
    title: {
      type: String,
      required: true,
    },
    selected: Boolean,
  },
};
</script>

<style scoped>
.training-program-exercise {
  align-self: stretch;
  flex: 0 1 auto;
  min-height: 2.75rem;
  max-width: 100%;
  overflow-wrap: anywhere;
}
</style>
