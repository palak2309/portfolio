/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          cream: '#FFF9FC',
          blush: '#F8C8DC',
          rose: '#EFA3C8',
          lavender: '#DCD0FF',
          purple: '#B9A0E8',
          peach: '#FFD6C2',
          blue: '#C9E4F5',
        },
        ink: {
          950: '#171324',
          900: '#211B33',
          800: '#352D4D',
          700: '#4F4668',
          600: '#6C6285',
          500: '#8A80A3',
        },
        brand: {
          pink: '#D14B8F',
          pinkDeep: '#B33575',
          rose: '#EFA3C8',
          blush: '#F8C8DC',
          lavender: '#DCD0FF',
          purple: '#8A67D2',
          softPurple: '#B9A0E8',
          peach: '#FFD6C2',
          peachDeep: '#C96A42',
          blue: '#4A89B8',
          pastelBlue: '#C9E4F5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-pink': '0 10px 30px -6px rgba(239, 163, 200, 0.55), 0 4px 12px -4px rgba(209, 75, 143, 0.25)',
        'glow-lavender': '0 10px 30px -6px rgba(185, 160, 232, 0.45)',
        'glow-combo': '0 16px 40px -10px rgba(239, 163, 200, 0.45), 0 8px 24px -8px rgba(185, 160, 232, 0.35)',
        'card-soft': '0 6px 24px -8px rgba(33, 27, 51, 0.08), 0 2px 6px -2px rgba(239, 163, 200, 0.18)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 25%, rgba(248, 200, 220, 0.45), rgba(220, 208, 255, 0.32) 45%, rgba(255, 214, 194, 0.2) 70%, transparent 85%)',
      }
    },
  },
  plugins: [],
}
