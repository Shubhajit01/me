const plugin = require("tailwindcss/plugin");
const { fontFamily } = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,astro}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        nice: ["Sedgwick Ave Display", "handwriting"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [
    require("tailwindcss-debug-screens"),
    plugin(function CustomBackgrounds({ addComponents }) {
      addComponents({
        ".bg-grid": {
          "background-image": `linear-gradient(rgba(255, 255, 255, 0.008) 1px, transparent 2px),
        linear-gradient(to right, rgba(255, 255, 255, 0.008) 2px, transparent 2px)`,
          "background-size": `50px 50px`,
        },
      });
    }),
  ],
};
