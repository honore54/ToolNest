import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        accent: "#FF5C28",
        surface: "#F5F5F2",
        ink: "#111118",
        muted: "#6B6B78",
        border: "#E2E2DD",
      },
    },
  },
  plugins: [],
};
export default config;
