import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050B1E",
          900: "#08152E",
          800: "#0D1B3A",
        },
        electric: "#2563EB",
        cyan: "#38BDF8",
        ice: "#7DD3FC",
        soft: "#E0F2FE",
      },
      fontFamily: {
        body: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(56,189,248,0.35), 0 0 40px rgba(37,99,235,0.25)",
        glow: "0 0 18px rgba(56,189,248,0.55)",
      },
      keyframes: {
        "beacon-pulse": {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "0.9", transform: "scale(1.05)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.86" },
        },
      },
      animation: {
        "beacon-pulse": "beacon-pulse 3s ease-in-out infinite",
        flicker: "flicker 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
