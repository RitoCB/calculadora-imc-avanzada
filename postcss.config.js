// postcss.config.js
module.exports = {
  plugins: {
    'tailwindcss/nesting': {}, // Este plugin es importante para @apply y otras directivas
    tailwindcss: {},
    autoprefixer: {},
  },
};
