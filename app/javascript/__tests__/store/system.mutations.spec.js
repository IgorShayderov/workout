/* eslint-disable new-cap */
import system from '@js/store/system';

const { mutations } = system;

describe('vuex system module mutations', () => {
  describe('SAVE_TOKEN', () => {
    test('saves token', () => {
      const expected = 'token';
      const state = {
        token: '_',
      };

      mutations.SAVE_TOKEN(state, expected);

      expect(state.token).toBe(expected);
    });
  });
});
