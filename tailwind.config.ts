import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1F44',
          50: '#EEF2F7',
          100: '#D5E0EF',
          200: '#ABBFDF',
          300: '#809ECF',
          400: '#567DBF',
          500: '#3B5E9A',
          600: '#2D4A7B',
          700: '#1F365C',
          800: '#122240',
          900: '#0A1F44',
        },
        gold: {
          DEFAULT: '#C8A951',
          50: '#FBF6E8',
          100: '#F5EDD0',
          200: '#EBDBA1',
          300: '#E0C972',
          400: '#D6B743',
          500: '#C8A951',
          600: '#A88A3A',
          700: '#7A6329',
          800: '#4C3D18',
          900: '#1E1807',
        },
        slate: '#4A5568',
        muted: '#6B7280',
        light: '#F3F6FB',
        border: '#DDE4EE',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-hero': ['clamp(3rem, 6.5vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.04em' }],
        'display-xl':   ['clamp(2.5rem, 5.5vw, 4rem)',  { lineHeight: '1.08', letterSpacing: '-0.035em' }],
        'display-lg':   ['clamp(2rem, 4vw, 2.875rem)',   { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        'display-md':   ['clamp(1.5rem, 3vw, 2.125rem)', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'display-sm':   ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'shimmer': 'shimmer 2.5s infinite linear',
        'count-up': 'countUp 2s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        card:        '0 1px 4px rgba(10,31,68,0.05), 0 4px 20px rgba(10,31,68,0.06)',
        'card-hover':'0 4px 28px rgba(10,31,68,0.13)',
        'card-xl':   '0 8px 40px rgba(10,31,68,0.14)',
        nav:         '0 1px 0 #DDE4EE',
        'metric':    '0 2px 0 rgba(200,169,81,0.6), 0 8px 32px rgba(10,31,68,0.12)',
        'glow-gold': '0 0 0 1px rgba(200,169,81,0.3), 0 0 32px rgba(200,169,81,0.15)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
      maxWidth: {
        site: '1120px',
      },
    },
  },
  plugins: [],
}

export default config
