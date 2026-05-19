/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: '#0d0d1a',
        navy: '#16213e',
        'navy-light': '#1e2f50',
        gold: '#e8c547',
        'gold-dim': '#c4a030',
        parchment: '#f5f0e0',
        'text-dim': '#8090b0',
      },
      keyframes: {
        shimmer: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.5 } },
        fadeIn: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        shimmer: 'shimmer 2s ease-in-out infinite',
        fadeIn: 'fadeIn 0.4s ease forwards',
      },
    },
  },
  plugins: [],
}
