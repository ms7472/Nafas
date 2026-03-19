'use client'

// ── SessionsGrid ──────────────────────────────────────────────────────────────
//  Renders the filter bar, session cards, and RSVP modal.
//  This is a Client Component because it manages interactive state:
//  the active filter and the RSVP modal.
//
//  Sessions need "recurrence" (e.g. "Every Monday") and "nextSession" (e.g. "Mon Mar 24 · 7:30 AM").
//  See /data/sessions.json.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import Link from 'next/link'
import { strings } from '@/content/strings'

// ── Visual config for each session type ──────────────────────────────────────
// Flow = sage green; Stillness = warm sand. Edit Tailwind classes here.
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

// ── Small inline SVG icons — no icon library needed ───────────────────────────
function CalendarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-40">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <line x1="2" y1="7" x2="14" y2="7" />
      <line x1="6" y1="1" x2="6" y2="5" />
      <line x1="10" y1="1" x2="10" y2="5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 opacity-40">
      <circle cx="8" cy="8" r="6" />
      <polyline points="8,4.5 8,8 10.5,10" />
    </svg>
  )
}

// ── Individual session card ───────────────────────────────────────────────────
function SessionCard({ session, onRsvp }) {
  const type      = typeConfig[session.type]
  const remaining = session.spotsTotal - session.spotsTaken
  const pct       = (session.spotsTaken / session.spotsTotal) * 100
  const scarce    = remaining <= 5

  return (
    <Link href={`/sessions/${session.id}`} className="block h-full">
    <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-white flex flex-col h-full cursor-pointer hover:border-[#4A6044]/20 transition-colors">

      {/* Colour-coded top accent bar */}
      <div className={`h-1 w-full ${type.bar}`} />

      <div className="p-6 flex flex-col flex-1 min-h-0">

        {/* Top section — badges, title, day/time, description */}
        <div className="flex flex-col gap-4 flex-1 min-h-0">
          {/* Type badge + Free badge */}
          <div className="flex items-center justify-between">
            <span className={`text-[0.7rem] font-medium px-3 py-1 rounded-full ${type.badge}`}>
              {type.label}
            </span>
            <span className="text-[0.7rem] font-medium px-3 py-1 rounded-full bg-[#EEF2EC] text-[#4A6044]">
              {strings.sessions.freeBadge}
            </span>
          </div>

          {/* Title */}
          <div className="mb-1">
            <h3 className="font-display italic text-[1.2rem] leading-snug text-gray-900 mb-1.5">
              {session.title}
            </h3>
          </div>

          {/* Recurrence + next session — clean two-line date display */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs text-muted">
              <CalendarIcon />
              <span>{session.recurrence || session.day}</span>
            </div>
            {session.nextSession && (
              <div className="flex items-center gap-2 text-sm">
                <ClockIcon />
                <span className="text-gray-900 font-medium">
                  {strings.sessions.nextSession}: {session.nextSession} {strings.sessions.timeSuffix}
                </span>
              </div>
            )}
          </div>

          {/* Two-sentence description — flex-1 expands to fill space */}
          <p className="text-sm text-muted leading-relaxed flex-1 min-h-0">
            {session.description}
          </p>
        </div>

        {/* Bottom section — progress bar, note, instructor, buttons (pushed to same vertical position on every card) */}
        <div className="mt-auto flex flex-col gap-4 pt-4">
          {/* Spots progress bar — colored to match card accent */}
          <div>
            <div className="h-[3px] rounded-full bg-black/[0.06] overflow-hidden mb-2">
              <div
                className={`h-full rounded-full transition-all ${type.progressBar}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className={`text-xs ${scarce ? 'text-amber-600 font-medium' : 'text-muted'}`}>
              {remaining} {strings.sessions.spotsRemaining}
            </p>
          </div>

        {/* Instructor block + language badge */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-black/[0.04]">
            <div className="w-9 h-9 rounded-full bg-[#4A6044] flex items-center justify-center text-xs font-medium text-white shrink-0">
              {session.instructorInitials}
            </div>
          <div className="flex flex-col min-w-0">
              <span className="text-sm text-gray-900">
                {session.instructor}
              </span>
              <span className="text-xs text-muted leading-snug line-clamp-3">
                {session.instructorBio}
              </span>
            </div>
          {session.language && (
            <span className="ml-2 px-3 py-1 rounded-full bg-[#EEF2EC] text-[0.65rem] uppercase tracking-[0.16em] text-[#4A6044] shrink-0">
              {session.language}
            </span>
          )}
          </div>

          {/* Action buttons — stop propagation so card click doesn't navigate */}
          <div className="flex gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={(e) => { e.stopPropagation(); onRsvp(session) }}
              className="flex-1 border border-[#4A6044]/25 text-[#4A6044] px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#EEF2EC] transition-colors"
            >
              {strings.sessions.rsvpButton}
            </button>
            <a
              href={session.jitsiUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 bg-[#4A6044] text-white px-4 py-2.5 rounded-full text-sm font-medium text-center hover:bg-[#4A6044]/90 transition-colors"
            >
              {strings.sessions.joinButton} →
            </a>
          </div>
        </div>

      </div>
    </div>
    </Link>
  )
}

// ── RSVP modal ────────────────────────────────────────────────────────────────
function RsvpModal({ session, onClose }) {
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // RSVPs are visual-only for now — no backend yet
    setSuccess(true)
  }

  const inputClass = "w-full border border-black/[0.1] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4A6044]/40 transition-colors bg-white"

  return (
    // Backdrop — clicking outside the card closes the modal
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-[#FDFCFA] rounded-2xl shadow-xl w-full max-w-md p-8 relative">

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-muted/30 hover:text-muted transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="3"  y1="3"  x2="15" y2="15" />
            <line x1="15" y1="3"  x2="3"  y2="15" />
          </svg>
        </button>

        {success ? (
          // ── Success state ────────────────────────────────────────────────
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-[#EEF2EC] flex items-center justify-center mx-auto mb-5">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#4A6044" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4,11 9,16 18,6" />
              </svg>
            </div>
            <h3 className="font-display italic text-[1.8rem] text-gray-900 mb-2">
              {strings.sessions.rsvpSuccessTitle}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {strings.sessions.rsvpSuccessBody.replace('{email}', email)}
            </p>
            <button
              onClick={onClose}
              className="mt-6 text-xs uppercase tracking-[0.15em] text-muted/50 hover:text-[#4A6044] transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          // ── Form state ───────────────────────────────────────────────────
          <>
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-muted mb-1">
              {strings.sessions.rsvpModalLabel}
            </p>
            <h3 className="font-display italic text-[1.35rem] leading-snug text-gray-900 mb-6 pr-6">
              {session.title}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-muted mb-2">
                  {strings.sessions.rsvpNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[0.68rem] uppercase tracking-[0.15em] text-muted mb-2">
                  {strings.sessions.rsvpEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#4A6044] text-white py-3 rounded-full text-sm font-medium hover:bg-[#4A6044]/90 transition-colors mt-2"
              >
                {strings.sessions.rsvpSubmitButton}
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function SessionsGrid({ sessions }) {
  const [typeFilter,      setTypeFilter]      = useState('all')
  const [languageFilter,  setLanguageFilter]  = useState('all')
  const [rsvpSession, setRsvpSession] = useState(null)

  const list = Array.isArray(sessions) ? sessions : []

  // Combined filters: type + language. Normalize language so mixed / missing match both filters.
  const filtered = list.filter((s) => {
    const matchesType = typeFilter === 'all' ? true : s.type === typeFilter
    const lang = (s.language || 'Arabic + English').trim()
    let matchesLanguage = true
    if (languageFilter === 'arabic') {
      matchesLanguage = lang === 'Arabic' || lang === 'Arabic + English'
    } else if (languageFilter === 'english') {
      matchesLanguage = lang === 'English' || lang === 'Arabic + English'
    }
    return matchesType && matchesLanguage
  })

  return (
    <>
      {/* Filter bar — two groups: Type + Language */}
      <div className="flex flex-wrap items-center gap-3 mb-10">
        <span className="text-[0.7rem] uppercase tracking-[0.24em] text-muted/80 mr-1">
          Type
        </span>
        {[
          { key: 'all',  label: strings.sessions.filterAll },
          { key: 'flow', label: strings.sessions.filterFlow },
          { key: 'stillness', label: strings.sessions.filterStillness },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTypeFilter(key)}
            className={`px-5 py-2 rounded-full text-sm transition-colors ${
              typeFilter === key
                ? 'bg-[#4A6044] text-white'
                : 'border border-black/[0.1] text-muted hover:border-[#4A6044]/40 hover:text-[#4A6044]'
            }`}
          >
            {label}
          </button>
        ))}

        <span className="ml-4 text-[0.7rem] uppercase tracking-[0.24em] text-muted/80 mr-1">
          Language
        </span>
        {[
          { key: 'all',     label: strings.sessions.languageAll },
          { key: 'arabic',  label: strings.sessions.languageArabic },
          { key: 'english', label: strings.sessions.languageEnglish },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setLanguageFilter(key)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              languageFilter === key
                ? 'bg-[#4A6044] text-white'
                : 'border border-black/[0.1] text-muted hover:border-[#4A6044]/40 hover:text-[#4A6044]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Session cards grid — or empty state when no sessions match filters */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onRsvp={(s) => setRsvpSession(s)}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="font-display italic text-[1.25rem] text-muted mb-2">
            {strings.sessions.emptyStateTitle}
          </p>
          <p className="text-sm text-muted/80">
            {strings.sessions.emptyStateHint}
          </p>
        </div>
      )}

      {/* RSVP modal — only rendered when a session is selected */}
      {rsvpSession && (
        <RsvpModal
          session={rsvpSession}
          onClose={() => setRsvpSession(null)}
        />
      )}
    </>
  )
}
