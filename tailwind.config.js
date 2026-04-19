/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        os: {
          dark: '#0f172a', // slate-900
          bar: '#1e293b', // slate-800
          green: '#22c55e', // text-green-500 for terminal
          cyan: '#06b6d4',
          lavender: '#e2e8f0', // for documentation background (slate-200 / pale grayish-lavender)
        }
      }
    },
  },
  plugins: [],
}
