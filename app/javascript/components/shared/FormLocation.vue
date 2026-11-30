<template>
  <div>
    <p class="text-subtitle2 q-mb-none">Where to train?</p>
    <q-option-group
      :model-value="location"
      :options="availableLocations"
      aria-label="Where to train?"
      @update:model-value="$emit('change-location', $event)"
      inline
    />
  </div>
</template>

<script>
export default {
  emits: ['change-location'],
  props: {
    location: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      availableLocations: [
        { label: 'Gym', value: 'gym' },
        { label: 'Outdoors', value: 'outdoors' },
      ],
    };
  },
};
</script>
