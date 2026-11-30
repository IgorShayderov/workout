<template>
  <section class="calendar-day q-pa-md">
    <h1 class="text-h4 q-mt-none q-mb-lg">
      Training plans
    </h1>

    <div class="calendar-day__training-plans">
      <q-banner v-if="trainingPlans.length === 0" rounded class="bg-white">
        No training plans
      </q-banner>

      <q-list v-else bordered separator tag="ul" class="bg-white rounded-borders q-ma-none q-pa-none">
        <q-item
          v-for="trainingPlan in trainingPlans"
          :key="trainingPlan.id"
          tag="li"
        >
          <q-item-section>{{ trainingInfo(trainingPlan) }}</q-item-section>
        </q-item>
      </q-list>
    </div>

    <TrainingPlanForm
      :shouldShowForm="shouldShowForm"
      @close-form="shouldShowForm = false"
      :dateInfo="dateInfo"
    />

    <q-btn
      data-test-id="add-training-plan-btn"
      unelevated
      no-caps
      color="primary"
      icon="add"
      label="Add training plan"
      class="q-mt-md"
      @click="shouldShowForm = true"
    />
  </section>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import TrainingPlanForm from './TrainingPlanForm.vue';

export default {
  props: {
    day: {
      type: [String, Number],
      required: true,
    },
    month: {
      type: [String, Number],
      required: true,
    },
    year: {
      type: [String, Number],
      required: true,
    },
  },
  created() {
    if (this.trainingPlans.length === 0) {
      this.loadTrainingPlans({ year: this.year, month: this.month, day: this.day });
    }
  },
  data() {
    return {
      shouldShowForm: false,
    };
  },
  methods: {
    ...mapActions('trainingPrograms',
        ['loadTrainingPlans'],
    ),
    trainingInfo(trainingPlan) {
      const startTime = this.getTime(trainingPlan.start_time);
      const endTime = this.getTime(trainingPlan.end_time);
      const title = this.getTrainingProgramById(trainingPlan.training_program_id)?.title ?? '';

      return `${startTime} - ${endTime} ${title}`;
    },
    getTime(dateStr) {
      const date = new Date(dateStr);
      const minutes = String(date.getMinutes()).padStart(2, '0');

      return `${date.getHours()}:${minutes}`;
    },
  },
  computed: {
    ...mapGetters('trainingPrograms',
        ['getTrainingPlansByDate', 'getTrainingProgramById'],
    ),
    trainingPlans() {
      return this.getTrainingPlansByDate(this.year, this.month, this.day);
    },
    dateInfo() {
      return {
        day: this.day,
        month: this.month,
        year: this.year,
      };
    },
  },
  components: {
    TrainingPlanForm,
  },
};
</script>

<style scoped>
.calendar-day {
  max-width: 52rem;
  margin-inline: auto;
}
</style>
