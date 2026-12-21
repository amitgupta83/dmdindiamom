/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2",
        sand: "#F1ECE3",
        sage: {
          50: "#F2F7F5",
          100: "#DCECE6",
          600: "#2F6F65",
          700: "#23574F",
          800: "#1B433D",
        },
        terracotta: {
          100: "#FBE8DF",
          500: "#C96A4B",
          600: "#B0573A",
        },
        ink: "#262320",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
