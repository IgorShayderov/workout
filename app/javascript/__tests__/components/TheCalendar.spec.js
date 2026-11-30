import { flushPromises, mount } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import { createStore } from 'vuex';
import TheCalendar from '@js/components/TheCalendar.vue';

test('calendar links use the month each date belongs to', async () => {
  const days = [
    ...[29, 30, 31].map((day) => ({ day_of_month_num: day, is_current_month: false })),
    ...Array.from({ length: 31 }, (_, index) => ({
      day_of_month_num: index + 1,
      is_current_month: true,
      is_current_day: index === 0,
    })),
    { day_of_month_num: 1, is_current_month: false },
  ];
  const store = createStore({
    modules: {
      trainingPrograms: {
        namespaced: true,
        actions: {
          loadCalendarData: async () => ({ caption: 'January 2026', days, weeks_count: 5 }),
        },
      },
    },
  });
  const page = { template: '<div />' };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: page },
      { path: '/:year/:month/:day', name: 'calendarDay', component: page },
    ],
  });
  await router.push('/');

  const wrapper = mount(TheCalendar, { global: { plugins: [router, store] } });
  await flushPromises();
  await wrapper.setData({ date: new Date(2026, 0, 1) });

  expect(wrapper.get('.calendar__day_past[data-count="29"]').attributes('href')).toBe('/2025/12/29');
  expect(wrapper.get('[aria-current="date"]').attributes('href')).toBe('/2026/1/1');
  expect(wrapper.get('.calendar__day_past[data-count="1"]').attributes('href')).toBe('/2026/2/1');
});
