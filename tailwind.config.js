/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0095D9',
          600: '#0277B5',
          700: '#035E91',
          800: '#07476E',
          900: '#0A324D',
          950: '#051C2C',
        },
        accent: {
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15',
          500: '#F5C400',
          600: '#CA9A00',
          700: '#A16207',
        },
        navy: {
          800: '#0F2744',
          850: '#0B1F38',
          900: '#071629',
          950: '#040E1C',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(7, 22, 41, 0.07), 0 2px 6px -1px rgba(7, 22, 41, 0.04)',
        'premium': '0 20px 40px -15px rgba(0, 149, 217, 0.16), 0 0 1px 1px rgba(7, 22, 41, 0.05)',
        'card-hover': '0 20px 35px -10px rgba(2, 119, 181, 0.18)',
      }
    },
  },
  plugins: [],
}
