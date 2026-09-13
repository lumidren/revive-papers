/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1b451e',
          foreground: '#faf8f5',
          50: '#f1f8f2',
          100: '#deeede',
          200: '#bfdebf',
          300: '#94c795',
          400: '#64a966',
          500: '#3e8b41',
          600: '#2b6e2e',
          700: '#245727',
          800: '#1b451e', // Brand Primary
          900: '#153818',
          950: '#0b1f0d',
        },
        accent: {
          DEFAULT: '#e4d6ba',
          foreground: '#2d1d14',
          50: '#fdfbf7',
          100: '#f8f4ec',
          200: '#f0e8d7',
          300: '#e4d6ba', // Brand Accent
          400: '#d5be97',
          500: '#c5a574',
        },
        background: '#fafaf9',
        card: '#fcfcfb',
        foreground: '#1e130e',
        border: '#ddd7c9',
        muted: {
          DEFAULT: '#eeebe4',
          foreground: '#5f524c',
        },
        secondary: {
          DEFAULT: '#ebe4d6',
          foreground: '#2d1d14',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'paper': '0 4px 20px -2px rgba(30, 19, 14, 0.06), 0 2px 6px -1px rgba(30, 19, 14, 0.04)',
        'paper-lg': '0 12px 32px -4px rgba(30, 19, 14, 0.08), 0 4px 12px -2px rgba(30, 19, 14, 0.05)',
        'paper-xl': '0 20px 48px -8px rgba(30, 19, 14, 0.12), 0 8px 16px -4px rgba(30, 19, 14, 0.06)',
        'deboss': 'inset 2px 2px 5px rgba(0, 0, 0, 0.35), inset -1px -1px 3px rgba(255, 255, 255, 0.3)',
      },
    },
  },
  plugins: [],
}
