/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1EA',
        dust: '#E8E2D6',
        ink: '#0A0A0A',
        smoke: '#161616',
        flame: '#FF5C1A',
        ember: '#C73E0A',
        jungle: '#1A4D3E',
        signal: '#FFD13E',
        muted: '#6B6259',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        microWide: '0.12em',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'drift': 'drift 14s ease-in-out infinite',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(8px,-6px)' },
        },
      },
    },
  },
  plugins: [],
};
