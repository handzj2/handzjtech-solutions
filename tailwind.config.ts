import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  safelist: [
    // Accent colour classes used in dynamically-composed strings
    "bg-brand-orange", "bg-brand-lime", "bg-brand-amber",
    "text-brand-orange", "text-brand-lime", "text-brand-amber",
    "text-ink-deep", "bg-ink-deep", "bg-ink-soft",
  ],
  theme: {
    screens: {
      xs: "400px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#101820",
          soft: "#263238",
          deep: "#0B0B0B",
        },
        ivory: "#F7F5EF",
        mist: "#E5E8E6",
        brand: {
          DEFAULT: "#16836A",
          dark: "#0D5C4A",
          amber: "#D99A2B",
          // Controlled accents — use sparingly with intent
          orange: "#FF8C00",
          lime: "#BFFF00",
        },
        silver: {
          DEFAULT: "#C5CCD3",
          deep: "#8A949E",
          highlight: "#E8EEF2",
        },
      },
      maxWidth: {
        content: "1280px",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "hj-depth":
          "0 1px 0 rgba(255,255,255,0.06) inset, 0 12px 32px rgba(16,24,32,0.4)",
        "hj-depth-lg":
          "0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 48px rgba(16,24,32,0.5)",
        "hj-lift":
          "0 2px 0 rgba(255,255,255,0.05) inset, 0 8px 24px rgba(16,24,32,0.22), 0 2px 8px rgba(16,24,32,0.12)",
        "hj-card":
          "0 1px 2px rgba(16,24,32,0.06), 0 4px 16px rgba(16,24,32,0.08)",
        "hj-card-hover":
          "0 2px 4px rgba(16,24,32,0.08), 0 8px 24px rgba(16,24,32,0.14)",
      },
      backgroundImage: {
        "hj-dark":
          "linear-gradient(165deg, #263238 0%, #101820 55%, #0a1016 100%)",
        "hj-green":
          "linear-gradient(165deg, #1a9b7c 0%, #16836a 40%, #0d5c4a 100%)",
        "hj-metal":
          "linear-gradient(145deg, #e8eef2 0%, #c5ccd3 35%, #8a949e 70%, #b8c0c8 100%)",
        "hj-deep":
          "linear-gradient(170deg, #0B0B0B 0%, #101820 60%, #0a1216 100%)",
      },
      transitionTimingFunction: {
        "hj-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "hj-reveal": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "hj-reveal-left": {
          "0%": { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "hj-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "hj-reveal": "hj-reveal 0.55s cubic-bezier(0.16,1,0.3,1) both",
        "hj-reveal-left": "hj-reveal-left 0.5s cubic-bezier(0.16,1,0.3,1) both",
        "hj-fade": "hj-fade 0.4s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
