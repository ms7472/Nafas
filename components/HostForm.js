'use client'

// ── HostForm ──────────────────────────────────────────────────────────────────
//  The instructor application form.
//  On submit it POSTs to /api/host which sends an email via Resend.
//  Shows a bilingual success message once the email is sent.
//
//  To change form fields or labels, edit /content/strings.js — no code changes needed.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { strings } from '@/content/strings'

// Shared input / select / textarea style
const inputClass =
  'w-full border border-black/[0.1] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#4A6044]/50 transition-colors placeholder:text-muted/40'

// Small reusable label
function Label({ children, required }) {
  return (
    <label className="block text-[0.68rem] uppercase tracking-[0.18em] text-muted mb-2">
      {children}
      {required && <span className="text-[#4A6044] ml-0.5">*</span>}
    </label>
  )
}

// ── Main form component ───────────────────────────────────────────────────────
export default function HostForm() {
  // One state object holds every field value. sessionTypes is array for Flow/Stillness checkboxes.
  const [form, setForm] = useState({
    firstName:     '',
    lastName:      '',
    email:         '',
    sessionTypes:  [], // ['Flow'] or ['Stillness'] or both
    sessionLanguages: [], // ['Arabic', 'English', 'Arabic & English']
    duration:      '',
    frequency:     '',
    preferredDays: [],
    preferredTime: '',
    videoLink:     '',
    bio:           '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error,   setError]   = useState('')

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const toggleSessionType = (value) => {
    setForm((prev) => {
      const next = prev.sessionTypes.includes(value)
        ? prev.sessionTypes.filter((t) => t !== value)
        : [...prev.sessionTypes, value]
      return { ...prev, sessionTypes: next }
    })
  }

  const toggleSessionLanguage = (value) => {
    setForm((prev) => {
      const next = prev.sessionLanguages.includes(value)
        ? prev.sessionLanguages.filter((t) => t !== value)
        : [...prev.sessionLanguages, value]
      return { ...prev, sessionLanguages: next }
    })
  }

  const togglePreferredDay = (value) => {
    setForm((prev) => {
      const next = prev.preferredDays.includes(value)
        ? prev.preferredDays.filter((d) => d !== value)
        : [...prev.preferredDays, value]
      return { ...prev, preferredDays: next }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.sessionTypes.length === 0) {
      setError('Please select at least one session type.')
      return
    }
    if (form.sessionLanguages.length === 0) {
      setError('Please select at least one session language.')
      return
    }
    setLoading(true)
    setError('')

    const payload = {
      ...form,
      sessionType: form.sessionTypes.join(', '),
    }
    delete payload.sessionTypes

    try {
      const res = await fetch('/api/host', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      })

      if (!res.ok) throw new Error('Failed')
      setSuccess(true)
    } catch {
      setError(strings.host.errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // ── Success screen ──────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="text-center py-16">
        {/* Checkmark */}
        <div className="w-16 h-16 rounded-full bg-[#EEF2EC] flex items-center justify-center mx-auto mb-7">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#4A6044" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="5,14 11,20 23,8" />
          </svg>
        </div>

        {/* English message */}
        <h2 className="font-display font-light text-[2.2rem] text-gray-900 mb-3">
          {strings.host.successTitle}
        </h2>
        <p className="text-muted mb-3 text-[0.95rem]">
          {strings.host.successBody}
        </p>

        {/* Arabic message */}
        <p
          className="font-display italic text-xl text-muted/70"
          dir="rtl"
          lang="ar"
        >
          {strings.host.successArabic}
        </p>
      </div>
    )
  }

  // ── Form ────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">

      {/* ── Personal details ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>{strings.host.form.firstName}</Label>
          <input
            type="text"
            required
            className={inputClass}
            value={form.firstName}
            onChange={set('firstName')}
          />
        </div>
        <div>
          <Label required>{strings.host.form.lastName}</Label>
          <input
            type="text"
            required
            className={inputClass}
            value={form.lastName}
            onChange={set('lastName')}
          />
        </div>
      </div>

      <div>
        <Label required>{strings.host.form.email}</Label>
        <input
          type="email"
          required
          className={inputClass}
          value={form.email}
          onChange={set('email')}
        />
      </div>

      {/* Thin divider between sections */}
      <hr className="border-black/[0.06]" />

      {/* ── Session details ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Label required>{strings.host.form.sessionType}</Label>
          <div className="flex flex-col gap-3 mt-2">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.sessionTypes.includes('Flow')}
                onChange={() => toggleSessionType('Flow')}
                className="mt-1 w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
              />
              <span className="flex flex-col">
                <span className="text-sm text-gray-900 group-hover:text-[#4A6044] transition-colors">
                  {strings.host.form.sessionTypeFlow}
                </span>
                <span className="text-xs text-muted mt-0.5">
                  {strings.host.form.sessionTypeFlowDesc}
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.sessionTypes.includes('Stillness')}
                onChange={() => toggleSessionType('Stillness')}
                className="mt-1 w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
              />
              <span className="flex flex-col">
                <span className="text-sm text-gray-900 group-hover:text-[#4A6044] transition-colors">
                  {strings.host.form.sessionTypeStillness}
                </span>
                <span className="text-xs text-muted mt-0.5">
                  {strings.host.form.sessionTypeStillnessDesc}
                </span>
              </span>
            </label>
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label required>{strings.host.form.sessionLanguage}</Label>
          <p className="text-xs text-muted mb-2">
            {strings.host.form.sessionLanguageNote}
          </p>
          <div className="flex flex-col gap-2">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.sessionLanguages.includes('Arabic')}
                onChange={() => toggleSessionLanguage('Arabic')}
                className="mt-1 w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
              />
              <span className="text-sm text-gray-900 group-hover:text-[#4A6044] transition-colors">
                {strings.host.form.sessionLanguageArabic}
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.sessionLanguages.includes('English')}
                onChange={() => toggleSessionLanguage('English')}
                className="mt-1 w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
              />
              <span className="text-sm text-gray-900 group-hover:text-[#4A6044] transition-colors">
                {strings.host.form.sessionLanguageEnglish}
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.sessionLanguages.includes('Arabic & English')}
                onChange={() => toggleSessionLanguage('Arabic & English')}
                className="mt-1 w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
              />
              <span className="text-sm text-gray-900 group-hover:text-[#4A6044] transition-colors">
                {strings.host.form.sessionLanguageBoth}
              </span>
            </label>
          </div>
        </div>
        <div>
          <Label required>{strings.host.form.duration}</Label>
          <select
            required
            className={inputClass}
            value={form.duration}
            onChange={set('duration')}
          >
            <option value="">Select…</option>
            <option value="30">30 min</option>
            <option value="45">45 min</option>
            <option value="60">60 min</option>
          </select>
        </div>
        <div>
          <Label required>{strings.host.form.frequency}</Label>
          <select
            required
            className={inputClass}
            value={form.frequency}
            onChange={set('frequency')}
          >
            <option value="">Select…</option>
            <option>{strings.host.form.frequencyOnce}</option>
            <option>{strings.host.form.frequencyWeekly}</option>
            <option>{strings.host.form.frequencyBiWeekly}</option>
            <option>{strings.host.form.frequencyMonthly}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>{strings.host.form.preferredDay}</Label>
          <div className="flex flex-col gap-1.5 mt-1">
            {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day) => (
              <label key={day} className="flex items-center gap-2 text-sm text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.preferredDays.includes(day)}
                  onChange={() => togglePreferredDay(day)}
                  className="w-4 h-4 rounded border-black/[0.2] text-[#4A6044] focus:ring-[#4A6044]/40"
                />
                <span>{day}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <Label required>{strings.host.form.preferredTime}</Label>
          <select
            required
            className={inputClass}
            value={form.preferredTime}
            onChange={set('preferredTime')}
          >
            <option value="">Select…</option>
            <option>{strings.host.form.timeMorning}</option>
            <option>{strings.host.form.timeAfternoon}</option>
            <option>{strings.host.form.timeEvening}</option>
          </select>
          <p className="text-xs text-muted mt-2">
            {strings.host.form.preferredTimeNote}
          </p>
        </div>
      </div>

      <hr className="border-black/[0.06]" />

      {/* ── Video link (optional) ──────────────────────────────────────── */}
      <div>
        <Label>{strings.host.form.videoLink}</Label>
        <input
          type="url"
          className={inputClass}
          placeholder={strings.host.form.videoPlaceholder}
          value={form.videoLink}
          onChange={set('videoLink')}
        />
      </div>

      {/* ── Bio ────────────────────────────────────────────────────────── */}
      <div>
        <Label required>{strings.host.form.bio}</Label>
        <textarea
          required
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder={strings.host.form.bioPlaceholder}
          value={form.bio}
          onChange={set('bio')}
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-500 -mt-2">{error}</p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#4A6044] text-white py-4 rounded-full text-sm font-medium hover:bg-[#4A6044]/90 disabled:opacity-50 transition-colors mt-1"
      >
        {loading ? strings.host.loadingButton : strings.host.submitButton}
      </button>

    </form>
  )
}
