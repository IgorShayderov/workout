import { flushPromises, mount } from '@vue/test-utils';
import AdminPanel from '@js/components/AdminPanel.vue';
import { createStore } from 'vuex';

const $router = {
  push: vi.fn(),
};
const showFlashMessage = vi.fn();
const globalOptions = {
  mocks: {
    $router,
  },
  stubs: {
    'router-view': true,
  },
  provide: { showFlashMessage },
};
const modules = {
  system: {
    namespaced: true,
  },
};
const actions = {
  'system/isUserAdmin': vi.fn(),
};
const getters = {
  'system/getUserInfo': vi.fn(),
};
const storeOptions = {
  modules,
  actions,
  getters,
};

describe('AdminPanel component', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('if user is not admin', () => {
    let wrapper;

    beforeEach(() => {
      actions['system/isUserAdmin'].mockReturnValue(Promise.resolve());

      const store = createStore(storeOptions);

      wrapper = mount(AdminPanel, { global: { ...globalOptions, plugins: [store] } });

      const next = vi.fn((callback) => callback(wrapper.vm));

      AdminPanel.beforeRouteEnter.call(wrapper.vm, undefined, undefined, next);
    });

    test('navigates to root', async () => {
      const expected = { name: 'root' };

      await flushPromises();

      const result = $router.push;

      expect(result).toHaveBeenCalledWith(expected);
    });

    test('emits flash message', async () => {
      const expected = 'You must be admin to be able to use admin panel';

      await flushPromises();

      expect(showFlashMessage).toHaveBeenCalledWith(expected);
    });
  });

  describe('user is admin', () => {
    test('doesn\'t navigate to root', async () => {
      actions['system/isUserAdmin'].mockReturnValue(Promise.resolve(true));

      const store = createStore(storeOptions);
      const wrapper = mount(AdminPanel, { global: { ...globalOptions, plugins: [store] } });
      const next = vi.fn((callback) => callback(wrapper.vm));

      AdminPanel.beforeRouteEnter.call(wrapper.vm, undefined, undefined, next);

      await flushPromises();

      const result = $router.push;

      expect(result).not.toHaveBeenCalled();
    });
  });
});
