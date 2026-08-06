/** @type {import('tailwindcss').Config} */
const { colors } = require("./constants/theme/colors");
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors,
      fontFamily: {
        quicksand: ["Quicksand_400Regular"],
        "quicksand-bold": ["Quicksand_700Bold"],
        poppins: ["Poppins_400Regular"],
        "poppins-bold": ["Poppins_700Bold"],
      },
      boxShadow: {
        bottomRight: "3px 3px 4px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};
