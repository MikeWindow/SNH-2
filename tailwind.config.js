/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f7f2',
          100: '#e0ebe0',
          200: '#c2d7c4',
          300: '#98bb9c',
          400: '#6b9a71',
          500: '#4a7d51',
          600: '#37643e',
          700: '#2c4f33',
          800: '#24402b',
          900: '#1c3323',
          950: '#0f1f14',
        },
        sage: {
          50: '#f5f7f3',
          100: '#e8ece4',
          200: '#d2dacb',
          300: '#b3bfa9',
          400: '#93a287',
          500: '#79886e',
          600: '#5f6d57',
          700: '#4d5946',
          800: '#3f4739',
          900: '#353c31',
        },
        gold: {
          50: '#fbf9f4',
          100: '#f6f0e3',
          200: '#ecdfc4',
          300: '#dfc79a',
          400: '#d1ad6e',
          500: '#c69650',
          600: '#b47c3e',
          700: '#955f34',
          800: '#7a4d31',
          900: '#65402b',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
