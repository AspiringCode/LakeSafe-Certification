import type { Config } from "tailwindcss";

/*
  LakeSafe Testing Platform identity:
  - Palette: deep lake-blue primary, safety amber action accent, algae green success, tinted neutral surfaces.
  - Type: Fira Sans for readable product UI, Fira Code for precise display/data accents via next/font variables.
  - Shape: compact 8px product radius with one larger shell radius for repeated panels.
*/
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef9fb",
          100: "#d5eef3",
          200: "#addce7",
          300: "#78c2d4",
          400: "#3fa0b9",
          500: "#237f99",
          600: "#17677f",
          700: "#135366",
          800: "#143f4d",
          900: "#122f3a",
          950: "#0b2028",
        },
        accent: {
          50: "#fff8eb",
          100: "#ffe9bd",
          200: "#ffd37a",
          300: "#ffb941",
          400: "#f89b18",
          500: "#dc7b0d",
          600: "#b7590d",
          700: "#934012",
          800: "#783516",
          900: "#642e16",
        },
        safety: {
          green: "#2d7c51",
          red: "#b83232",
          amber: "#c97018",
          blue: "#1f6f96",
        },
        surface: {
          base: "#f7faf8",
          raised: "#fffefa",
          muted: "#edf4f1",
          strong: "#d9e8e4",
        },
        ink: {
          DEFAULT: "#10272f",
          soft: "#46606a",
          muted: "#6b8088",
          inverse: "#f7faf8",
        },
      },
      borderRadius: {
        xs: "0.25rem",
        sm: "0.375rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
      },
      boxShadow: {
        low: "0 1px 2px rgb(16 39 47 / 0.08), 0 1px 1px rgb(16 39 47 / 0.04)",
        card: "0 14px 40px rgb(16 39 47 / 0.10)",
        lift: "0 22px 60px rgb(16 39 47 / 0.16)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "Segoe UI", "sans-serif"],
        mono: ["var(--font-display)", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
