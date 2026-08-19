/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#662B41",
          dark: "#481D2E",
          light: "#8A5267",
          soft: "#F5EEF1",
        },
        bg: "#FAF9F8",
        ink: "#171518",
        muted: "#68636A",
        line: "#E8E2E5",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Manrope", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1440px",
      },
    },
  },
  plugins: [],
};
