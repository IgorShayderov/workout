import js from '@eslint/js';
import vue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  { ignores: ['public/assets/**', 'public/vite*/**'] },
  js.configs.recommended,
  ...vue.configs['flat/recommended'],
  {
    files: ['*.config.mjs'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['app/javascript/**/*.{js,vue}'],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'object-curly-spacing': ['error', 'always'],
      'max-len': ['error', {
        code: 120,
        ignoreUrls: true,
        ignoreRegExpLiterals: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
      }],
      'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
      'key-spacing': ['warn', { align: { on: 'value' }, multiLine: { mode: 'minimum' } }],
    },
  },
  {
    files: ['app/javascript/__tests__/**/*.js'],
    languageOptions: { globals: globals.vitest },
  },
];
