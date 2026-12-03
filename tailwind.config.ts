import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FAF7F2",
          soft: "#F5F2EC",
        },
        espresso: {
          DEFAULT: "#2B2218",
          light: "#3A2E20",
        },
        gold: {
          DEFAULT: "#B89B6A",
          light: "#C5A875",
        },
      },
    },
  },
  plugins: [],
};

export default config;
