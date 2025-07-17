// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // Asegúrate de que esto apunta a tu archivo HTML principal
    "./src/**/*.{js,ts,jsx,tsx}", // Esto es importante para los archivos de React
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}