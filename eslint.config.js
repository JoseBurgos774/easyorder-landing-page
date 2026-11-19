import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  {
    // En flat config los directorios con punto NO se ignoran solos: sin esta lista,
    // `eslint .` revisaba el build de Next (`/ .next`) y reportaba miles de errores
    // del bundle generado.
    ignores: ['dist', '.next', 'out', 'coverage', 'node_modules', 'public', '.next/**'],
  },
  {
    // Los scripts de verificación son de Node, no del navegador: sin esto, `process`,
    // `require` y `__dirname` aparecen como no definidos.
    files: ['scripts/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      // Conviven ESM y CJS entre los scripts: `module` acepta ambos y `globals.node`
      // aporta require/process/__dirname.
      sourceType: 'module',
      globals: globals.node,
    },
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
]
