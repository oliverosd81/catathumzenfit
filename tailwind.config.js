/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#00E5FF", 
        "background-light": "#f8fafc",
        "background-dark": "#0a0a0a",
        "accent-purple": "#A855F7",
        "accent-pink": "#E11D48",
      },
      fontFamily: {
        display: ["Bebas Neue", "cursive"],
        sans: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
}