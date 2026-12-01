/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#e31837", dark: "#b8112b" },
        navy: { DEFAULT: "#006491", dark: "#004c6d" },
      },
    },
  },
  plugins: [],
};
