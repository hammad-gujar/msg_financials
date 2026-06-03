import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#F5A524',
          50:  '#FEF6E7',
          100: '#FDECC3',
          200: '#FBD88A',
          300: '#F9C451',
          400: '#F7B124',
          500: '#F5A524',
          600: '#D4891A',
          700: '#A86B12',
          800: '#7C4E0B',
          900: '#503205',
        },
        dark: {
          DEFAULT: '#080812',
          50:  '#0e0e1c',
          100: '#141428',
          200: '#1a1a34',
          300: '#252540',
          400: '#2e2e50',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'sans-serif'],
        urdu:  ['Noto Nastaliq Urdu', 'serif'],
      },
      animation: {
        ticker: 'ticker 35s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
