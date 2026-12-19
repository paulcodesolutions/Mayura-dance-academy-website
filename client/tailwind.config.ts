import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        stage: {
          // Warm Classical Palette: Deep Maroon, Antique Gold, Saffron, Warm Cream
          bg: '#1A0509',
          surface: '#28080E',
          card: '#340C14',
          border: 'rgba(212, 175, 55, 0.25)',
          gold: '#D4AF37',
          'gold-light': '#F3D36B',
          saffron: '#E88D14',
          magenta: '#E88D14',
          ivory: '#FDF6EC',
          muted: '#DFC9B0',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'spotlight-radial':
          'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.18), rgba(232, 141, 20, 0.10) 45%, transparent 75%)',
      },
    },
  },
  plugins: [],
};

export default config;
