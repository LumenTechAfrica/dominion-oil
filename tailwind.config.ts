import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2B0506",
        midnight: "#8B1016",
        steel: "#FFE5E7",
        ember: "#E21B23",
        gilt: "#F6B21A",
        mist: "#F8F8F8"
      },
      boxShadow: {
        corporate: "0 24px 80px rgba(58, 5, 8, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
