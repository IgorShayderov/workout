import { mount } from '@vue/test-utils';
import TrainingProgram from '@js/components/TrainingProgram.vue';

const mocks = {
  $router: [],
};

describe('TrainingProgram component', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('dummy new training program', () => {
    test('render title', () => {
      const wrapper = mount(TrainingProgram, {
        props: { trainingProgram: undefined, title: 'New program' },
      });
      const expected = 'New program';

      const result = wrapper.text();

      expect(result).toContain(expected);
    });

    test('doesn\'t render training program info block', () => {
      const wrapper = mount(TrainingProgram, { props: { trainingProgram: undefined, title: '_' } });
      const expected = false;

      const result = wrapper.find('.training-program-info').exists();

      expect(result).toBe(expected);
    });

    test('doesn\'t navigate to exercises board', async () => {
      const wrapper = mount(TrainingProgram, {
        props: { trainingProgram: undefined, title: '_' },
        global: { mocks },
      });
      const expected = 0;

      await wrapper.trigger('click');

      const result = mocks.$router.length;

      expect(result).toBe(expected);
    });

    test('renders slot', () => {
      const wrapper = mount(TrainingProgram, {
        props: { trainingProgram: undefined, title: '_' },
        slots: { body: 'Make new program' },
      });
      const expected = 'Make new program';

      const result = wrapper.text();

      expect(result).toContain(expected);
    });
  });

  describe('real training program', () => {
    const trainingProgram = {
      id: 1,
      title: 'First training program',
      location: 'gym',
      exercises: [{ id: 0 }],
    };

    test('renders training program title', () => {
      const wrapper = mount(TrainingProgram, { props: { trainingProgram } });
      const expected = 'First training program';

      const result = wrapper.text();

      expect(result).toContain(expected);
    });

    test('renders training program location', () => {
      const wrapper = mount(TrainingProgram, { props: { trainingProgram } });
      const expected = 'gym';

      const result = wrapper.find('.training-program-info').text();

      expect(result).toContain(expected);
    });

    test('renders training program exercises count', () => {
      const wrapper = mount(TrainingProgram, { props: { trainingProgram } });
      const expected = 'Exercises: 1';

      const result = wrapper.find('.training-program-info').text();

      expect(result).toContain(expected);
    });

    test('renders stub text when there are no exercises in program', () => {
      const trainingProgram = { exercises: [] };
      const wrapper = mount(TrainingProgram, { props: { trainingProgram } });
      const expected = 'No';

      const result = wrapper.find('.training-program-info').text();

      expect(result).toContain(expected);
    });

    test('on click navigate to exercises board', async () => {
      const wrapper = mount(TrainingProgram, { props: { trainingProgram }, global: { mocks } });
      const expected = {
        name: 'trainingProgramExercises',
        params: { trainingProgramId: trainingProgram.id },
      };

      await wrapper.trigger('click');

      const result = mocks.$router[0];

      expect(result).toStrictEqual(expected);
    });
  });
});
