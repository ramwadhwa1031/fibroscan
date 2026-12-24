/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#C9D4C0',
          light: '#DCE3D5',
          muted: '#D5DEC9',
        },
        ivory: {
          DEFAULT: '#E9E2D5',
          light: '#EFEAE0',
          deep: '#DFD6C5',
        },
        stone: {
          DEFAULT: '#C9C0B2',
          light: '#D9D2C6',
          deep: '#ABA192',
        },
        botanical: {
          DEFAULT: '#29483D',
          deep: '#1D342C',
          soft: '#355A4D',
        },
        champagne: {
          DEFAULT: '#D69A58',
          light: '#E6B982',
          deep: '#B67B3A',
        },
        charcoal: {
          DEFAULT: '#242925',
          soft: '#404741',
          muted: '#5D645E',
        },
        canvas: '#E9E2D5',
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.55rem, 5vw, 4.75rem)', { lineHeight: '1.03', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.1rem, 3.8vw, 3.45rem)', { lineHeight: '1.07', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.65rem, 2.7vw, 2.45rem)', { lineHeight: '1.14', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        'editorial': '0 24px 64px -22px rgba(29, 52, 44, 0.16)',
        'editorial-lg': '0 32px 84px -24px rgba(29, 52, 44, 0.24)',
        'nav-float': '0 14px 40px -10px rgba(29, 52, 44, 0.30)',
        'sheet': '0 -20px 60px -12px rgba(29, 52, 44, 0.28)',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
        22: '0.22',
        28: '0.28',
        32: '0.32',
        36: '0.36',
        42: '0.42',
        48: '0.48',
        52: '0.52',
        58: '0.58',
        62: '0.62',
        68: '0.68',
        72: '0.72',
        78: '0.78',
        82: '0.82',
        88: '0.88',
        92: '0.92',
        96: '0.96',
      },
    },
  },
  plugins: [],
};
