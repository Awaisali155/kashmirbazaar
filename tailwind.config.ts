import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#16a34a',
          'green-light': '#22c55e',
          'green-dark': '#15803d',
        },
        bg: {
          base: '#0a0f0a',
          surface: '#12181b',
          card: '#181f18',
        },
        text: {
          primary: '#eef4ee',
          secondary: '#9aaa9a',
          muted: '#607060',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(22,163,74,0.15), transparent)',
      },
    },
  },
  plugins: [],
}

export default config
