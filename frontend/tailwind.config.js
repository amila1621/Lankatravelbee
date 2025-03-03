/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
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