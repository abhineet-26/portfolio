/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07080b',
          900: '#0b0d12',
          800: '#11141b',
          700: '#191d27',
          600: '#242a37',
        },
        accent: {
          DEFAULT: '#7dd3fc',
          soft: '#a5b4fc',
          warm: '#fbbf24',
        },
        /* CSS-variable-backed — swaps color with theme, like --text-muted. */
        muted: 'rgb(var(--text-muted))',
      },
      fontFamily: {
        // SF Pro stack — site-wide font. Renders true SF Pro on Apple devices;
        // falls back to Segoe UI (Windows) / Roboto (Android) elsewhere. SF Pro
        // is a proprietary Apple system font and cannot be legally embedded as a
        // webfont, so a system-font stack is the correct approach. Every family
        // below resolves to this stack so the whole site is SF Pro.
        sf: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        boxy: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          '"SF Pro Text"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          '"Segoe UI"',
          'monospace',
        ],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        shell: '78rem',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
}
