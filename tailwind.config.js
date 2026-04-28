/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        latte: '#f5ede3',
        'latte-dark': '#e8d9c6',
        'latte-mid': '#d4b896',
        gold: '#c9a96e',
        'gold-light': '#e8c98a',
        'gold-deep': '#a07840',
        espresso: '#2c1a0e',
        'espresso-mid': '#4a2e1a',
        cream: '#fdf8f2',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        script: ['Great Vibes', 'cursive'],
        sans: ['Jost', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #a07840, #c9a96e, #e8c98a, #c9a96e)',
        'espresso-gradient': 'linear-gradient(160deg, #2c1a0e, #4a2e1a)',
        'latte-gradient': 'linear-gradient(160deg, #fdf8f2, #f5ede3, #e8d9c6)',
      },
    },
  },
  plugins: [],
}
