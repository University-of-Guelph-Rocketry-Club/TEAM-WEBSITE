/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f3e9',
          100: '#ece5d6',
          200: '#cdc8bc',
          500: '#da342b',
          600: '#ac231f',
          700: '#141411',
          800: '#141411',
          900: '#141411'
        },
        rocket: {
          red: '#da342b',
          oxblood: '#ac231f',
          gold: '#ffc735',
          ink: '#141411',
          paper: '#f7f3e9',
          cream: '#fffcf4'
        }
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        hand: ['Caveat', 'cursive']
      }
    }
  },
  plugins: []
}
