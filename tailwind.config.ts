import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#e9f1ff", // page background (pale blue)
        paper: "#f6f9ff", // raised surfaces
        ink: "#0a1a3a", // navy text
        mute: "#5a6a8a",
        line: "#d1def4",
        brand: "#2563eb",
        brand2: "#38bdf8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        aurora: "linear-gradient(100deg, #8ec1ff 0%, #b3d4ff 45%, #d6e5ff 100%)",
        "brand-grad": "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 55%, #38bdf8 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
