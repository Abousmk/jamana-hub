/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        "green-abyss": "#0A1C15",
        "green-deep": "#0D251D",
        gold: "#C8A951",
        "gold-light": "#E8D9A0",
        cream: "#F5F0E3",
      },
    },
  },
  plugins: [],
};
