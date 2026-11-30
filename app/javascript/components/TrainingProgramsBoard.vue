<template>
  <section class="program-board">
    <header class="program-board__header">
      <h1 class="text-h4 q-my-none">Training programs</h1>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="add"
        label="Make new program"
        @click="shouldShowForm = true"
      />
    </header>

    <div v-if="getTrainingPrograms.length" class="training-programs">
      <TrainingProgram
        v-for="trainingProgram in getTrainingPrograms"
        :key="trainingProgram.id"
        :trainingProgram="trainingProgram"
        :data-id="trainingProgram.id"
      />
    </div>
    <q-banner v-else rounded class="bg-white">No training programs yet</q-banner>

    <TrainingProgramForm
      :shouldShowForm="shouldShowForm"
      @close-form="shouldShowForm = false"
    />
  </section>
</template>

<script>
import { mapGetters } from 'vuex';

import TrainingProgram from './TrainingProgram.vue';
import TrainingProgramForm from './TrainingProgramForm.vue';

export default {
  data() {
    return {
      shouldShowForm: false,
    };
  },
  computed: {
    ...mapGetters('trainingPrograms', ['getTrainingPrograms']),
  },
  components: {
    TrainingProgram,
    TrainingProgramForm,
  },
};
</script>

<style scoped>
.program-board__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block-end: 1rem;
}

.training-programs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
}

.program-board {
  max-width: 72rem;
  margin-inline: auto;
}
</style>
