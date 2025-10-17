/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "slick-slider",
    "slick-list",
    "slick-track",
    "slick-slide",
    "slick-active",
    "slick-current",
    "slick-dots",
    "slick-dot",
    "slick-prev",
    "slick-next",
  ],
}
