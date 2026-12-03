import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./pages/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,mdx,md}",
  ],
  safelist: ["h-64", "sm:h-72", "md:h-80", "lg:h-[420px]", "min-h-[256px]"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        brand: {
          teal: "rgb(var(--studio-accent-rgb) / <alpha-value>)",
          orange: "rgb(var(--studio-focus-rgb) / <alpha-value>)",
          tan: "rgb(var(--studio-sand-rgb) / <alpha-value>)",
          cream: "rgb(var(--studio-paper-rgb) / <alpha-value>)",
          slate: "rgb(var(--studio-ink-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Arial",
          "sans-serif",
        ],
        serif: [
          "var(--font-serif)",
          "ui-serif",
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
      },
      boxShadow: {
        soft: "var(--studio-soft-shadow)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(160deg, var(--studio-paper), var(--studio-mist))",
      },
    },
  },
  plugins: [typography],
};

export default config;
