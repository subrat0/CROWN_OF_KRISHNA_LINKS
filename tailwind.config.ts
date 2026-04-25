import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#050505",
        obsidian: "#0c0a08",
        temple: "#16110b",
        antique: "#c79840",
        "antique-light": "#f0d68a",
        "antique-deep": "#7a5118"
      },
      boxShadow: {
        gold: "0 18px 70px rgba(199, 152, 64, 0.2)",
        "gold-sm": "0 10px 36px rgba(199, 152, 64, 0.16)"
      },
      backgroundImage: {
        "gold-radial": "radial-gradient(circle at 50% 0%, rgba(240, 214, 138, 0.18), transparent 42%)",
        "edge-glow": "linear-gradient(135deg, rgba(240, 214, 138, 0.28), rgba(199, 152, 64, 0.04), rgba(255, 255, 255, 0.03))"
      }
    }
  },
  plugins: []
};

export default config;
