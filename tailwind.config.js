/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a090f',
        surface: '#12111a',
        primary: '#2563eb',    // electric blue
        highlight: '#f97316',  // orange
        signal: '#22c55e',     // electric green
        muted: '#3f3d4a',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
