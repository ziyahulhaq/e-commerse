/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbf9',
          100: '#d3f4ec',
          200: '#a6e8da',
          300: '#74d5c3',
          400: '#43bcaa',
          500: '#259f90',
          600: '#1a8177',
          700: '#176864',
          800: '#165453',
          900: '#154646'
        }
      }
    }
  },
  plugins: []
};
