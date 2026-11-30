<template>
  <section class="exercises q-pa-md">
    <div class="exercises__header row items-center justify-between q-mb-md">
      <h1 class="text-h4 text-weight-medium q-my-none">Admin panel</h1>
      <q-btn color="primary" icon="add" label="Add exercise" no-caps @click="openExerciseForm()" />
    </div>

    <q-input
      v-model="searchFilter"
      class="exercises__search q-mb-md"
      outlined
      dense
      placeholder="Search exercises..."
      aria-label="Search exercises"
    >
      <template #prepend>
        <q-icon name="search" />
      </template>
    </q-input>

    <q-markup-table class="exercises__list" flat bordered>
      <thead>
        <tr>
          <th scope="col" class="text-left">Title</th>
          <th scope="col">Image</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="exercise in filteredExercises"
          :key="exercise.id"
          :data-exercise-id="exercise.id"
        >
          <th scope="row" class="exercises__title text-left text-weight-medium">{{ exercise.title }}</th>
          <td class="text-center" :aria-label="exercise.image ? 'Image attached' : 'No image attached'">
            <q-icon
              :name="exercise.image ? 'check' : 'close'"
              :color="exercise.image ? 'positive' : 'grey-7'"
              size="sm"
            />
          </td>
          <td>
            <div class="exercises__actions">
              <q-btn flat dense no-caps color="primary" label="Update" @click="openExerciseForm(exercise.id)" />
              <q-btn flat dense no-caps color="negative" label="Delete" @click="exerciseToDelete = exercise" />
            </div>
          </td>
        </tr>
        <tr v-if="filteredExercises.length === 0">
          <td colspan="3" class="text-center text-grey-7">No exercises found</td>
        </tr>
      </tbody>
    </q-markup-table>

    <AdminPanelExerciseForm
      :id="exerciseId"
      :should-show-form="shouldShowForm"
      @close-form="closeExerciseForm"
    />

    <q-dialog
      :model-value="exerciseToDelete !== null"
      aria-labelledby="delete-exercise-title"
      @update:model-value="closeDeleteDialog"
    >
      <q-card>
        <q-card-section>
          <h2 id="delete-exercise-title" class="text-h6 q-my-none">Delete exercise?</h2>
          <p class="q-mt-sm q-mb-none">{{ exerciseToDelete?.title }}</p>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat no-caps label="Cancel" @click="closeDeleteDialog" />
          <q-btn flat no-caps color="negative" label="Delete" @click="deleteExercise" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import AdminPanelExerciseForm from './AdminPanelExerciseForm.vue';

export default {
  components: { AdminPanelExerciseForm },
  beforeRouteEnter(to, from, next) {
    next((vueInstance) => {
      if (vueInstance.getExercises.length === 0) {
        vueInstance.loadExercises();
      }
    });
  },
  data() {
    return {
      shouldShowForm: false,
      exerciseId: 0,
      exerciseToDelete: null,
      searchFilter: '',
    };
  },
  methods: {
    ...mapActions('adminPanel', ['loadExercises', 'processExerciseDeletion']),
    openExerciseForm(exerciseId = 0) {
      this.exerciseId = exerciseId;
      this.shouldShowForm = true;
    },
    closeExerciseForm() {
      this.exerciseId = 0;
      this.shouldShowForm = false;
    },
    closeDeleteDialog() {
      this.exerciseToDelete = null;
    },
    deleteExercise() {
      this.processExerciseDeletion(this.exerciseToDelete.id);
      this.closeDeleteDialog();
    },
  },
  computed: {
    ...mapGetters('adminPanel', ['getExercises']),
    filteredExercises() {
      const query = this.searchFilter.trim().toLowerCase();

      return this.getExercises.filter((exercise) => exercise.title.toLowerCase().includes(query));
    },
  },
};
</script>

<style scoped>
.exercises__header {
  gap: 0.5rem 1rem;
}

.exercises__search {
  max-width: 26rem;
}

.exercises__title {
  min-width: 7rem;
  white-space: normal;
  overflow-wrap: anywhere;
}

.exercises__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem 0.5rem;
}
</style>
