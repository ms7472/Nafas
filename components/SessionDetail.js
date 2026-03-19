'use client'

// ── Session Detail ────────────────────────────────────────────────────────────
//  Full session page with instructor, description, what to expect,
//  upcoming dates with RSVP, and sticky Join button.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import Link from 'next/link'
import { strings } from '@/content/strings'

const typeConfig = {
  flow: {
    bar:         'bg-[#4A6044]',
    progressBar: 'bg-[#4A6044]',
    badge:       'bg-[#EEF2EC] text-[#4A6044]',
    label:       'Flow',
  },
  stillness: {
    bar:         'bg-[#C4A882]',
    progressBar: 'bg-[#C4A882]',
    badge:       'bg-[#F7EFE4] text-[#8A6D45]',
    label:       'Stillness',
  },
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-50">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <line x1="2" y1="7" x2="14" y2="7" />
      <line x1="6" y1="1" x2="6" y2="5" />
      <line x1="10" y1="1" x2="10" y2="5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 opacity-50">
      <circle cx="8" cy="8" r="6" />
      <polyline points="8,4.5 8,8 10.5,10" />
    </svg>
  )
}

function RsvpModal({ session, dateLabel, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(true)
  }

  const inputClass = "w-full border border-black/[0.1] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4A6044]/40 transition-colors bg-white"

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-[#FDFCFA] rounded-2xl shadow-xl w-full max-w-md p-8 relative">
        <button onClick={onClose} aria-label="Close" className="absolute top-5 right-5 text-muted/30 hover:text-muted transition-colors">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="3" y1="3" x2="15" y2="15" />
            <line x1="15" y1="3" x2="3" y2="15" />
          </svg>
        </button>
        {success ? (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-[#EEF2EC] flex items-center justify-center mx-auto mb-5">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#4A6044" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4,11 9,16 18,6" />
              </svg>
            </div>
            <h3 className="font-display italic text-[1.8rem] text-gray-900 mb-2">{strings.sessions.rsvpSuccessTitle}</h3>
            <p className="text-sm text-muted leading-relaxed">{strings.sessions.rsvpSuccessBody.replace('{email}', email)}</p>
            <button onClick={onClose} className="mt-6 text-xs uppercase tracking-[0.15em] text-muted/50 hover:text-[#4A6044] transition-colors">Close</button>
          </div>
        ) : (
          <>
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-muted mb-1">{strings.sessions.rsvpModalLabel}</p>
            <h3 className="font-display italic text-[1.35rem] leading-snug text-gray-900 mb-1">{session.title}</h3>
            <p className="text-sm text-muted mb-6">{dateLabel}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-muted mb-2">{strings.sessions.rsvpNameLabel}</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-muted mb-2">{strings.sessions.rsvpEmailLabel}</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className={inputClass} />
              </div>
              <button type="submit" className="w-full bg-[#4A6044] text-white py-3 rounded-full text-sm font-medium hover:bg-[#4A6044]/90 transition-colors mt-2">
                {strings.sessions.rsvpSubmitButton}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default function SessionDetail({ session }) {
  const [rsvpDate, setRsvpDate] = useState(null)
  const type = typeConfig[session.type]
  const remaining = session.spotsTotal - session.spotsTaken
  const pct = (session.spotsTaken / session.spotsTotal) * 100
  const scarce = remaining <= 5
  const upcomingDates = session.upcomingDates || []

  return (
    <main className="min-h-screen bg-background pt-28 pb-32 md:pb-24">
      <div className="max-w-2xl mx-auto px-6">

        {/* Back link */}
        <Link
          href="/sessions"
          className="inline-block text-sm text-muted hover:text-[#4A6044] transition-colors mb-10"
        >
          {strings.sessions.backToSessions}
        </Link>

        {/* Accent bar */}
        <div className={`h-1 w-24 rounded-full mb-8 ${type.bar}`} />

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className={`text-[0.7rem] font-medium px-3 py-1 rounded-full ${type.badge}`}>
            {type.label}
          </span>
          <span className="text-[0.7rem] font-medium px-3 py-1 rounded-full bg-[#EEF2EC] text-[#4A6044]">
            {strings.sessions.freeBadge}
          </span>
          {session.language && (
            <span className="text-[0.7rem] font-medium px-3 py-1 rounded-full bg-[#EEF2EC] text-[#4A6044]">
              {session.language}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="font-display font-light italic text-[clamp(2rem,5vw,3rem)] leading-[1.15] text-gray-900 mb-10">
          {session.title}
        </h1>

        {/* Instructor */}
        <section className="mb-12">
          <div className="flex gap-4">
            <div className="w-14 h-14 rounded-full bg-[#4A6044] flex items-center justify-center text-base font-medium text-white shrink-0">
              {session.instructorInitials}
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900">{session.instructor}</p>
              {session.instructorSpecialty && (
                <p className="text-sm text-muted mb-2">{session.instructorSpecialty}</p>
              )}
              <p className="text-sm text-muted leading-relaxed">{session.instructorBio}</p>
            </div>
          </div>
        </section>

        {/* Full description */}
        <section className="mb-12">
          <p className="text-base text-muted leading-relaxed">
            {session.fullDescription || session.description}
          </p>
        </section>

        {/* Recurrence & timezone */}
        <section className="mb-12 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-muted">
            <CalendarIcon />
            <span>{session.recurrence}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <ClockIcon />
            <span>{session.time} · {session.timezone} · {session.duration} {strings.sessions.durationUnit}</span>
          </div>
        </section>

        {/* What to expect */}
        {session.whatToExpect && session.whatToExpect.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display italic text-xl text-gray-900 mb-4">{strings.sessions.whatToExpect}</h2>
            <ul className="space-y-3">
              {session.whatToExpect.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="text-[#4A6044] mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Spots remaining */}
        <section className="mb-12">
          <div className="h-[4px] rounded-full bg-black/[0.06] overflow-hidden mb-2">
            <div className={`h-full rounded-full transition-all ${type.progressBar}`} style={{ width: `${pct}%` }} />
          </div>
          <p className={`text-sm ${scarce ? 'text-amber-600 font-medium' : 'text-muted'}`}>
            {remaining} {strings.sessions.spotsRemaining}
          </p>
        </section>

        {/* Upcoming dates */}
        {upcomingDates.length > 0 && (
          <section className="mb-16">
            <h2 className="font-display italic text-xl text-gray-900 mb-6">{strings.sessions.upcomingDates}</h2>
            <ul className="space-y-4">
              {upcomingDates.map((dateStr, i) => (
                <li key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3 border-b border-black/[0.06] last:border-0">
                  <span className="text-sm text-gray-900 font-medium">{dateStr}</span>
                  <button
                    onClick={() => setRsvpDate(dateStr)}
                    className="self-start sm:self-center border border-[#4A6044]/25 text-[#4A6044] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#EEF2EC] transition-colors shrink-0"
                  >
                    {strings.sessions.rsvpButton}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

      </div>

      {/* Sticky Join button — mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-sm border-t border-black/[0.06] md:hidden z-40">
        <a
          href={session.jitsiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-[#4A6044] text-white py-4 rounded-full text-center font-medium hover:bg-[#4A6044]/90 transition-colors"
        >
          {strings.sessions.joinButton} →
        </a>
      </div>

      {/* Join button — desktop (inline, not sticky) */}
      <div className="hidden md:block max-w-2xl mx-auto px-6 pb-12">
        <a
          href={session.jitsiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full sm:w-auto bg-[#4A6044] text-white px-12 py-4 rounded-full text-center font-medium hover:bg-[#4A6044]/90 transition-colors"
        >
          {strings.sessions.joinButton} →
        </a>
      </div>

      {/* RSVP modal */}
      {rsvpDate && (
        <RsvpModal
          session={session}
          dateLabel={rsvpDate}
          onClose={() => setRsvpDate(null)}
        />
      )}
    </main>
  )
}
