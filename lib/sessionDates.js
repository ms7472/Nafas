// ── Session date utilities ───────────────────────────────────────────────────
//  Computes upcoming occurrence dates for recurring sessions.
//  daysOfWeek: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
// ─────────────────────────────────────────────────────────────────────────────

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * Returns the next N occurrence dates for a session.
 * @param {Object} session - Session with daysOfWeek (array 0-6) and optionally time
 * @param {number} count - Max number of dates to return (default 6)
 * @returns {Array<{date: Date, label: string}>} Sorted array of { date, label }
 */
export function getUpcomingDates(session, count = 6) {
  const days = session.daysOfWeek ?? [0, 1, 2, 3, 4, 5, 6]
  const results = []
  const start = new Date()
  start.setHours(0, 0, 0, 0)

  // Look ahead up to 8 weeks to find enough occurrences
  for (let i = 0; i < 56 && results.length < count; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    if (days.includes(d.getDay())) {
      results.push({
        date: d,
        label: `${DAY_NAMES[d.getDay()]} ${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`,
      })
    }
  }
  return results
}
