/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#06050c',
          900: '#090812',
          850: '#110f1d',
          800: '#171326',
          700: '#242033',
        },
        violet: {
          accent: '#a78bfa',
          glow: '#8b5cf6',
          deep: '#4c1d95',
        },
      },
    },
  },
  plugins: [],
};
