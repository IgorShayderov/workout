<template>
  <FormWrapper
    :errors="errors"
    :should-show-form="shouldShowForm"
    :submit-title="submitButtonTitle"
    @submit-form="exerciseFormSubmitHandler"
    @close-form="closeForm"
  >

    <q-input v-model="formData.title" label="Title" data-test-id="title" outlined />

    <q-file
      v-if="!currentExercise?.image"
      v-model="formData.image"
      label="Image"
      name="exercise_image"
      accept="image/*"
      clearable
      outlined
    />

    <div v-else>
      <p class="text-subtitle2 q-mb-none">Image</p>
      <div class="row items-center q-gutter-x-sm">
        <a
          target="_blank"
          rel="noopener"
          :href="currentExercise.image.url"
        >
          {{ currentExercise.image.filename }}
        </a>
        <q-btn
          icon="delete"
          aria-label="Remove exercise image"
          color="negative"
          flat
          round
          @click="showImageRemoval = true"
        />
      </div>
    </div>

    <q-dialog v-model="showImageRemoval" aria-label="Remove exercise image">
      <q-card>
        <q-card-section>
          Remove {{ currentExercise?.image?.filename }}?
        </q-card-section>
        <q-card-actions align="right">
          <q-btn label="Cancel" flat @click="showImageRemoval = false" />
          <q-btn label="Remove image" color="negative" unelevated @click="deleteAttachedImage" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </FormWrapper>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import formHelpers from '../mixins/formHelpers';

import FormWrapper from './shared/FormWrapper.vue';

export default {
  mixins: [formHelpers],
  props: {
    id: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      formData: {
        title: '',
        image: null,
      },
      showImageRemoval: false,
    };
  },
  watch: {
    id: {
      immediate: true,
      handler() {
        this.formData.title = this.currentExercise?.title ?? '';
        this.formData.image = null;
        this.showImageRemoval = false;
      },
    },
  },
  methods: {
    ...mapActions('adminPanel',
        ['createAndSaveExercise', 'updateAndSaveExercise', 'processAttachedImageDeletion'],
    ),
    cleanUpAndClose() {
      this.clearForm();
      this.closeForm();
    },
    createExercise() {
      this.createAndSaveExercise(this.exerciseParams)
          .then(() => {
            this.cleanUpAndClose();
          },
          (errors) => {
            this.errors = errors;
          });
    },
    updateExercise() {
      this.updateAndSaveExercise({ exerciseParams: this.exerciseParams, id: this.id })
          .then(() => {
            this.cleanUpAndClose();
          },
          (errors) => {
            this.errors = errors;
          });
    },
    exerciseFormSubmitHandler() {
      this.id > 0 ? this.updateExercise() : this.createExercise();
    },
    deleteAttachedImage() {
      this.showImageRemoval = false;
      this.processAttachedImageDeletion({ attachmentId: this.currentExercise.image.id, exercise: this.currentExercise })
          .catch((errors) => {
            this.errors = errors;
          });
    },
  },
  computed: {
    ...mapGetters('adminPanel',
        ['getExerciseById'],
    ),
    currentExercise() {
      return this.getExerciseById(this.id);
    },
    submitButtonTitle() {
      return this.id > 0 ? 'Update exercise' : 'Create exercise';
    },
    exerciseParams() {
      const formData = new FormData();

      Object.keys(this.formData).forEach((formDataKey) => {
        if (this.formData[formDataKey] === null) {
          return;
        }

        formData.append(`exercise[${formDataKey}]`, this.formData[formDataKey]);
      });

      return formData;
    },
  },
  components: {
    FormWrapper,
  },
};
</script>
