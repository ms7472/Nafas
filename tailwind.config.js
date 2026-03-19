/** @type {import('tailwindcss').Config} */

// ─────────────────────────────────────────────────────────
//  DESIGN SYSTEM
//  All colors, fonts, and spacing live here.
//  To change the site's look, edit values in this file.
// ─────────────────────────────────────────────────────────

module.exports = {
  // Tell Tailwind which files to scan for class names
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './content/**/*.js',
  ],

  theme: {
    extend: {
      // ── Colors ──────────────────────────────────────────
      colors: {
        // Page background — warm white
        background: '#FDFCFA',

        // Primary brand color — sage green
        sage: {
          DEFAULT: '#4A6044',
          light: '#EEF2EC',
        },

        // Muted text — for secondary copy
        muted: '#6B6B65',

        // Session type accent colors
        // Used for color-coded top bars on session cards
        'session-yoga': '#4A6044',         // sage green
        'session-breathwork': '#7E96B0',   // soft blue-grey
        'session-meditation': '#C4A882',   // warm sand
      },

      // ── Typography ──────────────────────────────────────
      // These reference CSS variables set in app/layout.js via next/font
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-dm-sans)',   'system-ui', 'sans-serif'],
      },
    },
  },

  plugins: [],
}
