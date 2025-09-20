// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        coffee: {
          light: "#CFB89F",
          caramel: "#A67340",
          dark: "#6B3F13",
          espresso: "#422B18",
        },
      },
    },
  },
  plugins: [],
};
