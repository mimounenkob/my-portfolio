/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        // accent: "#22C55E",
        accent: "#10b981",
        darkbg: "#0F172A",
        lighttext: "#F8FAFC"
      }
    },
  },
  plugins: [],
}