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
    screens: {
      sm: "375px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    extend: {
      fontFamily: {
        yekan: ["yekan-bakh", "sans-serif"],
        morabba: ["morabba", "sans-serif"],
      },
    },
  },

  plugins: [],
};
