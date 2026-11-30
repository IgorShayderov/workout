export default {
  emits: ['close-form'],
  props: {
    shouldShowForm: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      errors: [],
    };
  },
  methods: {
    closeForm() {
      this.$emit('close-form');
      this.clearErrors();
    },
    clearForm() {
      this.formData = this.$options.data.call(this).formData;
    },
    clearErrors() {
      this.errors = [];
    },
  },
};
