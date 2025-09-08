/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media', // auto : suit le thème système
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { accent: '#0e7c86' },
      borderRadius: { xl: '14px' },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.06), 0 2px 6px rgba(0,0,0,.04)',
        softDark: '0 10px 30px rgba(0,0,0,.35), 0 2px 6px rgba(0,0,0,.25)',
      },
      maxWidth: { container: '1248px' },
      transitionTimingFunction: { smooth: 'cubic-bezier(.2,.8,.2,1)' },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
