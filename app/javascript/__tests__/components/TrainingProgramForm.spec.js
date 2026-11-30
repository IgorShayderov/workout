import { DOMWrapper, flushPromises, mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import TrainingProgramForm from '@js/components/TrainingProgramForm.vue';

describe('TrainingProgramForm component', () => {
  const createAndSaveTrainingProgram = vi.fn().mockResolvedValue({});
  const store = createStore({
    modules: {
      trainingPrograms: {
        namespaced: true,
        actions: {
          createAndSaveTrainingProgram,
        },
      },
    },
  });
  let wrapper;
  let titleField;
  let descriptionField;
  let locationGym;
  const body = new DOMWrapper(document.body);

  beforeEach(async () => {
    wrapper = mount(TrainingProgramForm, {
      attachTo: document.body,
      props: {
        shouldShowForm: true,
      },
      global: { plugins: [store] },
    });
    await flushPromises();

    titleField = body.get('input[data-test-id="title"]');
    descriptionField = body.get('textarea[data-test-id="description"]');
    locationGym = body.findAll('[role="radio"]').find((radio) => radio.text() === 'Gym');
  });

  describe('fills the form', () => {
    beforeEach(async () => {
      await descriptionField.setValue('description');
      await locationGym.trigger('click');
    });

    test('with valid attributes closes the form', async () => {
      await titleField.setValue('New training program');
      await body.get('.form__btn-submit').trigger('click');
      await flushPromises();

      expect(createAndSaveTrainingProgram).toHaveBeenCalledWith(expect.anything(), {
        title: 'New training program',
        description: 'description',
        location: 'gym',
      });
      expect(wrapper.emitted('close-form')).toHaveLength(1);
    });

    test('with invalid attributes shows error message', async () => {
      createAndSaveTrainingProgram.mockRejectedValueOnce({ title: ["can't be blank"] });
      await titleField.setValue('');
      await body.get('.form__btn-submit').trigger('click');
      await flushPromises();

      expect(body.get('.errors-viewer').text()).toContain("can't be blank");
    });
  });
});
