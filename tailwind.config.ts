import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f4f1ea",
        paper: "#faf8f3",
        ink: "#111111",
        mute: "#6b6a65",
        line: "#e3dfd5",
        mint: "#c4f98c",
        sky: "#bfe0f0",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "aurora": "linear-gradient(100deg, #c9ff9e 0%, #c9efd0 45%, #c3dcf3 100%)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-10px,0)" },
        },
      },
      animation: { floaty: "floaty 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
