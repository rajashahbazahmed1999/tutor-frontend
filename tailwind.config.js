/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366f1",
          light: "#818cf8",
          dark: "#4f46e5",
        },
        secondary: {
          DEFAULT: "#2dd4bf",
          light: "#5eead4",
          dark: "#0d9488",
        },
        "theme-bg": "#121A2C",
        "theme-card": "#1A233A",
        "glass-white": "rgba(255,255,255,0.05)",
        "glass-white-light": "rgba(255,255,255,0.1)",
        "text-primary": "#F8FAFC",
        "text-secondary": "#94A3B8",
        success: "#16a34a",
        warning: "#f59e0b",
        error: "#dc2626",
        border: "#334155",
      },

      borderRadius: {
        "3xl": "24px",
        "4xl": "32px",
      },

      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,.37)",
        "glass-light": "0 4px 16px rgba(0,0,0,.2)",
        glow: "0 0 20px rgba(99,102,241,.2)",
      },

      keyframes: {
        "gradient-bg": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },

      animation: {
        "gradient-bg": "gradient-bg 15s ease infinite",
        float: "float 6s ease-in-out infinite",
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};