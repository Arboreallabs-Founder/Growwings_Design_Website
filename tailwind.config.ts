import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Grow Wings brand palette
        cream: "#F6F0E8",
        "cream-deep": "#EAE3D8",
        charcoal: "#2E2E2E",
        "charcoal-deep": "#1A1A1A",
        teal: "#33999B",
        copper: "#885C38",
        terracotta: "#C96D4A",
        // Playful "pop" accents — coral for keyword highlights & labels on cream,
        // pop (sunny yellow) reserved for large watermarks/numerals & dark panels.
        coral: "#E8663C",
        pop: "#F4C542",
      },
      fontFamily: {
        // Wired to next/font CSS variables in app/layout.tsx
        headline: ["var(--font-playfair)", "Playfair Display", "serif"],
        body: ["var(--font-nunito)", "Nunito", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "2.5rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "scroll-hint": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "40%": { opacity: "1" },
          "80%, 100%": { transform: "translateY(14px)", opacity: "0" },
        },
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "scroll-hint": "scroll-hint 1.8s ease-in-out infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        // Soft brand elevation so cards separate from the cream background.
        card: "0 12px 32px -14px rgba(46, 46, 46, 0.18)",
        "card-lg": "0 24px 60px -18px rgba(46, 46, 46, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
