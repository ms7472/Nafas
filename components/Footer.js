// ── Footer ───────────────────────────────────────────────────────────────────
//  Minimal one-line footer.
//  Shows the Arabic brand name and a short mission statement.
// ─────────────────────────────────────────────────────────────────────────────

import { strings } from '@/content/strings'

export default function Footer() {
  return (
    <footer className="border-t border-black/[0.06] py-10 bg-background">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-2 text-center">

        {/* Arabic brand name */}
        <span
          className="font-display text-2xl text-sage"
          lang="ar"
          dir="rtl"
        >
          {strings.footer.arabic}
        </span>

        {/* Mission statement */}
        <p className="text-sm text-muted">
          {strings.footer.mission}
        </p>

      </div>
    </footer>
  )
}
