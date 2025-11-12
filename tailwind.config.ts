import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#dbeafe",
          200: "#bfd7ff",
          300: "#94befd",
          400: "#63a0f9",
          500: "#3a82f5",
          600: "#1f6ae7",
          700: "#1852c0",
          800: "#163f93",
          900: "#152f6f",
        },
      },
      boxShadow: {
        "soft-lg": "0 20px 45px -15px rgba(37, 99, 235, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;

