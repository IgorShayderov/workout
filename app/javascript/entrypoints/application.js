import Rails from '@rails/ujs';
import { start as startActiveStorage } from '@rails/activestorage';
import { Notify, Quasar } from 'quasar';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { createStore } from 'vuex';
import '@quasar/extras/material-icons/material-icons.css';
import 'quasar/dist/quasar.css';
import '../styles/application.css';
import '../channels';
import App from '../app.vue';
import routes from '../routes/routes';
import adminPanel from '../store/admin_panel';
import system from '../store/system';
import trainingPrograms from '../store/training_programs';

Rails.start();
startActiveStorage();

const mountPoint = document.querySelector('#hello');

if (mountPoint) {
  const store = createStore({
    modules: { trainingPrograms, system, adminPanel },
  });
  const router = createRouter({
    history: createWebHistory(),
    routes,
  });

  createApp(App)
    .use(store)
    .use(router)
    .use(Quasar, { plugins: { Notify } })
    .mount(mountPoint);
}
