import typography from '@tailwindcss/typography';
import { withTV } from 'tailwind-variants/transformer';
import type { Config } from 'tailwindcss';

const config: Config = withTV({
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        primary: {
          DEFAULT: '#ffffff',
          foreground: '#141414',
        },
        secondary: {
          DEFAULT: '#762bff',
          foreground: '#ffffff',
        },
        tertiary: {
          DEFAULT: '#2b1e57',
          foreground: '#ffffff',
        },
        background: {
          DEFAULT: '#ffffff',
          muted: '#e9ebf4',
          dull: '#c7c7c7',
          dark: '#141414',
        },
      },
      typography: (theme: (path: string) => string) => ({
        DEFAULT: {
          css: {
            color: theme('colors.primary.foreground'),
            maxWidth: '65ch',
            h2: {
              fontSize: '1.5rem',
              fontWeight: '600',
              marginTop: '2rem',
              marginBottom: '1rem',
            },
            p: {
              marginBottom: '1.25rem',
              lineHeight: '1.7',
            },
            a: {
              color: theme('colors.secondary.DEFAULT'),
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
          },
        },
        invert: {
          css: {
            color: theme('colors.primary.DEFAULT'),
            a: { color: theme('colors.secondary.DEFAULT') },
          },
        },
      }),
    },
  },
  plugins: [typography],
});

export default config;
