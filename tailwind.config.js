/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#eaf0ff',
          200: '#d6e1ff',
          300: '#afc4ff',
          400: '#7da0ff',
          500: '#5678f6',
          600: '#435edf',
          700: '#374cc4',
          800: '#31429d',
          900: '#2f3c7a',
        },
        lavender: {
          50: '#faf7ff',
          100: '#f2eeff',
          200: '#e8deff',
          300: '#d7c3ff',
          400: '#be9bff',
          500: '#a273ff',
        },
      },
      boxShadow: {
        soft: '0 16px 45px rgba(84, 107, 176, 0.12)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at top left, rgba(125, 160, 255, 0.25), transparent 28%), radial-gradient(circle at top right, rgba(190, 155, 255, 0.22), transparent 30%), linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(244,247,255,1) 100%)',
      },
    },
  },
  plugins: [],
};
