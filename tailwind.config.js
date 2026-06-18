/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F14",
        surface: "#111827",
        glass: "rgba(255,255,255,0.08)",
        accent: "#3B82F6",
        success: "#22C55E",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
