/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        'pixel-ui': ['"Pixelify Sans"', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        'canvas-alt': 'var(--bg-canvas-alt)',
        surface: 'var(--bg-surface)',
        'surface-muted': 'var(--bg-surface-muted)',
        ink: 'var(--text-ink)',
        'ink-muted': 'var(--text-ink-muted)',
        border: 'var(--border-pixel)',
        emerald: 'var(--accent-emerald)',
        firered: 'var(--accent-firered)',
        gold: 'var(--accent-gold)',
        'btn-emerald': 'var(--btn-emerald)',
        'btn-firered': 'var(--btn-firered)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1, end) infinite',
        'float-slow': 'floatSlow 2.4s steps(4, end) infinite',
      },
    },
  },
  plugins: [],
};
