/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#020617',
        card: '#0F172A',
        'card-2': '#111d33',
        primary: '#3B82F6',
        secondary: '#06B6D4',
        accent: '#38BDF8',
        muted: '#94A3B8',
        borderc: 'rgba(255,255,255,.08)',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 20px 60px -20px rgba(0,0,0,.6)',
      },
      borderRadius: {
        xl2: '18px',
      },
    },
  },
  plugins: [],
}
