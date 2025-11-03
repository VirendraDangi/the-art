/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        lato: ['Lato', 'sans-serif'], // define font-lato
      },
      colors: {
        primary: '#111826',
        secondary: '#1f2a38',
      }
    },
  },
  plugins: [],
}
