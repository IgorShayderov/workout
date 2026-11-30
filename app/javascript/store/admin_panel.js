import axios from 'axios';

export default {
  namespaced: true,
  state: {
    exercises: [],
  },
  getters: {
    getExercises: (state) => {
      return state.exercises;
    },
    getExerciseById: (state) => {
      return (exerciseId) => state.exercises.find((exercise) => exercise.id === exerciseId);
    },
  },
  mutations: {
    DELETE_EXERCISE(state, id) {
      const indexOfExercise = state.exercises.findIndex((exercise) => exercise.id === id);

      if (indexOfExercise !== -1) {
        state.exercises.splice(indexOfExercise, 1);
      }
    },
    UPDATE_EXERCISE(state, { updatedExercise, id }) {
      const indexOfExercise = state.exercises.findIndex((exercise) => exercise.id === id);

      if (indexOfExercise !== -1) {
        state.exercises.splice(indexOfExercise, 1, updatedExercise);
      }
    },
    SAVE_EXERCISES(state, exercises) {
      state.exercises = [...state.exercises, ...exercises];
    },
  },
  actions: {
    createAndSaveExercise({ commit, rootGetters }, exerciseData) {
      return new Promise((resolve, reject) => {
        axios({
          method: 'post',
          url: '/exercises',
          baseURL: rootGetters['system/getRootPath'],
          data: exerciseData,
          headers: {
            'X-CSRF-Token': rootGetters['system/getToken'],
            'Accept': 'application/json',
          },
        })
            .then((response) => {
              const { data } = response;

              if (data.errors) {
                const { errors } = data;

                reject(errors);
              } else {
                resolve();
                commit('SAVE_EXERCISES', [data]);
              }
            })
            .catch((error) => {
              console.error(error);
            });
      });
    },
    processExerciseDeletion({ commit, rootGetters }, id) {
      axios({
        method: 'delete',
        url: `/exercises/${id}`,
        baseURL: rootGetters['system/getRootPath'],
        headers: rootGetters['system/getHeadersJSON'],
      })
          .then((response) => {
            const { data } = response;

            commit('DELETE_EXERCISE', data.id);
          })
          .catch((error) => {
            console.error(error);
          });
    },
    loadExercises({ commit, rootGetters }) {
      axios({
        method: 'get',
        url: '/exercises',
        baseURL: rootGetters['system/getRootPath'],
      })
          .then((response) => {
            const { data } = response;

            commit('SAVE_EXERCISES', data);
          })
          .catch((error) => {
            console.error(error);
          });
    },
    updateAndSaveExercise({ commit, rootGetters }, { exerciseParams, id }) {
      return new Promise((resolve, reject) => {
        axios({
          method: 'patch',
          url: `/exercises/${id}`,
          baseURL: rootGetters['system/getRootPath'],
          data: exerciseParams,
          headers: {
            'X-CSRF-Token': rootGetters['system/getToken'],
            'Accept': 'application/json',
          },
        })
            .then((response) => {
              const { data } = response;

              if (data.errors) {
                const { errors } = data;

                reject(errors);
              } else {
                resolve();
                // TODO скорее всего id лишний и уже содержится в data
                commit('UPDATE_EXERCISE', { updatedExercise: data, id });
              }
            })
            .catch((error) => {
              console.error(error);
            });
      });
    },
    processAttachedImageDeletion({ commit, rootGetters }, { exercise, attachmentId }) {
      return new Promise((resolve, reject) => {
        axios({
          method: 'delete',
          url: `/attachments/${attachmentId}`,
          baseURL: rootGetters['system/getRootPath'],
          headers: rootGetters['system/getHeadersJSON'],
        })
            .then((response) => {
              const { data } = response;

              if (data.errors) {
                const { errors } = data;

                reject(errors);
              } else {
                const exerciseWithoutAttachment = exercise;

                delete exerciseWithoutAttachment.image;

                commit('UPDATE_EXERCISE', { updatedExercise: exercise, id: exercise.id });
                resolve();
              }
            })
            .catch((error) => {
              console.error(error);
            });
      });
    },
  },
};
