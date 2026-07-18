import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#04081F",
        "ink-soft": "#0A1330",
        signal: "#1B54E8",
        "signal-light": "#5C86F5",
        paper: "#F7F8FB",
        slate: "#5B6478",
        line: "#DCE2F0",
        mist: "#EEF1F9",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(27,84,232,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(27,84,232,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        pulse2: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        pulse2: "pulse2 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
