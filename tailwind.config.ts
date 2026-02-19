import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1C1917",
        navy: "#1E3A5F",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CC66",
          dark: "#C49B2A",
        },
        parchment: "#F5F0E8",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Source Sans 3", "Source Sans Pro", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37, #F0D060, #C49B2A)",
        "hero-gradient": "linear-gradient(135deg, #0D0B09 0%, #1C1917 40%, #1A2D45 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
