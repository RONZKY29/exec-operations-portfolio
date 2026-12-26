import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        soft: "rgb(var(--soft) / <alpha-value>)",
        brand: "rgb(var(--brand) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        tint: "rgb(var(--tint) / <alpha-value>)"
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jbm)", "monospace"]
      }
    }
  },
  plugins: []
};
export default config;
