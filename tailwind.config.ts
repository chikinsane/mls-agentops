import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        deep: '#08081a',
        surface: '#0f0f2e',
        navy: '#0F1F3D',
        accent: '#2563EB',
        teal: '#0EA5E9',
        domain: {
          content: '#0EA5E9',
          vendor: '#F97316',
          admin: '#10B981',
          mis: '#A855F7',
          analytics: '#6366F1',
          platform: '#94A3B8',
        },
        rag: {
          green: '#10B981',
          amber: '#F59E0B',
          red: '#EF4444',
        },
      },
      backgroundImage: {
        'orbit-grad': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
        'orbit-soft': 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
      },
      boxShadow: {
        glow: '0 0 24px rgba(99,102,241,0.25)',
        card: '0 4px 24px -8px rgba(0,0,0,0.3)',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.5' },
          '70%, 100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 1.6s ease-out infinite',
        shimmer: 'shimmer 2s linear infinite',
        'fade-up': 'fadeUp 0.4s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
