<template>
  <FormWrapper
    :errors="errors"
    :should-show-form="shouldShowForm"
    submit-title="Create training program"
    @submit-form="createTrainingProgram"
    @close-form="closeForm"
  >
    <q-input v-model="formData.title" label="Title" data-test-id="title" outlined />
    <q-input
      v-model="formData.description"
      type="textarea"
      label="Description (optional)"
      data-test-id="description"
      rows="4"
      outlined
    />

    <FormLocation
      :location="formData.location"
      @change-location="changeLocation"
    />

  </FormWrapper>
</template>

<script>
import { mapActions } from 'vuex';

import formHelpers from '../mixins/formHelpers';

import FormLocation from './shared/FormLocation.vue';
import FormWrapper from './shared/FormWrapper.vue';

export default {
  mixins: [formHelpers],
  data() {
    return {
      formData: {
        title: '',
        description: '',
        location: '',
      },
    };
  },
  methods: {
    ...mapActions('trainingPrograms',
        ['createAndSaveTrainingProgram'],
    ),
    createTrainingProgram() {
      const trainingProgramParams = {
        title: this.formData.title,
        description: this.formData.description,
        location: this.formData.location,
      };

      this.createAndSaveTrainingProgram(trainingProgramParams)
          .then(() => {
            this.clearForm();
            this.closeForm();
          },
          (errors) => {
            this.errors = errors;
          });
    },
    changeLocation(location) {
      this.formData.location = location;
    },
  },
  components: {
    FormLocation,
    FormWrapper,
  },
};
</script>
