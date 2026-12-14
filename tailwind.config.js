/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./src/**/*.{html,js}",
    "./pages/**/*.html",
    "./components/**/*.html",
  ],

  theme: {
    extend: {
      fontFamily: {
        yekan: ["yekan-bakh", "sans-serif"],
        morabba: ["morabba", "sans-serif"],
      },
    },
  },

  plugins: [],
};
