import { flushPromises, mount } from '@vue/test-utils';
import TrainingPlanForm from '@js/components/TrainingPlanForm.vue';
import FormWrapper from '@js/components/shared/FormWrapper.vue';
import { QSelect } from 'quasar';
import { createStore } from 'vuex';

const modules = {
  trainingPrograms: {
    namespaced: true,
  },
};
const getters = {
  'trainingPrograms/getTrainingPrograms': vi.fn(() => []),
};
const actions = {
  'trainingPrograms/saveTrainingPlan': vi.fn(),
};
const vuexOptions = {
  modules,
  getters,
  actions,
};
const mountOptions = {
  props: {
    dateInfo: {
      year: 0,
      month: 0,
      day: 0,
    },
    shouldShowForm: true,
  },
};

describe('TrainingPlanForm component', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('on close-form event', () => {
    test('emit close form', () => {
      const store = createStore(vuexOptions);
      const wrapper = mount(TrainingPlanForm, { ...mountOptions, global: { plugins: [store] } });
      const expected = 1;

      const formWrapper = wrapper.findComponent(FormWrapper);

      formWrapper.vm.$emit('close-form');

      const result = wrapper.emitted()['close-form'].length;

      expect(result).toBe(expected);
    });
  });

  describe('on submit-form event', () => {
    test('assigns training plan', async () => {
      actions['trainingPrograms/saveTrainingPlan'].mockResolvedValue();

      const store = createStore(vuexOptions);
      const wrapper = mount(TrainingPlanForm, { ...mountOptions, global: { plugins: [store] } });
      const formWrapper = wrapper.findComponent(FormWrapper);

      await wrapper.setData({ formData: { selectedTrainingProgramId: '_' } });
      formWrapper.vm.$emit('submit-form');
      await flushPromises();

      expect(actions['trainingPrograms/saveTrainingPlan']).toHaveBeenCalledTimes(1);
    });

    test('adds error', () => {
      const store = createStore(vuexOptions);
      const wrapper = mount(TrainingPlanForm, { ...mountOptions, global: { plugins: [store] } });
      const formWrapper = wrapper.findComponent(FormWrapper);

      formWrapper.vm.$emit('submit-form');

      expect(wrapper.vm.errors.training_program).toContain("can't be blank");
    });
  });

  test('uses training program titles and ids for the selection', async () => {
    const trainingPrograms = [{ id: 1, title: 'My program' }];
    getters['trainingPrograms/getTrainingPrograms'].mockReturnValue(trainingPrograms);

    const store = createStore(vuexOptions);
    const wrapper = mount(TrainingPlanForm, { ...mountOptions, global: { plugins: [store] } });
    await flushPromises();

    const trainingProgramSelect = wrapper.getComponent(QSelect);
    expect(trainingProgramSelect.props('options')).toEqual(trainingPrograms);
    expect(trainingProgramSelect.props('optionLabel')).toBe('title');
    expect(trainingProgramSelect.props('optionValue')).toBe('id');
  });
});
