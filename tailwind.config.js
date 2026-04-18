/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        eco: {
          50: '#ecfdf3',
          100: '#d1fae4',
          200: '#a7f3cc',
          300: '#6ee7ae',
          400: '#34d68b',
          500: '#16b46a',
          600: '#0b9053',
          700: '#0b7143',
          800: '#0c5938',
          900: '#0b482f'
        },
        earth: {
          100: '#f4efe8',
          200: '#dfd0bd',
          300: '#bea586',
          400: '#957351'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(14, 76, 48, 0.15)',
        glass: '0 8px 32px rgba(20, 36, 30, 0.2)'
      },
      backgroundImage: {
        'eco-radial': 'radial-gradient(circle at 20% 20%, rgba(52, 214, 139, 0.35), transparent 40%), radial-gradient(circle at 80% 30%, rgba(190, 165, 134, 0.3), transparent 45%), radial-gradient(circle at 50% 80%, rgba(167, 243, 204, 0.25), transparent 45%)'
      }
    }
  },
  plugins: []
};
