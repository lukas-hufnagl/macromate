/** @type {import('tailwindcss').Config} */

// „Kräutergarten“ – MacroMate Designsystem
// Ein Grün (Basilikum) trägt die App, Tomate markiert nur, was gerade dran ist.
const basil = {
  50: '#EEF4F0',
  100: '#E1ECE4',
  200: '#C9DCCF',
  300: '#9FC0AB',
  400: '#5E8C70',
  500: '#2E6A4F',
  600: '#1F4D3A',
  700: '#183D2E',
  800: '#122F23',
  900: '#0C2018',
  950: '#07140F',
};

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Aktuell nur helles Design. Alte dark:-Klassen bleiben wirkungslos,
  // weil die Klasse "dark" nie gesetzt wird.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        basil,
        accent: basil, // alte Komponenten nutzen accent-* → automatisch Basilikum
        tomato: {
          50: '#FDF1EC',
          100: '#FBE1D6',
          400: '#EE7F5D',
          500: '#E8613C',
          600: '#C94F2B',
          700: '#B4461F',
        },
        // Neutrale Töne mit leichtem Salbei-Stich (ersetzt Tailwind-Grau)
        gray: {
          50: '#F7F8F5',
          100: '#F3F4F0',
          200: '#E3E6DF',
          300: '#CDD3CB',
          400: '#6B766F',
          500: '#5B665F',
          600: '#4A544E',
          700: '#353E39',
          800: '#232B26',
          900: '#16201B',
          950: '#0D130F',
        },
        ink: '#16201B',
        sage: '#F3F4F0',
        line: '#DDE1DA',
        tile: {
          sage: '#C9DCCF',
          clay: '#F6D9CC',
          butter: '#F3E3B5',
          sky: '#D6E3EE',
        },
        'tile-ink': {
          sage: '#1F4D3A',
          clay: '#8A3A1D',
          butter: '#6B5310',
          sky: '#24496B',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'sheet-up': 'sheetUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sheetUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
