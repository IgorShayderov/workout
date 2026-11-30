import { flushPromises, mount } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import { createStore } from 'vuex';
import TheNavigation from '@js/components/TheNavigation.vue';

const views = [
  ['/', 'root'],
  ['/calendar', 'calendar'],
  ['/profile', 'profile'],
  ['/admin', 'adminPanelExercises'],
];

async function mountNavigation(admin = true) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: views.map(([path, name]) => ({ path, name, component: { render: () => null } })),
  });
  await router.push('/');

  const store = createStore({
    modules: {
      system: {
        namespaced: true,
        getters: {
          getRootPath: () => '/',
          getToken: () => 'csrf-token',
          getUserInfo: () => ({ admin }),
        },
      },
    },
  });

  const wrapper = mount(TheNavigation, { global: { plugins: [router, store] } });
  return { router, wrapper };
}

describe('TheNavigation', () => {
  test.each([true, false])('shows the admin link when admin is %s', async (admin) => {
    const { wrapper } = await mountNavigation(admin);

    expect(wrapper.find('a[href="/admin"]').exists()).toBe(admin);
  });

  test.each(views)('navigates to %s', async (path, routeName) => {
    const { router, wrapper } = await mountNavigation();

    await router.push(path === '/' ? '/profile' : '/');
    await flushPromises();
    await wrapper.get(`a[href="${path}"]`).trigger('click');
    await flushPromises();

    expect(router.currentRoute.value.name).toBe(routeName);
    expect(wrapper.get(`a[href="${path}"]`).attributes('aria-current')).toBe('page');
  });

  test('signs out through the Rails session route', async () => {
    const { wrapper } = await mountNavigation();

    const form = wrapper.get('form[action="/users/sign_out"]');
    expect(form.attributes('method')).toBe('post');
    expect(form.get('input[name="_method"]').element.value).toBe('delete');
    expect(form.get('input[name="authenticity_token"]').element.value).toBe('csrf-token');
  });
});
