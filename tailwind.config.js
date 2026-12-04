/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./*.html",
    "./**/*.html",
    "./**/*.js",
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