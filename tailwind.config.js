/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05050F',
        panel: '#0D0D1A',
        ghost: '#F0EEF8',
        muted: '#6B7280',
        'cyan-brand': '#00D4FF',
        'magenta-brand': '#FF006E',
        'purple-brand': '#7C3AED',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
