import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // --- ¡Añade esta línea para GitHub Pages! ---
  base: '/calculadora-imc-avanzada/', // ¡IMPORTANTE! Reemplaza con el nombre exacto de tu repositorio
  // ------------------------------------------
});