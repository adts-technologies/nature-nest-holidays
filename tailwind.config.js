/** @type {import('tailwindcss').Config} */
module.exports = {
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
        sunrise: {
          DEFAULT: "var(--sunrise-yellow)",
          orange: "var(--sunset-orange)",
        },
        mountain: {
          DEFAULT: "var(--mountain-dark)",
        },
        forest: {
          DEFAULT: "var(--forest-green)",
        },
        river: {
          DEFAULT: "var(--river-blue)",
        },
        sky: {
          DEFAULT: "var(--sky-light)",
        },
        warmGray: {
          100: "var(--warm-gray-100)",
          200: "var(--warm-gray-200)",
          300: "var(--warm-gray-300)",
          900: "var(--warm-gray-900)",
        }
      },
      backgroundImage: {
        "hero-pattern": "url('/images/hero-bg.jpg')",
        "card-pattern": "linear-gradient(to right, var(--primary), var(--accent))",
        "mountain-pattern": "url('/images/patterns/mountain-pattern.svg')",
        "nature-gradient": "linear-gradient(to right bottom, var(--sunrise-yellow), var(--sunset-orange))",
      },
      boxShadow: {
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
        'button': '0 4px 10px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'button-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      height: {
        '80vh': '80vh',
        '90vh': '90vh',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
    },
  },
  plugins: [],
}

