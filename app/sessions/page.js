// ── Sessions Page ─────────────────────────────────────────────────────────────
//  Server Component — reads sessions.json and passes data to SessionsGrid.
//  All the interactive parts (filters, RSVP modal) live in SessionsGrid.
// ─────────────────────────────────────────────────────────────────────────────

import { strings } from '@/content/strings'
import sessions from '@/data/sessions.json'
import SessionsGrid from '@/components/SessionsGrid'

export const metadata = {
  title: 'Sessions — Nafas',
  description: 'Browse free online yoga, breathwork, and meditation sessions.',
}

export default function SessionsPage() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Page header */}
        <div className="mb-14">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-muted mb-4">
            {strings.sessions.pageOverline}
          </p>
          <h1 className="font-display font-light text-[clamp(2.8rem,7vw,5rem)] leading-[1.05] text-gray-900">
            {strings.sessions.pageTitle}
          </h1>
        </div>

        {/* Filter bar + cards (client component) */}
        <SessionsGrid sessions={sessions} />

      </div>
    </main>
  )
}
