import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0E0E0E", charcoal: "#2A2A2A", ivory: "#F3EEE3", stone: "#8A8478" },
      fontFamily: {
        display: ['"Iowan Old Style"', "Georgia", '"Times New Roman"', "serif"],
        sans: ["system-ui", '"Segoe UI"', "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
