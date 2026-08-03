/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        ameda: ['ameda','sans-serif'],
        montserrat: ['montserrat', 'sans-serif'],
      },
      fontSize: {
        nav: '16px',
      },
      colors: {
        brand: {
          navy: '#0A192F',
          purple: '#6E49D9',
          paper: '#FDFBFB',
        },
      }
    },
  },
  plugins: [],
}
