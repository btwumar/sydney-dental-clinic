import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#fdfcfa',
          100: '#faf8f5',
          200: '#f5f0e8',
          300: '#ede5d6',
          400: '#ddd0ba',
        },
        charcoal: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#b3b3b3',
          300: '#808080',
          400: '#5c5c5c',
          500: '#404040',
          600: '#333333',
          700: '#262626',
          800: '#1a1a1a',
          900: '#0d0d0d',
        },
        gold: {
          50: '#fdf8f0',
          100: '#f9edd8',
          200: '#f0d9b0',
          300: '#e5c080',
          400: '#d4a654',
          500: '#c9a96e',
          600: '#b8924a',
          700: '#9a7a3e',
          800: '#7d6333',
          900: '#604c27',
        },
        sage: {
          100: '#f0f4f0',
          200: '#dce5dc',
          300: '#b8c9b8',
        },
        primary: {
          50: '#fdf8f0',
          100: '#f9edd8',
          200: '#f0d9b0',
          300: '#e5c080',
          400: '#d4a654',
          500: '#c9a96e',
          600: '#b8924a',
          700: '#9a7a3e',
          800: '#7d6333',
          900: '#604c27',
        },
        accent: {
          100: '#f0f4f0',
          200: '#dce5dc',
          300: '#b8c9b8',
        },
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        slideUp: 'slideUp 0.6s ease-out forwards',
        slideDown: 'slideDown 0.6s ease-out forwards',
        scaleIn: 'scaleIn 0.5s ease-out forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
export default config;
