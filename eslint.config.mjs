import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    ignores: ['node_modules', 'skills'],
  },
  {
    files: ['**/*.js'],
    rules: {
      semi: ['error', 'always'],
      quotes: ['error', 'single'],
    },
  },
];
