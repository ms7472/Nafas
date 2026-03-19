// ── Root Layout ───────────────────────────────────────────────────────────────
//  This wraps every page on the site.
//  Loads the two brand fonts from Google Fonts and sets up Nav + Footer.
//
//  Fonts:
//    Cormorant Garamond  →  display/headings  →  font-display (in Tailwind)
//    DM Sans             →  body/UI           →  font-sans    (in Tailwind)
// ─────────────────────────────────────────────────────────────────────────────

import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { strings } from '@/content/strings'

// Load Cormorant Garamond — serif display font for headlines
const cormorant = Cormorant_Garamond({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700'],
  style:    ['normal', 'italic'],
  variable: '--font-cormorant',
  display:  'swap',
})

// Load DM Sans — clean sans-serif for body copy and UI
const dmSans = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-dm-sans',
  display:  'swap',
})

// Browser tab title and meta description (edit in /content/strings.js)
export const metadata = {
  title:       strings.meta.title,
  description: strings.meta.description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-background font-sans antialiased text-gray-900">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
