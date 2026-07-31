/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#08213f',
          blue: '#0b4aa2',
          green: '#17a34a',
          mint: '#d9f7e5',
          sky: '#eaf2ff',
          slate: '#eef3f7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(8, 33, 63, 0.12)',
        premium: '0 18px 40px rgba(8, 33, 63, 0.18)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top left, rgba(23, 163, 74, 0.18), transparent 36%), radial-gradient(circle at 80% 20%, rgba(11, 74, 162, 0.18), transparent 32%), linear-gradient(135deg, rgba(8, 33, 63, 0.95), rgba(6, 18, 40, 0.97))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};