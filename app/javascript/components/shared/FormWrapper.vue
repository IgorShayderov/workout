<template>
  <q-dialog
    :model-value="shouldShowForm"
    :aria-label="submitTitle"
    @update:model-value="$emit('close-form')"
  >
    <q-card class="form-wrapper">
      <q-form novalidate @submit="$emit('submit-form')">
        <q-card-section class="row items-center justify-between no-wrap q-gutter-x-md">
          <h2 class="text-h6 q-my-none">{{ submitTitle }}</h2>
          <q-btn
            class="form__btn-close"
            icon="close"
            aria-label="Close form"
            round
            flat
            @click="$emit('close-form')"
          />
        </q-card-section>

        <q-card-section class="q-gutter-y-md">
          <slot />
          <ErrorsViewer :errors="errors" />
        </q-card-section>

        <q-card-actions align="right" class="q-px-md q-pb-md">
          <q-btn
            class="form__btn-submit"
            type="submit"
            color="primary"
            :label="submitTitle"
            unelevated
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script>
import ErrorsViewer from '../ErrorsViewer.vue';

export default {
  emits: ['close-form', 'submit-form'],
  props: {
    shouldShowForm: {
      type: Boolean,
    },
    errors: {
      type: [Array, Object],
      required: true,
    },
    submitTitle: {
      type: String,
      required: true,
    },
  },
  components: {
    ErrorsViewer,
  },
};
</script>

<style scoped>
.form-wrapper {
  width: min(36rem, 100%);
}
</style>
