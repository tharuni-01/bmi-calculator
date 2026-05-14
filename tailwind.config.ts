import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dk: {
          purple: {
            DEFAULT: "#6B53A3",
            light: "#9985BF",
            deep: "#4A3A7A",
            wash: "rgba(107, 83, 163, 0.08)",
          },
          surface: {
            DEFAULT: "#0E0E10",
            raised: "#1F1F23",
            elevated: "#2A2A30",
          },
          border: "rgba(255, 255, 255, 0.08)",
          body: "#F4F2F8",
          muted: {
            DEFAULT: "#9E9AAB",
            darker: "#6E6E76",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.625rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      boxShadow: {
        "dk-md": "0 4px 12px rgba(0, 0, 0, 0.35)",
        "dk-lg": "0 8px 24px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
