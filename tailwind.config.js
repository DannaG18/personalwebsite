/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Azul tinta: textos y superficies oscuras
        ink: {
          50: '#EEF1FA',
          100: '#D9DFF2',
          200: '#AEB9DE',
          300: '#7F8EC2',
          400: '#5566A3',
          500: '#374784',
          600: '#243268',
          700: '#18244F',
          800: '#111B40',
          900: '#0B1433',
          950: '#060C22',
        },
        // Azul cobalto: color de marca y acciones
        cobalt: {
          50: '#EEF3FF',
          100: '#DCE5FF',
          200: '#B9CBFF',
          300: '#8FAAFF',
          400: '#5F80FF',
          500: '#3A5BFF',
          600: '#1F43F0',
          700: '#1733C4',
          800: '#162C99',
          900: '#172A78',
        },
        // Fondos claros
        paper: '#F7F8FC',
        mist: '#E9EEFA',
        // Acento cálido, solo en detalles
        marigold: {
          300: '#FFDB7A',
          400: '#FFC83D',
          500: '#F5B014',
        },
        // Se conserva por compatibilidad
        navy: {
          700: '#243268',
          800: '#111B40',
          900: '#0B1433',
          950: '#060C22',
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      letterSpacing: {
        display: '-0.035em',
      },
      zIndex: {
        60: '60',
      },
    },
  },
  plugins: [],
};
