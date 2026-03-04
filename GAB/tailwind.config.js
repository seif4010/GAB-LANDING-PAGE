/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B3A6B',
          dark: '#0D1F3C',
          light: '#2A5298',
          50: '#EEF2F9',
          100: '#D6E0F0',
          200: '#ADC1E1',
          300: '#84A2D2',
          400: '#5B83C3',
          500: '#2A5298',
          600: '#1B3A6B',
          700: '#142D52',
          800: '#0D1F3C',
          900: '#071226',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C96A',
          dark: '#A67C32',
          50: '#FBF6E9',
          100: '#F5EAC7',
          200: '#EBD58F',
          300: '#E1C057',
          400: '#D4A83A',
          500: '#C9A84C',
          600: '#A67C32',
          700: '#7D5A24',
          800: '#543C18',
          900: '#2B1E0C',
        },
        surface: '#FFFFFF',
        bgwarm: '#F8F7F4',
        bgmuted: '#F2EFE8',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(3.5rem, 10vw, 10rem)', { lineHeight: '0.85', letterSpacing: '-0.04em' }],
        'hero-sub': ['clamp(1rem, 2vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        'navy': '0 20px 60px rgba(27, 58, 107, 0.2)',
        'gold': '0 8px 30px rgba(201, 168, 76, 0.3)',
        'card': '0 4px 24px rgba(27, 58, 107, 0.08)',
        'card-hover': '0 20px 60px rgba(27, 58, 107, 0.16)',
      },
      animation: {
        'float-slow': 'float-orb 12s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
};