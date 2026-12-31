/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0c0e11',
          900: '#121519',
          850: '#181b20',
          800: '#20242a',
          700: '#2d333c',
          600: '#414854',
          500: '#5c6473',
          400: '#7e8797',
        },
        ivory: {
          50: '#fdfcfb',
          100: '#faf7f2',
          200: '#f2ece2',
          300: '#e5dcce',
          400: '#d1c4b2',
        },
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d1d9',
          300: '#f3abb9',
          400: '#e7778f',
          500: '#cf385b',
          600: '#b02345',
          700: '#8f1936',
          800: '#76162d',
          900: '#611627',
          950: '#390813',
        },
        gold: {
          50: '#fcfaf2',
          100: '#f8f3df',
          200: '#efe4ba',
          300: '#e3cf8d',
          400: '#d4b45b',
          500: '#be9836',
          600: '#9e7825',
          700: '#7c5a1f',
          800: '#66491e',
          900: '#553c1d',
        },
        forest: {
          50: '#f1f8f3',
          100: '#ddefdf',
          200: '#bfdec3',
          600: '#1f854a',
          700: '#186d3b',
          800: '#14552f',
          900: '#104627',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
