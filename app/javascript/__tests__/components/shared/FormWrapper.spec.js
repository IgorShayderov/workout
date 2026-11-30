import { DOMWrapper, flushPromises, mount } from '@vue/test-utils';
import FormWrapper from '@js/components/shared/FormWrapper.vue';

const mountOptions = {
  attachTo: document.body,
  props: {
    errors: [],
    submitTitle: '_',
    shouldShowForm: true,
  },
};

describe('FormWrapper component', () => {
  let wrapper;
  const body = new DOMWrapper(document.body);

  beforeEach(async () => {
    wrapper = mount(FormWrapper, mountOptions);
    await flushPromises();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('form opens when visibility is enabled', async () => {
    wrapper.unmount();
    wrapper = mount(FormWrapper, {
      ...mountOptions,
      props: { ...mountOptions.props, shouldShowForm: false },
    });

    expect(body.find('.form-wrapper').exists()).toBe(false);
    await wrapper.setProps({ shouldShowForm: true });
    await flushPromises();
    expect(body.get('.form-wrapper').isVisible()).toBe(true);
  });

  test('emit close form on click close button', async () => {
    const expected = 1;

    const closeButton = body.get('.form__btn-close');

    await closeButton.trigger('click');

    const result = wrapper.emitted('close-form').length;

    expect(result).toBe(expected);
  });

  test('emit submit on click submit button', async () => {
    const expected = 1;

    const submitButton = body.get('.form__btn-submit');

    await submitButton.trigger('click');
    await flushPromises();

    const result = wrapper.emitted('submit-form').length;

    expect(result).toBe(expected);
  });

  test('renders submit title', async () => {
    const expected = 'Submit title';

    await wrapper.setProps({ submitTitle: expected });

    const submitButton = body.get('.form__btn-submit');
    const result = submitButton.text();

    expect(result).toBe(expected);
  });
});
