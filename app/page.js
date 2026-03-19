// ── Home Page ─────────────────────────────────────────────────────────────────
//  Sections:
//    1. Hero      — headline, Arabic subheading, CTA buttons
//    2. Pillars   — three session types with color-coded cards
//    3. Stats row — instructor count, session types, always free
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { strings } from '@/content/strings'
import instructors from '@/data/instructors.json'
import sessions from '@/data/sessions.json'

// ── Pillar card ───────────────────────────────────────────────────────────────
//  Used in the "three pillars" section to display each session type.
//  accent   — Tailwind bg class for the thin top bar (e.g. 'bg-sage')
//  bgColor  — Tailwind bg class for the card background
function PillarCard({ name, description, accent, bgColor }) {
  return (
    <div className={`rounded-2xl p-7 ${bgColor}`}>
      {/* Colour-coded accent bar */}
      <div className={`w-8 h-[3px] rounded-full mb-5 ${accent}`} />
      <h3 className="font-display italic text-[1.35rem] text-gray-900 mb-2">
        {name}
      </h3>
      <p className="text-sm text-muted leading-relaxed">
        {description}
      </p>
    </div>
  )
}

// ── Stat item ─────────────────────────────────────────────────────────────────
function StatItem({ value, label }) {
  return (
    <div className="text-center px-6">
      <p className="font-display font-light text-[clamp(2.4rem,5.5vw,3.8rem)] text-sage leading-none mb-2">
        {value}
      </p>
      <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
        {label}
      </p>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main>

      {/* ── 1. Hero ───────────────────────────────────────────────────── */}
      <section className="relative min-h-[78vh] flex items-center justify-center overflow-hidden bg-background">

        {/* Decorative concentric circles — very faint, purely aesthetic */}
        <div className="absolute top-1/2 left-1/2 w-[440px] h-[440px] rounded-full border border-sage/[0.07] pointer-events-none animate-breathe-slow"  style={{ transform: 'translate(-50%, -50%)' }} />
        <div className="absolute top-1/2 left-1/2 w-[640px] h-[640px] rounded-full border border-sage/[0.04] pointer-events-none animate-breathe-slower" style={{ transform: 'translate(-50%, -50%)' }} />
        <div className="absolute top-1/2 left-1/2 w-[840px] h-[840px] rounded-full border border-sage/[0.02] pointer-events-none" style={{ transform: 'translate(-50%, -50%)' }} />

        {/* Content */}
        <div className="relative max-w-3xl mx-auto px-6 text-center pt-20">

          {/* Overline label */}
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-muted mb-10">
            {strings.hero.label}
          </p>

          {/* Main headline — very large Cormorant Garamond */}
          <h1 className="font-display font-light leading-[1.02] text-[clamp(3rem,9.5vw,6.5rem)] text-gray-900 mb-8">
            {strings.hero.headlineLine1}
            <br />
            {strings.hero.headlineLine2}
          </h1>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-px bg-sage/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-sage/50" />
            <div className="w-10 h-px bg-sage/30" />
          </div>

          {/* English subheading */}
          <p className="text-[1.05rem] text-muted max-w-sm mx-auto mb-3 font-light leading-relaxed">
            {strings.hero.subheading}
          </p>

          {/* Arabic subheading */}
          <p
            className="text-base text-muted/60 mb-12 font-light"
            dir="rtl"
            lang="ar"
          >
            {strings.hero.arabicSubheading}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/sessions"
              className="bg-sage text-white px-9 py-3.5 rounded-full text-sm font-medium hover:bg-sage/90 transition-colors"
            >
              {strings.hero.ctaBrowse}
            </Link>
            <Link
              href="/host"
              className="border border-sage/40 text-sage px-9 py-3.5 rounded-full text-sm font-medium hover:bg-sage-light transition-colors"
            >
              {strings.hero.ctaOffer}
            </Link>
          </div>

        </div>
      </section>

      {/* ── 2. Two category cards (Flow / Stillness) ───────────────────── */}
      <section className="pt-10 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-6">

          {/* Section label */}
          <p className="text-center text-[0.68rem] uppercase tracking-[0.22em] text-muted mb-10">
            {strings.pillars.heading}
          </p>

          {/* Two cards side by side — capped width, centered, balanced */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <PillarCard
              name={strings.pillars.flow.name}
              description={strings.pillars.flow.description}
              accent="bg-sage"
              bgColor="bg-sage-light"
            />
            <PillarCard
              name={strings.pillars.stillness.name}
              description={strings.pillars.stillness.description}
              accent="bg-[#C4A882]"
              bgColor="bg-[#F7EFE4]"
            />
          </div>

        </div>
      </section>

      {/* ── 3. Stats Row ──────────────────────────────────────────────── */}
      <section className="border-t border-b border-black/[0.06] py-16 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid grid-cols-3 divide-x divide-black/[0.06]">
            <StatItem
              value={instructors.length}
              label={strings.stats.instructors}
            />
            <StatItem
              value={new Set(sessions.map((s) => s.type)).size}
              label={strings.stats.sessionTypes}
            />
            <StatItem
              value="∞"
              label={strings.stats.alwaysFree}
            />
          </div>
        </div>
      </section>

    </main>
  )
}
