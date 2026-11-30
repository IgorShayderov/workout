import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import RubyPlugin from 'vite-plugin-ruby';

export default defineConfig({
  plugins: [
    vue({ template: { transformAssetUrls } }),
    quasar(),
    !process.env.VITEST && RubyPlugin(),
  ],
  resolve: {
    alias: { '@js': fileURLToPath(new URL('./app/javascript', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['app/javascript/__tests__/**/*.spec.js'],
    setupFiles: ['app/javascript/__tests__/setup.js'],
  },
});
