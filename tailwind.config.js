/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#5B6AF0',
          50: '#EEF0FD',
          100: '#DDE2FB',
          200: '#BBC5F7',
          300: '#99A8F3',
          400: '#778BEF',
          500: '#5B6AF0',
          600: '#3D4ED4',
          700: '#2E3BAE',
          800: '#1F2888',
          900: '#101562',
        },
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.07), 0 1px 2px -1px rgba(0,0,0,0.04)',
        elevated: '0 4px 12px 0 rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.04)',
        modal: '0 20px 60px -10px rgba(0,0,0,0.18), 0 8px 24px -4px rgba(0,0,0,0.08)',
        primary: '0 4px 14px 0 rgba(91,106,240,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease forwards',
        'scale-in': 'scaleIn 150ms ease forwards',
        'slide-up': 'slideUp 200ms ease forwards',
        'pulse-highlight': 'pulseHighlight 600ms ease forwards',
      },
    },
  },
  plugins: [],
};