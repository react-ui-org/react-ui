import { configs } from '@react-ui-org/eslint-config';
import {
  defineConfig,
  globalIgnores,
} from 'eslint/config';

export default defineConfig([
  // Only these paths are linted, so `eslint` can be run without a path
  globalIgnores(
    ['*', '!src/', '!tests/', '!scripts/', '!webpack/', '!*.config.{js,mjs,ts}'],
    'app/lint-scope',
  ),
  // Git ignores these files: build output, caches and local files
  globalIgnores([
    'src/docs/_assets/generated/',
    'tests/playwright/.temp/',
  ], 'app/git-ignored'),
  ...configs.base.recommended,
  ...configs.react.recommended,
  ...configs.base.typescript,
  ...configs.react.typescript,
  {
    name: 'app/jsx',
    rules: {
      // JSX is written only in `.tsx` files
      'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
    },
  },
  {
    files: [
      '**/*.config.{js,mjs,ts}',
      'scripts/**/*',
      'webpack/**/*',
    ],
    name: 'app/tooling',
    rules: {
      // Node ESM requires explicit file extensions
      'import-x/extensions': 'off',
      // Tooling runs only during development and build, so it imports development dependencies
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }],
      // Command line tools report to the terminal
      'no-console': 'off',
    },
  },
]);
