/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0F766E', dark: '#115E59' },
        mint: '#D1FAE5',
        accent: '#14B8A6',
        surface: '#F8FAFC',
        ink: '#0F172A',
      },
      boxShadow: { soft: '0 10px 30px -12px rgba(15,118,110,0.25)' },
    },
  },
  plugins: [],
};
