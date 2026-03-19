// ── Session Detail Page ───────────────────────────────────────────────────────
//  Dynamic route: /sessions/[id]
//  Renders full session info when user clicks a session card.
// ─────────────────────────────────────────────────────────────────────────────

import { notFound } from 'next/navigation'
import sessions from '@/data/sessions.json'
import SessionDetail from '@/components/SessionDetail'

export async function generateStaticParams() {
  return sessions.map((s) => ({ id: s.id }))
}

export default function SessionDetailPage({ params }) {
  const session = sessions.find((s) => s.id === params.id)
  if (!session) notFound()
  return <SessionDetail session={session} />
}
