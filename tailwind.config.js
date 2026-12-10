/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vlab: {
          teal: '#2a7f9d',
          blue: '#1e6b8c',
          orange: '#f26522',
          navy: '#0a111f',
        },
      },
    },
  },
  plugins: [],
};
