import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "1.5rem",
      },
    },
    extend: {
      colors: {
        brand: {
          primary: "#0f172a",
          accent: "#38bdf8",
        },
      },
      boxShadow: {
        card: "0 20px 25px -5px rgba(15, 23, 42, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
