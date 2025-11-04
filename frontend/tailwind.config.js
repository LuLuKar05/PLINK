/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        steam: {
          primary: '#1b2838',
          secondary: '#2a475e',
          accent: '#66c0f4',
          text: '#c7d5e0',
        },
        achievement: {
          gold: '#ffd700',
          silver: '#c0c0c0',
          bronze: '#cd7f32',
          rare: '#b837ff',
          ultraRare: '#ff4444',
        },
      },
    },
  },
  plugins: [],
}

