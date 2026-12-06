/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#0B0D0D',
        charcoal: '#111313',
        surface: '#191D1C',
        teal: { DEFAULT: '#249174', soft: '#39A98A' },
        paper: '#F4F5F2',
        muted: '#A0A6A2',
        line: '#303735',
      },
      letterSpacing: { tightest: '-0.06em' },
    },
  },
  plugins: [],
}
