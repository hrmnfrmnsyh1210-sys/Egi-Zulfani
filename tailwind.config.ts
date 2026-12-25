import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B0B0B',
          soft: '#141414',
          card: '#121212',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#F5D77A',
          dark: '#9A7816',
        },
        crimson: {
          DEFAULT: '#B3121B',
          hover: '#960E16',
          soft: '#D11A24',
        },
        ivory: {
          DEFAULT: '#F5F1E8',
          muted: '#CEC7B8',
          surface: '#EDE6D6',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A227 0%, #F5D77A 50%, #C9A227 100%)',
        'gold-line': 'linear-gradient(90deg, transparent 0%, #C9A227 25%, #F5D77A 50%, #C9A227 75%, transparent 100%)',
      },
      boxShadow: {
        'gold-subtle': '0 10px 30px -15px rgba(201, 162, 39, 0.25)',
      },
    },
  },
}
