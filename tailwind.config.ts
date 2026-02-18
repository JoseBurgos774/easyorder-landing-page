import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores primarios basados en el logo EasyOrder
        primary: {
          yellow: "#FFC107",
          orange: "#FF8C00",
          red: "#E74C3C",
        },
        // Grises y neutros
        neutral: {
          900: "#1A1A1A",
          800: "#2D3436",
          700: "#636E72",
          100: "#F8F9FA",
        },
        // Fondo oscuro específico usado en sidebar (variable CSS)
        sidebar: "var(--eo-surface-dark)",
        // Colores de estado
        success: "#00B894",
        info: "#0984E3",
        error: "#D63031",
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #FFC107 0%, #FF8C00 50%, #E74C3C 100%)",
        "gradient-soft": "linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%)",
        "gradient-dark": "linear-gradient(135deg, #1A1A1A 0%, #2D3436 100%)",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "bounce-soft": "bounceSoft 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(-5%)" },
          "50%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
