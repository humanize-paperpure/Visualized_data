/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': '#0a1631',
        'primary': '#00e5ff',
        'secondary': '#8b5cf6',
      },
      backgroundImage: {
        'tech': 'url("/bg.jpg")' // Assuming a background image, or just use dark gradient
      }
    },
  },
  plugins: [],
}