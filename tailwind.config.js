/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDF9F1',
          100: '#F6EDE0',
          200: '#EFE1CC',
          300: '#E3CFAF',
        },
        coffee: {
          400: '#8A6A55',
          500: '#6B4A38',
          600: '#583A2C',
          700: '#4A2E22',
          800: '#3A2318',
          900: '#2A1810',
        },
        terracotta: {
          300: '#D89A78',
          400: '#C4673F',
          500: '#B05530',
          600: '#96482A',
        },
        sage: {
          300: '#AABB9C',
          400: '#8A9A7B',
          500: '#748567',
          600: '#5F6E54',
        },
        glow: '#F5C97B',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
};
