import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F1E3C",
          light: "#162444",
          mid:   "#1E3358",
          soft:  "#2A4A7F",
          mist:  "#3D6199",
        },
        emerald: {
          DEFAULT: "#059669",
          light:   "#10B981",
          dim:     "#047857",
          glow:    "rgba(5,150,105,0.15)",
          subtle:  "rgba(5,150,105,0.08)",
        },
        ivory: {
          DEFAULT: "#F7F4EE",
          2:       "#EDE8DF",
          3:       "#E0D9CC",
        },
        slate2: {
          DEFAULT: "#4A5568",
          light:   "#718096",
          muted:   "#A0AEC0",
        },
        amber: {
          accent: "#D97706",
          soft:   "#F59E0B",
        },
      },
      fontFamily: {
        serif:  ["var(--font-baskerville)", "Georgia", "serif"],
        sans:   ["var(--font-dm)", "system-ui", "sans-serif"],
        mono:   ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%":   { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        drawLine: {
          "0%":   { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        countUp: {
          "0%":   { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "0.6" },
          "50%":       { opacity: "1" },
        },
      },
      animation: {
        fadeUp:     "fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) forwards",
        fadeIn:     "fadeIn 0.9s ease forwards",
        slideRight: "slideRight 0.75s cubic-bezier(0.16,1,0.3,1) forwards",
        marquee:    "marquee 35s linear infinite",
        pulse2:     "pulse2 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
