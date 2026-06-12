/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: '#0E1B2A', 900: '#0E1B2A' },
        charcoal:{ DEFAULT: '#1F2933' },
        clay:    { DEFAULT: '#C2703D', 500: '#C2703D' },
        sand:    { DEFAULT: '#F5F1EA', 100: '#F5F1EA' },
        ink:     { DEFAULT: '#2A3441', 700: '#2A3441' },
        urgent:  { DEFAULT: '#B43A2E', 600: '#B43A2E' },
        success: { DEFAULT: '#2E7D5B', 600: '#2E7D5B' },
      },
      fontFamily: {
        heading: ['"Fraunces Variable"', '"Fraunces"', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4.5vw, 3.5rem)',  { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)',  { lineHeight: '1.2',  letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      maxWidth: {
        content: '72rem',
        prose:   '65ch',
      },
      boxShadow: {
        card: '0 1px 3px rgba(14,27,42,0.08), 0 4px 16px rgba(14,27,42,0.06)',
        'card-hover': '0 4px 12px rgba(14,27,42,0.12), 0 12px 40px rgba(14,27,42,0.10)',
      },
    },
  },
  plugins: [],
};
