/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A0F1E',
          800: '#111827',
          700: '#1E2D40',
        },
        amber: {
          500: '#F59E0B',
          400: '#FBBF24',
          600: '#D97706',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        },
        danger: '#EF4444',
        'text-primary': '#F1F5F9',
        'text-muted': '#94A3B8',
        'off-white': '#F9F7F2',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
