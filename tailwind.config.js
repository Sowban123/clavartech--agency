/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#60A5FA',
        background: '#050816',
        cards: '#0F172A',
        text: '#FFFFFF',
        accent: '#38BDF8',
        ink: '#A7B4D6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 70px rgba(37, 99, 235, 0.28)',
        card: '0 24px 80px rgba(0, 0, 0, 0.28)',
      },
      backgroundImage: {
        radial: 'radial-gradient(circle at center, rgba(56,189,248,0.18), transparent 34%)',
        mesh: 'radial-gradient(circle at 18% 12%, rgba(37,99,235,0.34), transparent 25%), radial-gradient(circle at 78% 18%, rgba(56,189,248,0.2), transparent 22%), linear-gradient(180deg, #050816 0%, #071126 48%, #050816 100%)',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
