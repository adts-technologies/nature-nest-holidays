import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)"],
        poppins: ["var(--font-poppins)"],
      },
      colors: {
        primary: {
          DEFAULT: "var(--primary)",
          dark: "var(--primary-dark)",
        },
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        green: {
          light: "var(--green-light)",
        },
        beige: {
          DEFAULT: "var(--beige)",
          dark: "var(--dark-beige)",
        },
      },
      backgroundImage: {
        "hero-pattern": "url('/images/hero-bg.jpg')",
        "card-pattern": "linear-gradient(to right, var(--primary), var(--accent))",
      },
    },
  },
  plugins: [],
};

export default config; 