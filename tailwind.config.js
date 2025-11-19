/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.jsx"],
  theme: {
    extend: {
      colors:{
        moradoOscuro: '#312C51',
        moradoClaro: '#48426D',
        oro: '#F0C38E',
        oroOscuro: '#D4A373',
        pastel: '#F1AA9B'
      }
    },
  },
  plugins: [],
}

