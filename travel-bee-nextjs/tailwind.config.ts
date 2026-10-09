import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5b8e2d',
          hover: '#2c691d'
        },
        secondary: '#dafb90',
        accent: {
          DEFAULT: '#282828',
          hover: '#444444'
        },
        background: '#9f9989',
        text: {
          DEFAULT: '#1b1c20',
          hover: '#000000'
        },
        border: '#103616'
      },
    },
  },
  plugins: [],
};

export default config;