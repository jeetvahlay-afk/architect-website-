import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist', 'node_modules'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: { react: { version: '18.3' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      'react/no-unknown-property': [
        'error',
        {
          ignore: [
            'args',
            'attach',
            'ior',
            'map',
            'material',
            'castShadow',
            'receiveShadow',
            'position',
            'rotation',
            'scale',
            'intensity',
            'angle',
            'penumbra',
            'decay',
            'distance',
            'shadow-mapSize',
            'shadow-camera-near',
            'shadow-camera-far',
            'shadow-camera-left',
            'shadow-camera-right',
            'shadow-camera-top',
            'shadow-camera-bottom',
            'shadow-bias',
            'roughness',
            'metalness',
            'transmission',
            'transparent',
            'opacity',
            'color',
            'emissive',
            'emissiveIntensity',
            'wireframe',
            'side',
            'groundColor',
            'fog',
            'near',
            'far',
          ],
        },
      ],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
];
