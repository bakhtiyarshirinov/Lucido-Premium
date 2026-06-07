/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        gold: '#C9A84C',
        dark: '#0f0f0f',
        'dark-surface': '#1a1a1a',
        border: '#2a2a2a',
        'text-muted': '#888888',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        logo: '0.3em',
        wide: '0.15em',
        wider: '0.2em',
        widest: '0.3em',
      },
    },
  },
  plugins: [],
}
