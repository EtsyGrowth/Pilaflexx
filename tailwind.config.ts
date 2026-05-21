import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1440px' },
    },
    extend: {
      colors: {
        ink:    { 950: '#070708', 900: '#0E0E10', 800: '#161618', 700: '#1F1F22', 600: '#2A2A2E' },
        line:   { DEFAULT: '#26262A', light: '#34343A' },
        bone:   { 50: '#FAFAF7', 100: '#F4F3EE', 200: '#E8E6DE' },
        mist:   { 400: '#9B9BA3', 500: '#7E7E86', 600: '#5E5E65' },
        violet: { 50: '#F5F1FA', 500: '#7B5BB6', 600: '#5F4391', 700: '#4A3372', 900: '#2C1E48' },
        glow:   '#B69BE0',
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-grotesk)', 'var(--font-inter)', 'sans-serif'],
        serif:   ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(60px, 9vw, 132px)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(44px, 6vw, 88px)',  { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(32px, 4vw, 56px)',  { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        'soft':  '0 8px 32px rgba(0,0,0,0.08)',
        'card':  '0 12px 48px rgba(8,8,10,0.12)',
        'glow':  '0 0 40px rgba(182,155,224,0.18)',
        'inner-line': 'inset 0 0 0 1px rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'grad-dark':   'linear-gradient(180deg, #0E0E10 0%, #070708 100%)',
        'grad-violet': 'linear-gradient(135deg, #4A3372 0%, #2C1E48 100%)',
        'grad-bone':   'linear-gradient(180deg, #FAFAF7 0%, #F4F3EE 100%)',
        'grad-fade':   'linear-gradient(180deg, transparent 0%, rgba(7,7,8,0.85) 100%)',
      },
      animation: {
        'fade-up':    'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in':    'fadeIn 0.6s ease-out forwards',
        'scale-in':   'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'marquee':    'marquee 30s linear infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp:   { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        scaleIn:  { from: { opacity: '0', transform: 'scale(0.96)' }, to: { opacity: '1', transform: 'scale(1)' } },
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer:  { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
};
export default config;
