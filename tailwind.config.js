/** @type {import('tailwindcss').Config} */
// ClavarTech design system: "Studio Noir"
// Near-black canvas, warm white type, and the ClavarTech logo blue as the single accent.
// Type: Inter Tight (display) + Instrument Serif italic (editorial accents) + Inter (body).
// Contrast: fg 17.8:1 and mute 7.0:1 on `bg`. accent (#0068F0, from the logo gradient) carries white text
// at 4.95:1 and is used for fills, borders and large type; small blue text on dark uses accent-soft (6.9:1).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        coal: '#121212',
        coal2: '#1A1A1A',
        line: '#262626',
        fg: '#F2F1EC',
        mute: '#A1A19A',
        accent: { DEFAULT: '#0068F0', soft: '#4C9AFF' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        scrollcue: {
          '0%': { transform: 'translateY(-100%)' },
          '60%,100%': { transform: 'translateY(220%)' },
        },
        spinslow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        scrollcue: 'scrollcue 2.2s cubic-bezier(0.65,0,0.35,1) infinite',
        spinslow: 'spinslow 18s linear infinite',
      },
    },
  },
  plugins: [],
};
