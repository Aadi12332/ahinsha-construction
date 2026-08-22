import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EAF4FB",
          100: "#D6EAF7",
          200: "#ADD5EF",
          300: "#80BDE5",
          400: "#3D96CA",
          500: "#055C9D",
          600: "#044F88",
          700: "#033F6D",
          800: "#022F52",
          900: "#011F36",
        },
      },
    },
  },
  plugins: [],
};

export default config;