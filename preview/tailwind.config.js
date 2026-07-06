/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { app: "#F7F6F3", card: "#FFFFFF", elevated: "#FAFAF8", hover: "#F0EFEC" },
        text: { primary: "#37352F", secondary: "#787774", tertiary: "#9B9A97" },
        border: { DEFAULT: "rgba(0,0,0,0.06)", strong: "rgba(0,0,0,0.12)" },
        brand: { 50: "#FFF7ED", 100: "#FFEDD5", 200: "#FED7AA", 300: "#FDBA74", 400: "#FB923C", 500:"#F97316", 600:"#EA580C", 700:"#C2410C", 800:"#9A3412", 900:"#7C2D12" },
        success: "#10B981", warning: "#D97706", danger: "#DC2626",
      },
      fontFamily: { sans: ["Inter","-apple-system","sans-serif"], mono: ["JetBrains Mono","monospace"] },
      borderRadius: { input:"4px", button:"6px", card:"8px", sheet:"12px" },
      animation: { shimmer: "shimmer 2s linear infinite" },
      keyframes: { shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } } },
      animation: { shimmer: "shimmer 2s linear infinite", bounceIn: "bounceIn 0.35s ease-out" },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        bounceIn: { "0%": { opacity:"0", transform:"scale(0.94) translateY(16px)" }, "100%": { opacity:"1", transform:"scale(1) translateY(0)" } },
      },
    },
  },
  plugins: [],
}
