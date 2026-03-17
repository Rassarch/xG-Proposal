/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: '#C6F135',
          dark:    '#8FB800',
        },
        navy: {
          DEFAULT: '#0A1628',
          mid:     '#131F33',
          card:    '#1A2840',
          border:  '#243550',
        },
        muted: {
          1: '#D8E2D0',
          2: '#9EAF96',
          3: '#637560',
        },
        accent: {
          orange: '#FF6B35',
          yellow: '#FFD166',
          red:    '#E63946',
          blue:   '#4EA8DE',
        },
      },
      fontFamily: {
        display: ['Familjen Grotesk', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
