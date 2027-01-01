/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#E6EAE7',
        accent: '#B8FFC6', // Phosphor
        dim: '#4E7A57',    // Phosphor, low
      },
      keyframes: {
        ticker: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        ticker: 'ticker 38s linear infinite',
        blink: 'blink 1.1s steps(1) infinite',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans KR"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        display: ['"IBM Plex Sans KR"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
