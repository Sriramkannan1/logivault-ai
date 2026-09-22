/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        company: {
          purple: '#6D28D9',
          indigo: '#4338CA',
          violet: '#8B5CF6',
          lavender: '#EDE9FE',
          dark: '#0B0615',
          text: '#17121F',
          muted: '#6B6475',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Instrument Serif', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(rgba(109, 40, 217, 0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(109, 40, 217, 0.045) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid-size': '48px 48px',
      },
    },
  },
  plugins: [],
}
