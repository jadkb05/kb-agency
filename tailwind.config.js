/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        kb: {
          navy: "#1F3B57",
          "navy-dark": "#152a3f",
          "navy-deep": "#0f2030",
          gold: "#C79A3C",
          "gold-light": "#E0BC6A",
          cream: "#F7F5F0",
          gray: "#5A6673",
          "gray-light": "#8B95A1",
          border: "#E4E7EC",
        },
      },
      fontFamily: {
        display: ['"Sora"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px rgba(31,59,87,0.08)",
        "card-strong": "0 20px 60px rgba(31,59,87,0.15)",
        gold: "0 8px 24px rgba(199,154,60,0.35)",
        "gold-lg": "0 12px 30px rgba(199,154,60,0.45)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E0BC6A, #C79A3C)",
        "navy-gradient": "linear-gradient(135deg, #0f2030, #1F3B57)",
        "hero-bg":
          "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(199,154,60,0.08), transparent), linear-gradient(180deg, #F7F5F0 0%, #FFFFFF 100%)",
      },
      animation: {
        "pulse-dot": "pulseDot 2s infinite",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
};
