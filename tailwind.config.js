/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#627D98',
          500: '#334E68',
          600: '#1E3A8A',
          700: '#172E6B',
          800: '#0F204B',
          900: '#0A1533',
          950: '#050B1A',
        },
        accent: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#D97706',
          600: '#B45309',
          700: '#92400E',
        },
        navy: {
          800: '#1E293B',
          850: '#111C2E',
          900: '#0B1320',
          950: '#060B12',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.05)',
        'premium': '0 20px 40px -15px rgba(30, 58, 138, 0.15), 0 0 1px 1px rgba(15, 23, 42, 0.06)',
        'card-hover': '0 20px 35px -10px rgba(15, 32, 75, 0.20)',
      }
    },
  },
  plugins: [],
}
