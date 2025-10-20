import twoDigits from '@2digits/eslint-config';

/** @type {import('eslint').Linter.FlatConfig[]} */
const _base = /** @type {any} */ (await twoDigits());

/**
 * I have declared custom constant colors in the tailwind.config.ts file, so I need to point
 * ESLint's TailwindCSS plugin to that file. Otherwise, the linter will throw errors for using
 * unknown classes. Hope that's okay!
 */
export default [
  ..._base,
  {
    settings: {
      tailwindcss: {
        config: './tailwind.config.ts',
      },
    },
  },
];
