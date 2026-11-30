import { mount } from '@vue/test-utils';
import FormLocation from '@js/components/shared/FormLocation.vue';

const mountOptions = {
  props: {
    location: 'gym',
  },
};

describe('FormLocation component', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(FormLocation, mountOptions);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  test('renders both locations', () => {
    expect(wrapper.findAll('[role="radio"]').map((radio) => radio.text())).toEqual(['Gym', 'Outdoors']);
  });

  test('on change emits change-location', async () => {
    const [gymRadio] = wrapper.findAll('[role="radio"]');
    const expected = 'gym';

    await wrapper.setProps({ location: 'outdoors' });
    await gymRadio.trigger('click');

    const [result] = wrapper.emitted('change-location')[0];

    expect(result).toBe(expected);
  });

  test.each([
    ['true', 'gym'],
    ['false', 'outdoors'],
  ])('Gym is selected %s', async (expected, location) => {
    const [gymRadio] = wrapper.findAll('[role="radio"]');

    await wrapper.setProps({ location });

    const result = gymRadio.attributes('aria-checked');

    expect(result).toBe(expected);
  });
});
