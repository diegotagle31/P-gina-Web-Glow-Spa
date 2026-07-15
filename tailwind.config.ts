import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca Glow Spa
        blush: {
          50: "#fdf6f4",
          100: "#f9ece7",
          200: "#f3d9d0",
          300: "#e9bfae", // rosa palo suave
          400: "#dba58e",
          500: "#c98a70",
        },
        cream: {
          50: "#fffdf9", // blanco cálido
          100: "#faf6ef",
          200: "#f3ecdd", // beige arena
          300: "#e9dcc3",
        },
        gold: {
          400: "#c9a24b", // dorado discreto
          500: "#b08d3c",
          600: "#93731f",
        },
        ink: {
          900: "#2a221d", // negro/café muy oscuro para texto
          800: "#3a3029",
          600: "#5c4f45",
          400: "#8a7a6d",
        },
        // Paleta "Mercury" (dark banking) — usada únicamente en /mercury,
        // demo de un segundo estilo sobre los mismos componentes del sitio.
        mercury: {
          onyx: "#171721",
          graphite: "#1e1e2a",
          obsidian: "#272735",
          "slate-border": "#70707d",
          "mist-border": "#e2e3ed",
          ash: "#c3c3cc",
          ivory: "#ededf3",
          cobalt: "#5266eb",
        },
      },
      fontFamily: {
        // Montserrat: Bold para títulos (font-display), Medium para el resto (font-body).
        display: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-montserrat)", "sans-serif"],
        // Tipografías de la demo Mercury.
        arcadia: ["var(--font-mercury-body)", "sans-serif"],
        arcadiaDisplay: ["var(--font-mercury-display)", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(42, 34, 29, 0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "mercury-card": "12px",
        "mercury-pill": "32px",
        "mercury-nav": "40px",
      },
      spacing: {
        "mercury-section": "72px",
      },
    },
  },
  plugins: [],
};

export default config;
