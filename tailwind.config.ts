import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#ffffff",
        muted: "#111111",
        card: "#0d0d0d",
        border: "#1a1a1a",
        subtle: "#e5e7eb"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Meiryo", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
