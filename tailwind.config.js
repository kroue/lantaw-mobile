/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#FF0000",
          redDark: "#FF0000",
          accent: "#FF0000",
          black: "#0A0A0A",
          gray: "#F4F4F5",
          border: "#E5E7EB",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
