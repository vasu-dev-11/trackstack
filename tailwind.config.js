/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          100: '#edf2f7',
          200: '#d6dee8',
          700: '#365068',
          800: '#243446',
          900: '#16202c',
          950: '#0f1720',
        },
        sand: {
          50: '#f7f4ef',
          100: '#efe8dd',
        },
        coral: {
          200: '#fbc1b8',
          400: '#fb8b7c',
          500: '#f97360',
          600: '#ea5b44',
        },
        emerald: {
          500: '#0f9f75',
        },
        amber: {
          100: '#fef3c7',
          300: '#fcd34d',
          400: '#f5b742',
          500: '#f59e0b',
          950: '#78350f',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 32, 0.12)',
      },
    },
  },
  plugins: [],
}
