import { mount } from '@vue/test-utils';
import CalendarDay from '@js/components/CalendarDay.vue';
import TrainingPlanForm from '@js/components/TrainingPlanForm.vue';
import { createStore } from 'vuex';

const modules = {
  trainingPrograms: {
    namespaced: true,
  },
};
const getters = {
  'trainingPrograms/getTrainingPlansByDate': vi.fn(),
  'trainingPrograms/getTrainingProgramById': vi.fn(),
};
const actions = {
  'trainingPrograms/loadTrainingPlans': vi.fn(),
};
const mountOptions = {
  props: {
    day: 0,
    month: 0,
    year: 0,
  },
};
const storeOptions = {
  modules,
  getters,
  actions,
};

function mountCalendarDay() {
  return mount(CalendarDay, {
    ...mountOptions,
    global: {
      plugins: [createStore(storeOptions)],
      stubs: { TrainingPlanForm: true },
    },
  });
}

describe('CalendarDay component', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test('render dummy text when there are no training plans', () => {
    getters['trainingPrograms/getTrainingPlansByDate'].mockReturnValue(() => []);

    const wrapper = mountCalendarDay();
    const expected = 'No training plans';

    const trainingPlans = wrapper.find('.calendar-day__training-plans');
    const result = trainingPlans.text();

    expect(result).toContain(expected);
  });

  test('doesn\'t render dummy text when training plans exists', () => {
    getters['trainingPrograms/getTrainingPlansByDate'].mockReturnValue(() => [{ id: 0 }]);
    getters['trainingPrograms/getTrainingProgramById'].mockReturnValue(() => ({}));

    const wrapper = mountCalendarDay();
    const expected = 'No training plans';

    const trainingPlans = wrapper.find('.calendar-day__training-plans');
    const result = trainingPlans.text();

    expect(result).not.toContain(expected);
  });

  test('render training plan\'s info', () => {
    const trainingPlanMock = {
      id: 0,
      start_time: '2021-02-05T12:05:00',
      end_time: '2021-02-05T14:08:00',
    };

    getters['trainingPrograms/getTrainingPlansByDate'].mockReturnValue(() => [trainingPlanMock]);
    getters['trainingPrograms/getTrainingProgramById'].mockReturnValue(() => ({ title: 'title' }));

    const wrapper = mountCalendarDay();
    const expected = '12:05 - 14:08 title';

    const trainingPlan = wrapper.find('.calendar-day__training-plans li');
    const result = trainingPlan.text();

    expect(result).toContain(expected);
  });

  describe('form emits close-form', () => {
    let wrapper;

    beforeEach(() => {
      getters['trainingPrograms/getTrainingPlansByDate'].mockReturnValue(() => []);

      wrapper = mountCalendarDay();
    });

    test('close form', async () => {
      const trainingPlanForm = wrapper.findComponent(TrainingPlanForm);
      await wrapper.get('[data-test-id="add-training-plan-btn"]').trigger('click');

      await trainingPlanForm.vm.$emit('close-form');

      expect(trainingPlanForm.props('shouldShowForm')).toBe(false);
    });
  });

  describe('click on add training plan button', () => {
    let wrapper;

    beforeEach(() => {
      getters['trainingPrograms/getTrainingPlansByDate'].mockReturnValue(() => []);

      wrapper = mountCalendarDay();
    });

    test('show form', async () => {
      const expected = true;

      const addTrainingPlanButton = wrapper.find('[data-test-id=\'add-training-plan-btn\']');

      await addTrainingPlanButton.trigger('click');

      const result = wrapper.vm.shouldShowForm;

      expect(result).toBe(expected);
    });
  });
});
