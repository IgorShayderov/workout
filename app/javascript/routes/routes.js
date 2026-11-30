import TrainingProgramsBoard from '@js/components/TrainingProgramsBoard.vue';
import TrainingProgramExercises from '@js/components/TrainingProgramExercises.vue';
import UserProfile from '@js/components/UserProfile.vue';
import TheCalendar from '@js/components/TheCalendar.vue';
import CalendarDay from '@js/components/CalendarDay.vue';
import AdminPanel from '@js/components/AdminPanel.vue';
import AdminPanelExercises from '@js/components/AdminPanelExercises.vue';
import E404 from '@js/components/E404.vue';

export default [
  {
    path: '/',
    component: TrainingProgramsBoard,
    name: 'root',
  },
  {
    path: '/training_programs/:trainingProgramId',
    component: TrainingProgramExercises,
    name: 'trainingProgramExercises',
    props: true,
  },
  {
    path: '/profile',
    component: UserProfile,
    name: 'profile',
  },
  {
    path: '/calendar',
    component: TheCalendar,
    name: 'calendar',
  },
  // TODO move this path to calendar's children
  {
    path: '/:year/:month/:day',
    component: CalendarDay,
    name: 'calendarDay',
    props: true,
  },
  {
    path: '/admin',
    component: AdminPanel,
    children: [
      {
        path: '',
        component: AdminPanelExercises,
        name: 'adminPanelExercises',
      },
    ],
  },
  {
    path: '/:pathMatch(.*)',
    component: E404,
  },
];
