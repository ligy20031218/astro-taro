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
        navy: {
          DEFAULT: "#0B1426",
          50: "#1A2B4A",
          100: "#15243E",
          200: "#0F1D32",
          300: "#0B1426",
          400: "#070E1A",
          500: "#03080E"
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#F4E4BC",
          100: "#EFD9A3",
          200: "#E5C870",
          300: "#D4AF37",
          400: "#B8860B",
          500: "#9A6F08"
        }
      },
      fontFamily: {
        'serif': ['var(--font-playfair)', 'serif'],
        'sans': ['var(--font-inter)', 'sans-serif']
      },
      backgroundImage: {
        "constellation": "radial-gradient(2px 2px at 20px 30px, #D4AF37, transparent), radial-gradient(2px 2px at 40px 70px, #D4AF37, transparent)",
        "mystical": "linear-gradient(135deg, rgba(11, 20, 38, 0.9) 0%, rgba(11, 20, 38, 0.7) 100%)"
      },
      boxShadow: {
        'mystical': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(212, 175, 55, 0.1), 0 0 20px rgba(212, 175, 55, 0.1)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)'
      }
    },
  },
  plugins: [],
};
export default config;
