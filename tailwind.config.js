/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#00f5a0",
          cyan: "#00d9f5",
        },
        dark: {
          900: "#0a0a0f",
          800: "#0d0d17",
          700: "#11111f",
          600: "#1a1a2e",
          500: "#2a2a3e",
        },
      },
      fontFamily: {
        mono: ["'Courier New'", "monospace"],
      },
    },
  },
  plugins: [],
};
