/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090909',
        void: '#050505',
        carbon: '#111111',
        cobalt: '#1E78FF',
        'cobalt-deep': '#0B3FA8',
        ivory: '#F4F1ED',
        muted: '#999999',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        holo: '0 0 28px rgba(30, 120, 255, 0.22), inset 0 0 18px rgba(30, 120, 255, 0.08)',
        'holo-strong': '0 0 42px rgba(30, 120, 255, 0.38)',
      },
    },
  },
  plugins: [],
};
