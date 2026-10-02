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
        // ── New design system ──────────────────────────────────────────
        charcoal: {
          950: "#0C0D0E",
          900: "#111315",
          800: "#191C1F",
          700: "#222629",
          600: "#2E3236",
        },
        offwhite: {
          DEFAULT: "#F4F1EA",
          50:  "#FDFCFA",
          100: "#F4F1EA",
          200: "#EAE6DC",
          300: "#D8D4CC",
        },
        copper: {
          light: "#D4895F",
          DEFAULT: "#B86B45",
          dark:  "#8F4E2C",
        },
        steel: {
          light: "#7A94A6",
          DEFAULT: "#60788A",
          dark:  "#445C6D",
        },
        ink: "#202326",
        // ── Legacy (kept for other pages) ──────────────────────────────
        navy: {
          950: "#020818",
          900: "#050d1f",
          800: "#0a1628",
        },
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
        },
      },
      fontFamily: {
        sans:    ["Inter", "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "eng-grid":
          "linear-gradient(rgba(184,107,69,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(184,107,69,0.04) 1px, transparent 1px)",
        "grid-pattern":
          "linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid:     "40px 40px",
        "grid-lg": "80px 80px",
      },
      boxShadow: {
        card:    "0 2px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)",
        "card-dark": "0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
        copper:  "0 0 24px rgba(184,107,69,0.20)",
        glass:   "0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        cyan:    "0 0 24px rgba(34,211,238,0.25)",
      },
      animation: {
        "fade-up":      "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-in":      "fadeIn 0.6s ease forwards",
        "draw-line":    "drawLine 1.2s cubic-bezier(0.22,1,0.36,1) forwards",
        "pulse-slow":   "pulse 3s ease-in-out infinite",
        "slide-left":   "slideLeft 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
        float:          "float 6s ease-in-out infinite",
        "count-up":     "countUp 0.01s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        drawLine: {
          "0%":   { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        slideLeft: {
          "0%":   { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
      },
      transitionTimingFunction: {
        "eng": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
