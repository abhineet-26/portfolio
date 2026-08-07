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
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
}
