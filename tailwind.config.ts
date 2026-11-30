import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#101820",
          soft: "#263238",
        },
        ivory: "#F7F5EF",
        mist: "#E5E8E6",
        brand: {
          DEFAULT: "#16836A",
          dark: "#0D5C4A",
          amber: "#D99A2B",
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
      },
      boxShadow: {
        "hj-depth":
          "0 1px 0 rgba(255,255,255,0.06) inset, 0 12px 32px rgba(16,24,32,0.4)",
        "hj-depth-lg":
          "0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 48px rgba(16,24,32,0.5)",
      },
      backgroundImage: {
        "hj-dark":
          "linear-gradient(165deg, #263238 0%, #101820 55%, #0a1016 100%)",
        "hj-green":
          "linear-gradient(165deg, #1a9b7c 0%, #16836a 40%, #0d5c4a 100%)",
        "hj-metal":
          "linear-gradient(145deg, #e8eef2 0%, #c5ccd3 35%, #8a949e 70%, #b8c0c8 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
