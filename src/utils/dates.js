// Date ni 'YYYY-MM-DD' string ga marchadam (local time lo)
export function toKey(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

// n rojula kritham date key. daysAgo(0) = ivvala
export function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return toKey(d)
}

export function ageLabel(key) {
  const diff = Math.round((new Date(daysAgo(0)) - new Date(key)) / 86400000)
  if (diff <= 0) return 'today'
  return diff === 1 ? '1 day ago' : `${diff} days ago`
}

// Streak = continuous ga ela study chesina rojula count.
// Ivvala inka study cheyyakapothe, ninna varaku unna streak alage untundi.
export function calcStreak(logs) {
  const days = new Set(logs.map(l => l.date))
  let i = days.has(daysAgo(0)) ? 0 : 1
  let streak = 0
  while (days.has(daysAgo(i))) {
    streak++
    i++
  }
  return streak
}
