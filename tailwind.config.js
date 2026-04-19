/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-noto)", "system-ui", "sans-serif"],
        display: ["var(--font-noto)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#0b0b14",
          soft: "#11111c",
          card: "#161624",
          ring: "#2a2a3d",
        },
        ink: {
          DEFAULT: "#f4f4f7",
          dim: "#b9b9c8",
          mute: "#7c7c92",
        },
        brand: {
          50: "#f5efff",
          100: "#ebe0ff",
          200: "#d6c0ff",
          300: "#b694ff",
          400: "#9d6dff",
          500: "#8347ff",
          600: "#6b2bff",
          700: "#5a1fe2",
          800: "#491bb5",
          900: "#3b1991",
        },
        accent: {
          warm: "#ff8a4c",
          calm: "#34d39e",
          alert: "#f59e0b",
          danger: "#f43f5e",
          info: "#38bdf8",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(149, 109, 255, 0.35), 0 10px 50px -10px rgba(149, 109, 255, 0.45)",
        soft: "0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 32px -16px rgba(0,0,0,0.5)",
      },
      keyframes: {
        "fade-in": { "0%": { opacity: "0", transform: "translateY(4px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "pulse-ring": { "0%": { boxShadow: "0 0 0 0 rgba(131,71,255,0.5)" }, "100%": { boxShadow: "0 0 0 16px rgba(131,71,255,0)" } },
        "trace-flash": { "0%": { backgroundColor: "rgba(131,71,255,0.18)" }, "100%": { backgroundColor: "transparent" } },
        "breathe": { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.18)" } },
      },
      animation: {
        "fade-in": "fade-in 220ms ease-out both",
        "pulse-ring": "pulse-ring 1.6s ease-out infinite",
        "trace-flash": "trace-flash 1500ms ease-out both",
        "breathe-slow": "breathe 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
