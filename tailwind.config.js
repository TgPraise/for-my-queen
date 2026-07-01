export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C3BFF",
        deep: "#0B0B1A",
        glass: "rgba(255,255,255,0.08)"
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
        script: ["Caveat", "cursive"]
      }
    }
  },
  plugins: []
}