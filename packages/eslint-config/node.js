import globals from 'globals';
import { defineConfig } from 'eslint/config';
import baseConfig from './base.js';

export default defineConfig([
    ...baseConfig,
    {
        files: ['**/*.ts'],
        languageOptions: {
            ecmaVersion: 2022,
            globals: globals.node
        },
        rules: {
            '@typescript-eslint/no-explicit-any': 'warn',
        },
    }
])