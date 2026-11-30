<template>
  <q-card
    flat
    bordered
    class="training-program"
    :class="{ 'training-program--link': trainingProgram }"
    :role="trainingProgram ? 'link' : undefined"
    :tabindex="trainingProgram ? 0 : undefined"
    @click="addExercises"
    @keydown.enter.self.prevent="addExercises"
  >
    <q-card-section>
      <h5 class="training-program__title text-h6 q-my-none">
        {{ title || trainingProgram.title }}
      </h5>

      <div v-if="trainingProgram" class="training-program-info q-mt-sm">
        <p class="q-mb-xs">
          Location: {{ trainingProgram.location }}
        </p>
        <p class="q-mb-none">
          Exercises: {{ countTrainingProgramExercises }}
        </p>
      </div>

      <div v-if="$slots.body" class="q-mt-md">
        <slot name="body"></slot>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  props: {
    trainingProgram: {
      type: Object,
    },
    title: {
      type: String,
    },
  },
  methods: {
    addExercises() {
      if (this.trainingProgram) {
        this.$router.push({
          name: 'trainingProgramExercises',
          params: { trainingProgramId: this.trainingProgram.id },
        });
      }
    },
  },
  computed: {
    countTrainingProgramExercises() {
      return this.trainingProgram.exercises.length || 'No';
    },
  },
};
</script>

<style scoped>
.training-program {
  height: 100%;
}

.training-program--link {
  cursor: pointer;
}

.training-program--link:hover,
.training-program--link:focus-visible {
  border-color: var(--q-primary);
}

.training-program--link:focus-visible {
  outline: 2px solid var(--q-primary);
  outline-offset: 2px;
}

.training-program__title {
  overflow-wrap: anywhere;
}
</style>
