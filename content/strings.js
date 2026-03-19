// ─────────────────────────────────────────────────────────────────────────────
//  NAFAS — UI STRINGS
//
//  All visible text on the site lives in this file.
//  To update any copy — headlines, labels, buttons, messages — edit here.
//  No need to touch any component files.
//
//  Arabic translations can be added as a second set of strings in a
//  future update when the bilingual toggle is built.
// ─────────────────────────────────────────────────────────────────────────────

export const strings = {

  // ── Browser tab metadata ──────────────────────────────────────────────────
  meta: {
    title:       'Nafas — Free Community Wellness',
    description: 'Free online flow and stillness sessions — yoga, breathwork, meditation — led by volunteer instructors from around the world. Sessions for Lebanon.',
  },

  // ── Navigation bar ────────────────────────────────────────────────────────
  nav: {
    logo:        'nafas',
    sessions:    'Sessions',
    instructors: 'Instructors',
    host:        'Teach with us',
  },

  // ── Home page — Hero ──────────────────────────────────────────────────────
  hero: {
    label:            'Community Wellness · Lebanon',
    headlineLine1:    'Breathe. Move.',
    headlineLine2:    'Rest. Together.',
    subheading:       'Free online yoga, breathwork, and meditation — led by volunteer instructors from around the world, for anyone in Lebanon.',
    arabicSubheading: 'جلسات مجانية للتأمل، اليوغا، وتمارين التنفس',
    ctaBrowse:        'Browse sessions',
    ctaOffer:         'Offer a session',
  },

  // ── Home page — Two category pillars (Flow / Stillness) ───────────────────
  pillars: {
    heading: 'Two ways to come home to yourself',
    flow: {
      name:        'Flow',
      description: 'Yoga, stretching, and gentle movement to wake up the body and build presence.',
    },
    stillness: {
      name:        'Stillness',
      description: 'Breathwork, meditation, and guided relaxation to quiet the mind and restore calm.',
    },
  },

  // ── Home page — Stats row ─────────────────────────────────────────────────
  stats: {
    instructors:  'Active instructors',
    sessionTypes: 'Session types',
    alwaysFree:   'Always free',
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    arabic:  'نفس',
    mission: 'A free community wellness space for Lebanon — volunteer teachers from around the world.',
  },

  // ── Sessions page ─────────────────────────────────────────────────────────
  sessions: {
    pageTitle:        'Sessions',
    pageOverline:     'Free · Online · Lebanon',
    filterAll:        'All',
    filterFlow:       'Flow',
    filterStillness:  'Stillness',
    freeBadge:        'Free',
    joinButton:       'Join session',
    durationUnit:     'min',
    timeSuffix:       'Beirut time',
    spotsRemaining:   'spots remaining',
    languageAll:      'All languages',
    languageArabic:   'Arabic',
    languageEnglish:  'English',
    languageBadgeLabel: 'Language',
    emptyStateTitle:   'No sessions match',
    emptyStateHint:    'Try changing the type or language filters above.',

    nextSession:      'Next',
    backToSessions:   '← Back to sessions',
    whatToExpect:     'What to expect',
    upcomingDates:    'Upcoming dates',
    // RSVP modal
    rsvpButton:       'RSVP',
    rsvpModalLabel:   'Reserve your spot',
    rsvpNameLabel:    'Your name',
    rsvpEmailLabel:   'Email address',
    rsvpSubmitButton: 'Save my spot',
    rsvpSuccessTitle: "You're in!",
    // RSVP is visual-only for now — no backend, no emails sent
    rsvpSuccessBody:  "Your spot is reserved. Use the Join button above when it's time.",
  },

  // ── Instructors page ──────────────────────────────────────────────────────
  instructors: {
    pageTitle:           'Instructors',
    sessionsPerWeekUnit: 'sessions / week',
  },

  // ── Host a Session page (instructor application / vetting) ───────────────────
  host: {
    pageTitle:    'Teach with Nafas',
    pageOverline: 'Join as an instructor',
    introParagraph1: "You can teach from anywhere — our sessions are for people in Lebanon, but we welcome volunteer instructors from wherever you are. Whether you teach yoga, lead breathwork, or guide meditation, your practice can offer real relief to people who need it.",
    introParagraph2: "We personally review every application to make sure Nafas remains a safe, welcoming space. If it's a good fit, we'll be in touch within a few days.",

    // Shown in a green info box above the form
    videoNote:    "Don't have a video link? We recommend Jitsi Meet — free, browser-based, no account needed for your participants.",

    submitButton:  'Submit application',
    loadingButton: 'Sending…',
    successTitle:  'Application received',
    successBody:   "Your application is in — thank you. We review every submission personally and will be in touch within 2-3 days if it's a good fit.",
    successArabic: 'شكراً — سنتواصل معك قريباً.',
    errorMessage:  'Something went wrong. Please try again or email us directly.',

    form: {
      firstName:        'First name',
      lastName:         'Last name',
      email:            'Email address',
      sessionType:      'Session type',
      sessionTypeFlow:       'Flow',
      sessionTypeFlowDesc:   'Movement-based sessions (yoga, stretching, gentle movement)',
      sessionTypeStillness:  'Stillness',
      sessionTypeStillnessDesc: 'Breathing, meditation & guided relaxation',
      sessionLanguage:       'Session language',
      sessionLanguageNote:   'Participants will see this on your session listing so they know what to expect.',
      sessionLanguageArabic: 'Arabic',
      sessionLanguageEnglish: 'English',
      sessionLanguageBoth:   'Arabic & English',
      duration:         'Duration',
      frequency:        'Frequency',
      frequencyOnce:    'Once',
      frequencyWeekly:  'Weekly',
      frequencyBiWeekly:'Bi-weekly',
      frequencyMonthly: 'Monthly',
      preferredDay:     'Preferred day',
      preferredTime:    'Preferred time',
      videoLink:        'Video link (optional)',
      videoPlaceholder: 'https://meet.jit.si/your-room  or  https://zoom.us/j/...',
      bio:              'Short bio',
      bioPlaceholder:   'Tell participants a little about your background and what your sessions feel like.',
      timeMorning:      'Morning (7:00–11:00 AM Beirut)',
      timeAfternoon:    'Afternoon (12:00–4:00 PM Beirut)',
      timeEvening:      'Evening (5:00–9:00 PM Beirut)',
      preferredTimeNote: "All times are in Beirut time (GMT+3). We'll confirm your exact session time by email.",
    },
  },

}
