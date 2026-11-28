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
        background: "var(--background)",
        foreground: "var(--foreground)",
        graphite: {
          50: "#f6f7f8",
          100: "#edeef1",
          200: "#d7dadf",
          300: "#b5bac3",
          400: "#8e95a3",
          500: "#707887",
          600: "#585f6e",
          700: "#474d59",
          800: "#2d313a",
          900: "#181a20",
          950: "#0c0d11",
        },
        navy: {
          50: "#f0f4f9",
          100: "#dde6f1",
          200: "#c0d2e5",
          300: "#94b6d3",
          400: "#6294be",
          500: "#4079a8",
          600: "#2f608d",
          700: "#264d72",
          800: "#18324b",
          900: "#0f2133",
          950: "#07111c",
        },
        brass: {
          50: "#fbf9ee",
          100: "#f5f0d6",
          200: "#ece0af",
          300: "#e0cc80",
          400: "#d3b455",
          500: "#c29d38",
          600: "#a67f2b",
          700: "#856024",
          800: "#6d4e22",
          900: "#5c4120",
          950: "#36230f",
        },
        nightred: {
          500: "#dc2626",
          700: "#991b1b",
          900: "#450a0a",
          950: "#220404",
        }
      },
      fontFamily: {
        serif: ["Cinzel", "Georgia", "Cambria", "Times New Roman", "serif"],
        display: ["Cinzel", "Georgia", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        'obs': '0 4px 20px -2px rgba(12, 13, 17, 0.4), 0 0 0 1px rgba(194, 157, 56, 0.15)',
        'obs-hover': '0 10px 30px -4px rgba(12, 13, 17, 0.6), 0 0 0 1px rgba(194, 157, 56, 0.35)',
      }
    },
  },
  plugins: [],
  darkMode: "class",
};
export default config;
