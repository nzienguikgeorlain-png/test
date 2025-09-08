/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}, // ✅ nouveau plugin Tailwind v4
    autoprefixer: {},
  },
};
