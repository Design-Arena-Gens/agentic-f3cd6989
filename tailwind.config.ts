import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#D4AF37',
        'gold-light': '#F4E5B0',
        'gold-dark': '#9B7F1E',
        'vault-dark': '#0A0A0B',
        'vault-darker': '#050506',
        'vault-gray': '#1A1A1C',
      },
      fontFamily: {
        'suisse': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
