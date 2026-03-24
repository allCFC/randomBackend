// eslint.config.mjs
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
  // Osnovna ESLint priporočila (za JS)
  eslint.configs.recommended,

  // TypeScript recommended (najbolj pogosto uporabljeno)
  ...tseslint.configs.recommended,

  // Strožja varianta (type-aware rules) – zelo priporočljivo za TS
  // ...tseslint.configs.recommendedTypeChecked,   // ← odkomentiraj če hočeš

  // Stylistic rules (čistost kode, brez vpliva na logiko)
  ...tseslint.configs.stylistic,

  // Nastavitve za parser in okolje
  {
    languageOptions: {
      globals: {
        ...globals.node,          // process, __dirname, itd.
        ...globals.es2021,
      },
      parserOptions: {
        project: true,            // omogoči type-aware linting (potrebuje tsconfig.json)
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // Custom / prepisana pravila (primeri)
  {
    rules: {
      // Pogosto popravljena / omiljena pravila
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'off',     // pogosto preveč strogo
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',

      // Koristna dodatna pravila
      'no-console': 'warn',                                 // console.log samo warn
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'prefer-const': 'error',

      // Če uporabljaš ESM (package.json: "type": "module")
      'import/no-unresolved': 'off',                        // če imaš težave z resolverjem
    },
  },

  // Ignoriraj mape/datoteke
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '.git/**',
      'coverage/**',
      '**/*.js',          // če lintamo samo .ts
    ],
  }
);