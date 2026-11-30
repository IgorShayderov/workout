<template>
  <section class="exercises-addition q-pa-md">
    <h1 class="text-h4 text-weight-medium q-mt-none q-mb-md">Exercises</h1>

    <div class="exercises-list q-mb-lg">
      <ExerciseView
        v-for="exercise in getExercises"
        :key="exercise.id"
        :title="exercise.title"
        :data-id="exercise.id"
        :selected="selectedExerciseIds.has(exercise.id)"
        @toggle-exercise="toggleExercise(exercise.id)"
      />
    </div>

    <ErrorsViewer :errors="errors" />

    <div class="row q-col-gutter-md q-mb-md">
      <section class="col-12 col-sm-6">
        <q-card flat bordered class="picked-exercises full-height">
          <q-card-section>
            <h2 class="text-h6 q-mt-none q-mb-sm">Picked exercises</h2>
            <ol v-if="selectedExercises.length" class="picked-exercises__list q-pl-md q-mb-none">
              <li v-for="exercise in selectedExercises" :key="exercise.id">{{ exercise.title }}</li>
            </ol>
          </q-card-section>
          <q-card-actions class="q-px-md q-pb-md">
            <q-btn
              :disable="selectedExerciseIds.size === 0"
              color="primary"
              label="Confirm"
              no-caps
              @click="saveExercises"
            />
          </q-card-actions>
        </q-card>
      </section>

      <section class="col-12 col-sm-6">
        <q-card flat bordered class="program-exercises full-height">
          <q-card-section>
            <h2 class="text-h6 q-mt-none q-mb-sm">Program exercises</h2>
            <ol v-if="trainingProgramExercises.length" class="program-exercises__list q-pl-md q-mb-none">
              <li
                v-for="exercise in trainingProgramExercises"
                :key="exercise.training_program_exercise_id"
                class="program-exercises__list-item"
                :data-test-id="exercise.id"
              >
                <div class="program-exercises__item">
                  <span>{{ exercise.title }}</span>
                  <q-btn
                    class="program-exercises__delete-item"
                    :aria-label="`Remove ${exercise.title}`"
                    color="negative"
                    icon="delete_outline"
                    flat
                    round
                    @click="deleteExercise(exercise)"
                  />
                </div>
              </li>
            </ol>
          </q-card-section>
        </q-card>
      </section>
    </div>

    <TrainingProgramComments
      :training-program-id="trainingProgramId.toString()"
      @comment-error="errors = $event"
      @clear-errors="clearErrors"
    />
  </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import ExerciseView from './ExerciseView.vue';
import ErrorsViewer from './ErrorsViewer.vue';
import TrainingProgramComments from './TrainingProgramComments.vue';

export default {
  components: {
    ExerciseView,
    ErrorsViewer,
    TrainingProgramComments,
  },
  inject: ['showFlashMessage'],
  beforeRouteEnter(to, from, next) {
    next((vm) => {
      if (vm.getExercises.length === 0) {
        vm.loadExercises();
      }
    });
  },
  beforeRouteUpdate() {
    this.selectedExerciseIds.clear();
    this.clearErrors();
  },
  props: {
    trainingProgramId: {
      type: [Number, String],
      required: true,
    },
  },
  data() {
    return {
      selectedExerciseIds: new Set(),
      errors: [],
    };
  },
  methods: {
    ...mapActions('trainingPrograms', ['processTrainingProgramExercises', 'deleteExerciseFromProgram']),
    ...mapActions('adminPanel', ['loadExercises']),
    clearErrors() {
      this.errors = [];
    },
    toggleExercise(exerciseId) {
      if (this.selectedExerciseIds.has(exerciseId)) {
        this.selectedExerciseIds.delete(exerciseId);
      } else {
        this.selectedExerciseIds.add(exerciseId);
      }
    },
    saveExercises() {
      this.clearErrors();

      const exercises = Array.from(this.selectedExerciseIds, (id) => ({ exercise_id: id }));

      this.processTrainingProgramExercises({
        trainingProgramId: this.trainingProgramId,
        exercises,
      }).then((data) => {
        if (data.errors) {
          this.errors = data.errors;
        }

        this.selectedExerciseIds.clear();
      });
    },
    deleteExercise(exercise) {
      this.deleteExerciseFromProgram({
        trainingProgramId: this.trainingProgramId,
        trainingProgramExerciseId: exercise.training_program_exercise_id,
      }).then(() => {
        this.showFlashMessage(`Exercise ${exercise.title} has been successfully deleted`);
      });
    },
  },
  computed: {
    ...mapGetters('trainingPrograms', ['getTrainingProgramById']),
    ...mapGetters('adminPanel', ['getExercises', 'getExerciseById']),
    selectedExercises() {
      return Array.from(this.selectedExerciseIds, this.getExerciseById);
    },
    trainingProgramExercises() {
      return this.getTrainingProgramById(this.trainingProgramId)?.exercises ?? [];
    },
  },
};
</script>

<style scoped>
.exercises-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.program-exercises__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
