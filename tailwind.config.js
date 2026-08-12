/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        panel: "#F6F7F9",
        inset: "#EEF0F3",
        ink: {
          900: "#12151B",
          700: "#2B2F38",
          600: "#4A5160",
          400: "#8A93A3",
          300: "#B7BEC9",
        },
        line: "#E2E5EA",
        line2: "#EBEDF1",
        brand: {
          DEFAULT: "#26456F",
          soft: "#EAF1F8",
          dark: "#17304F",
        },
        done: {
          DEFAULT: "#2F6B4F",
          soft: "#E7F2EC",
        },
        today: {
          DEFAULT: "#B5762C",
          soft: "#FBF0E0",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,21,27,0.04), 0 1px 1px rgba(18,21,27,0.03)",
        panel: "0 2px 12px rgba(18,21,27,0.06)",
        lift: "0 8px 30px rgba(18,21,27,0.10)",
      },
      borderRadius: {
        xs: "3px",
      },
    },
  },
  plugins: [],
};
