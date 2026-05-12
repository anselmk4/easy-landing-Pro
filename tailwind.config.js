/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidienne: '#0D0D12',
        champagne: '#C9A84C',
        ivoire: '#FAF8F5',
        ardoise: '#2A2A35',
        'champagne-dark': '#B09038'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tightest: '-.05em',
      }
    },
  },
  plugins: [],
}
