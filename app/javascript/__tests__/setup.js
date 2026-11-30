import { config, enableAutoUnmount } from '@vue/test-utils';
import { Quasar } from 'quasar';

vi.stubGlobal('gon', {});
config.global.plugins.push(Quasar);
enableAutoUnmount(afterEach);
