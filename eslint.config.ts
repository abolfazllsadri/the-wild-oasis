import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  { ignores: ['dist', 'node_modules', 'supabase'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    // "recommended" also runs the React Compiler checks, so code the
    // compiler would skip (and why) shows up as a lint message
    extends: [reactHooks.configs.flat.recommended],
  },
]);
