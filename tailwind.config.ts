import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: "#0F7A3D",
          dark: "#0a5c2d",
          light: "#15a054",
        },
        onyx: {
          DEFAULT: "#0D0D0D",
          soft: "#151515",
          muted: "#1a1a1a",
        },
        royal: {
          DEFAULT: "#6B21A8",
          dark: "#4c177a",
          light: "#8b2fc9",
        },
        cream: "#F8F4EF",
        gold: "#C9A84C",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "fluid-xs": "clamp(0.75rem, 1.5vw, 0.875rem)",
        "fluid-sm": "clamp(0.875rem, 2vw, 1rem)",
        "fluid-base": "clamp(1rem, 2.5vw, 1.125rem)",
        "fluid-lg": "clamp(1.125rem, 3vw, 1.5rem)",
        "fluid-xl": "clamp(1.5rem, 4vw, 2rem)",
        "fluid-2xl": "clamp(2rem, 5vw, 3rem)",
        "fluid-3xl": "clamp(2.5rem, 7vw, 4.5rem)",
        "fluid-4xl": "clamp(3rem, 10vw, 7rem)",
        "fluid-5xl": "clamp(4rem, 14vw, 10rem)",
      },
      letterSpacing: {
        luxury: "0.25em",
        wide: "0.15em",
        brand: "0.35em",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "float-medium": "float 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "ticker": "ticker 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-luxury":
          "linear-gradient(135deg, #0D0D0D 0%, #0F7A3D10 50%, #6B21A810 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
