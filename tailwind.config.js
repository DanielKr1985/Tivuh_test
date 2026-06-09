/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0D0D0D',
          surface: '#161616',
          elevated: '#1C1C1C',
          border: '#2A2A2A',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          muted: '#B8B2A8',
          dim: '#7A756D',
        },
        gold: {
          DEFAULT: '#C9A96E',
          bright: '#E0BE82',
          dim: '#9D8454',
        },
      },
      fontFamily: {
        heading: ['"Secular One"', 'sans-serif'],
        body: ['Assistant', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201, 169, 110, 0.35), 0 20px 40px -20px rgba(201, 169, 110, 0.25)',
        'gold-hover': '0 0 0 1px rgba(201, 169, 110, 0.6), 0 30px 60px -20px rgba(201, 169, 110, 0.4)',
        card: '0 20px 40px -24px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A96E 0%, #E0BE82 50%, #9D8454 100%)',
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(201,169,110,0.18) 0%, transparent 60%)',
        noise: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        'pulse-gold': 'pulseGold 2.4s ease-in-out infinite',
        'scroll-hint': 'scrollHint 1.8s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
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
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.55)' },
          '50%': { boxShadow: '0 0 0 14px rgba(34,197,94,0)' },
        },
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};
