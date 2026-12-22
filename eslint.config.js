import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';

const throughThePort =
  'The library is reached only through the calculator port (CLAUDE.md, Ground rules): import its types here, ' +
  'take a CalculatorPort; only app/src/calculator/library.ts imports its functions.';

export default defineConfig(
  globalIgnores(['**/dist/', '**/coverage/', '**/test-results/', '**/playwright-report/']),
  js.configs.recommended,
  tseslint.configs.strict,
  svelte.configs.recommended,
  {
    files: ['**/*.svelte'],
    languageOptions: {
      parserOptions: { parser: tseslint.parser, extraFileExtensions: ['.svelte'] },
    },
  },
  {
    files: ['app/src/**'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['app/**/*.{ts,svelte}'],
    ignores: ['app/src/calculator/library.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [{ name: '@nikolaygekht/ballistic-calculator', message: throughThePort, allowTypeImports: true }],
          patterns: [
            { group: ['@nikolaygekht/ballistic-calculator/*'], message: throughThePort, allowTypeImports: true },
          ],
        },
      ],
    },
  },
);
