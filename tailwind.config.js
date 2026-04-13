export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg) / <alpha-value>)',
        panel: 'hsl(var(--panel) / <alpha-value>)',
        text: 'hsl(var(--text) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        accent: 'hsl(var(--accent) / <alpha-value>)',
        accent2: 'hsl(var(--accent2) / <alpha-value>)',
        line: 'hsl(var(--line) / <alpha-value>)'
      },
      fontFamily: {
        mono: ['var(--font-mono)'],
        display: ['var(--font-display)']
      },
      boxShadow: {
        neon: '0 0 0.75rem hsl(var(--accent) / 0.45), 0 0 2.5rem hsl(var(--accent2) / 0.25)'
      }
    }
  },
  plugins: []
}

