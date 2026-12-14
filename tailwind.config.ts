import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "2.5rem" }, screens: { "2xl": "1360px" } },
    extend: {
      colors: {
        ink: { DEFAULT: "#0B0B0B", 900: "#0B0B0B", 800: "#111112", 700: "#17171A", 600: "#1F1F23", 500: "#2A2A2F" },
        brand: { DEFAULT: "#FF6A00", hover: "#FF7F24", deep: "#C24F00" },
        tech: "#8A8A8A",
        line: "#26262B",
        line2: "#3A3A40",
      },
      fontFamily: {
        display: ["'Inter Tight'", "Inter", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
        sans: ["'Inter Variable'", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: { label: "0.18em" },
      maxWidth: { prose2: "38rem" },
      keyframes: {
        "rise": { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
        "draw": { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
        "zoom-out": { from: { transform: "scale(1.08)" }, to: { transform: "scale(1)" } },
      },
      animation: {
        rise: "rise .9s cubic-bezier(.2,.7,.2,1) both",
        draw: "draw 1.2s cubic-bezier(.7,0,.2,1) both",
        "zoom-out": "zoom-out 2.4s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
