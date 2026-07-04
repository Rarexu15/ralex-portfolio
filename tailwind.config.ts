import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8F9F4",
        foreground: "#273338",
        surface: "#FFFFFF",
        "surface-border": "#D4E0C8",
        accent: "#618764",
        "accent-soft": "#9CB080",
        muted: "#6B7B6E",
        brown: "#8B5E3C",
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
