/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        // Escritorio: 'Lo que hacemos' se fija y avanza en horizontal
        pin: { raw: '(min-width: 1024px)' },
        // Escritorio de poca altura: misma animación, contenido más compacto
        short: { raw: '(min-width: 1024px) and (max-height: 719.98px)' },
        // Celular y tablet vertical: misma animación de 'Lo que hacemos', más compacta
        mpin: { raw: '(max-width: 1023.98px) and (min-height: 560px)' },
        // Celulares muy bajos (p. ej. iPhone SE): aún más compacto
        mtiny: { raw: '(max-width: 1023.98px) and (min-height: 560px) and (max-height: 640px)' },
      },
      colors: {
        // Azul noche: fondos y superficies
        night: {
          950: '#03060F',
          900: '#050A1C',
          850: '#081029',
          800: '#0B1636',
          700: '#122152',
          600: '#1B2E6B',
        },
        // Azul eléctrico: marca y acciones
        electric: {
          300: '#9DB6FF',
          400: '#7095FF',
          500: '#4A74FF',
          600: '#2F57F5',
          700: '#2142CC',
        },
        ice: '#DCE6FF',
        mute: '#8D9AC4',
        line: 'rgba(170, 190, 255, 0.12)',
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      letterSpacing: {
        tightest: '-0.055em',
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
        90: '90',
      },
    },
  },
  plugins: [],
};
