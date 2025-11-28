/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#ff4d00',
        secondary: '#ff0000',
        gold: '#ffd700',
        'green-guarantee': '#00e676',
        dark: '#000000',
        'dark-section': '#101010',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        'background-pan': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 25px #ff4d00, 0 0 10px #ff0000' },
          '50%': { boxShadow: '0 0 40px #ff4d00, 0 0 20px #ff0000' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-3px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(3px)' },
        },
      },
      animation: {
        'background-pan': 'background-pan 15s linear infinite',
        'pulse-glow': 'pulse-glow 2s infinite ease-in-out',
        shake: 'shake 15s infinite',
      },
    },
  },
  plugins: [],
};