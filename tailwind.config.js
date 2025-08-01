/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html", // Escanea todos los archivos HTML en la raíz del proyecto
    "./src/**/*.{js,ts,jsx,tsx}", // Escanea archivos JS/TS en la carpeta src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}