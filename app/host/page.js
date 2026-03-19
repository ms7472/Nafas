// ── Host a Session Page ───────────────────────────────────────────────────────
//  Server Component — renders the page shell and passes to HostForm (Client).
//  The actual form logic and API call live in /components/HostForm.js
// ─────────────────────────────────────────────────────────────────────────────

import { strings } from '@/content/strings'
import HostForm from '@/components/HostForm'

export const metadata = {
  title: 'Host a Session — Nafas',
  description: 'Apply to offer a free yoga, breathwork, or meditation session on Nafas.',
}

export default function HostPage() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="max-w-2xl mx-auto px-6">

        {/* Page header */}
        <div className="mb-10">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-muted mb-4">
            {strings.host.pageOverline}
          </p>
          <h1 className="font-display font-light text-[clamp(2.8rem,7vw,4.5rem)] leading-[1.05] text-gray-900 mb-4">
            {strings.host.pageTitle}
          </h1>
          <p className="text-muted text-[0.95rem] leading-relaxed mb-4">
            {strings.host.introParagraph1}
          </p>
          <p className="text-muted text-[0.95rem] leading-relaxed">
            {strings.host.introParagraph2}
          </p>
        </div>

        {/* Jitsi / video recommendation box */}
        <div className="flex gap-3 bg-[#EEF2EC] border border-[#4A6044]/10 rounded-2xl px-5 py-4 mb-10">
          {/* Info icon */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#4A6044" strokeWidth="1.6" strokeLinecap="round" className="shrink-0 mt-0.5">
            <circle cx="9" cy="9" r="7" />
            <line x1="9" y1="8" x2="9" y2="13" />
            <circle cx="9" cy="5.5" r="0.5" fill="#4A6044" />
          </svg>
          <p className="text-sm text-[#4A6044] leading-relaxed">
            {strings.host.videoNote}
          </p>
        </div>

        {/* Form — all interactivity handled inside HostForm (Client Component) */}
        <HostForm />

      </div>
    </main>
  )
}
