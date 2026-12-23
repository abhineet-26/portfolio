const systemSans = [
  '"SF Pro Display"',
  '"SF Pro Text"',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  'ui-sans-serif',
  'system-ui',
  'sans-serif',
]

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        muted: 'rgb(var(--text-muted))',
      },
      fontFamily: {
        sans: systemSans,
        sf: systemSans,
        display: systemSans,
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
    },
  },
  plugins: [],
}
