import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0F62FE", foreground: "#fff" },
        muted: { DEFAULT: "#F5F7FB", foreground: "#64748B" },
      },
      boxShadow: { card: "0 10px 30px rgba(0,0,0,0.06)" },
    },
  },
  plugins: [],
};
export default config;
