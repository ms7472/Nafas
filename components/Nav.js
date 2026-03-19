'use client'

// ── Nav ──────────────────────────────────────────────────────────────────────
//  Sticky top navigation bar.
//  - Transparent when at the top of the page, white-ish on scroll.
//  - Collapses to a hamburger menu on mobile.
//  - "Host a Session" always stays visible as a pill button.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { strings } from '@/content/strings'

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  // Show the white background once the user scrolls down a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const navBg = scrolled || menuOpen
    ? 'bg-background/95 backdrop-blur-sm border-b border-black/[0.06]'
    : 'bg-transparent'

  return (
    <>
      {/* ── Main nav bar ─────────────────────────────────────────────── */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo — italic serif, sage green */}
          <Link
            href="/"
            className="font-display italic text-[1.6rem] leading-none text-sage tracking-wide"
            onClick={() => setMenuOpen(false)}
          >
            {strings.nav.logo}
          </Link>

          {/* Desktop links — hidden on mobile */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/sessions"
              className="text-sm text-muted hover:text-sage transition-colors"
            >
              {strings.nav.sessions}
            </Link>
            <Link
              href="/host"
              className="text-sm bg-sage text-white px-5 py-2 rounded-full hover:bg-sage/90 transition-colors"
            >
              {strings.nav.host}
            </Link>
          </div>

          {/* Mobile hamburger / close button */}
          <button
            className="md:hidden p-2 -mr-2 text-muted hover:text-sage transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              // ✕ close icon
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="4" y1="4" x2="18" y2="18" />
                <line x1="18" y1="4" x2="4" y2="18" />
              </svg>
            ) : (
              // ≡ hamburger icon
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="3" y1="6"  x2="19" y2="6"  />
                <line x1="3" y1="11" x2="19" y2="11" />
                <line x1="3" y1="16" x2="19" y2="16" />
              </svg>
            )}
          </button>

        </div>
      </nav>

      {/* ── Mobile full-screen menu overlay ──────────────────────────── */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8 md:hidden">
          <Link
            href="/sessions"
            className="font-display italic text-4xl text-sage"
            onClick={() => setMenuOpen(false)}
          >
            {strings.nav.sessions}
          </Link>
          <Link
            href="/host"
            className="mt-4 text-sm bg-sage text-white px-10 py-3.5 rounded-full hover:bg-sage/90 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            {strings.nav.host}
          </Link>
        </div>
      )}
    </>
  )
}
