// postcss.config.js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}, // Este plugin es importante para @apply y otras directivas
    tailwindcss: {},
    autoprefixer: {},
  },
};
