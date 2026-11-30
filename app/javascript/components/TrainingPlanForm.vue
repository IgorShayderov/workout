<template>
  <FormWrapper
    :errors="errors"
    :should-show-form="shouldShowForm"
    submit-title="Assign training plan"
    @submit-form="assignTrainingPlan"
    @close-form="closeForm"
  >
    <q-select
      v-model="formData.selectedTrainingProgramId"
      :options="getTrainingPrograms"
      option-label="title"
      option-value="id"
      label="Training program"
      class="training-program-select"
      emit-value
      map-options
      outlined
    />
    <q-input v-model="formData.startTime" type="time" label="Start time" name="start_time" stack-label outlined />
    <q-input v-model="formData.endTime" type="time" label="End time" name="end_time" stack-label outlined />
  </FormWrapper>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import { splitTimeDate } from '../helpers/dates';

import formHelpers from '../mixins/formHelpers';

import FormWrapper from './shared/FormWrapper.vue';

export default {
  mixins: [formHelpers],
  props: {
    dateInfo: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      formData: {
        selectedTrainingProgramId: null,
        startTime: '',
        endTime: '',
      },
    };
  },
  methods: {
    ...mapActions('trainingPrograms',
        ['saveTrainingPlan'],
    ),
    calcDateFromTime(time) {
      const { year, month, day } = this.dateInfo;
      const { hours, minutes } = splitTimeDate(time);

      return new Date(year, month - 1, day, hours, minutes);
    },
    assignTrainingPlan() {
      if (!this.formData.selectedTrainingProgramId) {
        this.errors = {
          training_program: ['can\'t be blank'],
        };
      } else {
        const timeData = {
          start_time: this.formData.startTime ? this.calcDateFromTime(this.formData.startTime) : null,
          end_time: this.formData.endTime ? this.calcDateFromTime(this.formData.endTime) : null,
        };

        this.saveTrainingPlan({
          trainingPlanData: timeData,
          trainingProgramId: this.formData.selectedTrainingProgramId,
        })
            .then(
                () => {
                  this.clearForm();
                  this.closeForm();
                },
                (errors) => {
                  this.errors = errors;
                },
            );
      }
    },
  },
  computed: {
    ...mapGetters('trainingPrograms',
        ['getTrainingPrograms'],
    ),
  },
  components: {
    FormWrapper,
  },
};
</script>
