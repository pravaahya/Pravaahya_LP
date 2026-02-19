/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#003459", // Midnight Flow
          hover: "#002845",
        },
        secondary: {
          DEFAULT: "#146321", // Forest Depth
        },
        background: {
          DEFAULT: "#F4F1EA", // Raw Silk
        },
        text: {
          DEFAULT: "#546A76", // River Stone
        },
        accent: {
          DEFAULT: "#C5A065", // Antique Brass
        },
        neutral: {
          50: "#F9F8F6",
          900: "#1A202C",
        },
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
}
