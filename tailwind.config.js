/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palet utama (dari brief)
        bg: '#0E0E10',
        surface: '#1A1A1D',
        accent: '#C9A24B',
        ink: '#F4EFE6',
        muted: '#8A8478',
        // Turunan netral untuk garis & hover
        surface2: '#222226',
        line: 'rgba(244, 239, 230, 0.09)',
        lineStrong: 'rgba(244, 239, 230, 0.2)',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
        hand: ['"Caveat Variable"', 'cursive'],
      },
    },
  },
  plugins: [],
};
