import system from '@js/store/system';

const { actions } = system;

describe('vuex system module actions', () => {
  afterEach(() => {
    commit.mockClear();
  });

  const commit = vi.fn();

  describe('saveToken', () => {
    test('calls SAVE_TOKEN mutation', () => {
      const token = '_';

      actions.saveToken({ commit }, token);

      expect(commit).toBeCalledWith('SAVE_TOKEN', token);
    });
  });
});
