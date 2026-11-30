import axios from 'axios';

export default {
  namespaced: true,
  state:
  {
    userInfo: globalThis.gon?.user ?? {},
    rootPath: globalThis.gon?.root ?? '/',
    token: '',
  },
  getters: {
    getUserInfo(state) {
      return state.userInfo;
    },
    getRootPath(state) {
      return state.rootPath;
    },
    getToken(state) {
      return state.token;
    },
    getHeadersJSON(state, getters) {
      return {
        'Content-Type': 'application/json',
        'X-CSRF-Token': getters.getToken,
        'Accept': 'application/json',
      };
    },
  },
  mutations: {
    SAVE_TOKEN(state, token) {
      state.token = token;
    },
  },
  actions: {
    saveToken({ commit }, token) {
      commit('SAVE_TOKEN', token);
    },
    isUserAdmin({ getters }) {
      return new Promise((resolve) => {
        axios({
          method: 'get',
          url: 'is_admin',
          baseURL: getters.getRootPath,
        })
            .then((response) => {
              const { data } = response;

              resolve(data);
            })
            .catch((error) => {
              console.log(error);
            });
      });
    },
  },
};
