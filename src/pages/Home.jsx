import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { notifications } from '../data/notifications'
import { syllabus } from '../data/syllabus'
import { exams } from '../data/exams'
import { mindMaps } from '../data/resources'
import { calcStreak } from '../utils/dates'

const slides = [
  { title: 'Study smart for APPSC, SSC and RRB', text: 'Syllabus-wise notes, mock tests and daily current affairs in one place.', btn: 'Explore syllabus', to: '/syllabus', icon: '📚', bg: 'from-blue-800 to-blue-500' },
  { title: 'Practise like it is exam day', text: 'Previous year papers, chapter tests and live mocks with detailed explanations.', btn: 'Start a test', to: '/exams', icon: '✍️', bg: 'from-emerald-800 to-emerald-500' },
  { title: 'Build a streak, earn rewards', text: 'Plan your day, track every test and collect coins for consistent study.', btn: 'Open planner', to: '/planner', icon: '🏆', bg: 'from-amber-700 to-amber-500' },
]

// Planner nunchi streak chaduvutham. Direct ga localStorage chaduvutham (write cheyyam),
// anduke Planner modati sari open chesinappudu sample data alane vastundi.
function readStreak() {
  try {
    const logs = JSON.parse(localStorage.getItem('exampath-logs'))
    return Array.isArray(logs) ? calcStreak(logs) : 0
  } catch {
    return 0
  }
}

// Category prathidi okka colour. (Tailwind full class names undali, join cheyyakudadu)
const CAT_STYLE = {
  'Exam Notifications': 'bg-blue-50 text-blue-800',
  'Admit Cards': 'bg-violet-50 text-violet-800',
  'City Slips': 'bg-amber-50 text-amber-800',
  'Answer Keys': 'bg-cyan-50 text-cyan-800',
  Results: 'bg-emerald-50 text-emerald-800',
}
const CATS = ['All', ...Object.keys(CAT_STYLE)]

export default function Home() {
  const [i, setI] = useState(0)
  const [cat, setCat] = useState('All')
  const [streak] = useState(readStreak)

  useEffect(() => {
    const timer = setInterval(() => setI(p => (p + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const s = slides[i]

  // Cards lo numbers hard-code cheyyam, data nunchi lekkistham (derived state)
  const subjectCount = Object.values(syllabus).reduce((n, list) => n + list.length, 0)
  const testCount = Object.values(exams).reduce((n, list) => n + list.length, 0)

  const quick = [
    { icon: '🔔', title: 'Notifications', text: 'Admit cards, results, answer keys', to: '/notifications', stat: `${notifications.length} updates`, accent: 'border-t-blue-600', tint: 'bg-blue-50' },
    { icon: '🗂️', title: 'Syllabus', text: 'Subject, topic and sub-topic', to: '/syllabus', stat: `${Object.keys(syllabus).length} exams · ${subjectCount} subjects`, accent: 'border-t-violet-600', tint: 'bg-violet-50' },
    { icon: '📝', title: 'Exams', text: 'Past papers, topic tests, live mocks', to: '/exams', stat: `${testCount} tests`, accent: 'border-t-emerald-600', tint: 'bg-emerald-50' },
    { icon: '📰', title: 'Current Updates', text: 'Daily to yearly, plus live news', to: '/updates', stat: 'LIVE', live: true, accent: 'border-t-rose-600', tint: 'bg-rose-50' },
    { icon: '📅', title: 'Study Planner', text: 'Tracker, to-do, streaks and coins', to: '/planner', stat: `🔥 ${streak} day streak`, accent: 'border-t-amber-500', tint: 'bg-amber-50' },
    { icon: '🧠', title: 'Resources', text: 'Mind-map style PDF notes', to: '/resources', stat: `${Object.keys(mindMaps).length} mind maps`, accent: 'border-t-cyan-600', tint: 'bg-cyan-50' },
  ]

  const list = notifications.filter(n => cat === 'All' || n.category === cat).slice(0, 4)

  return (
    <div>
      {/* Hero slideshow */}
      <div className={`relative rounded-2xl text-white p-8 md:p-12 min-h-80 flex items-center justify-between gap-6 bg-linear-to-r ${s.bg}`}>
        <div className="max-w-xl">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">{s.title}</h1>
          <p className="opacity-90 mb-5">{s.text}</p>
          <Link to={s.to} className="inline-block bg-white text-slate-900 font-bold px-5 py-2 rounded-lg">
            {s.btn}
          </Link>
        </div>
        <div className="text-7xl md:text-9xl">{s.icon}</div>

        <div className="absolute bottom-4 left-8 md:left-12 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-3 rounded-full transition-all ${idx === i ? 'w-7 bg-white' : 'w-3 bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* Quick cards: live stats tho */}
      <div className="grid gap-4 mt-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {quick.map(q => (
          <Link
            key={q.to}
            to={q.to}
            className={`group bg-white border border-t-4 ${q.accent} rounded-xl p-4 hover:shadow-lg hover:-translate-y-1 transition`}
          >
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-xl ${q.tint} flex items-center justify-center text-2xl`}>{q.icon}</div>
              <span className="text-slate-300 group-hover:text-blue-700 group-hover:translate-x-1 transition text-xl">→</span>
            </div>
            <h3 className="font-bold mt-3">{q.title}</h3>
            <p className="text-sm text-slate-500">{q.text}</p>
            <span className={`inline-flex items-center gap-1 mt-3 text-xs font-bold px-3 py-1 rounded-full ${q.tint} text-slate-700`}>
              {q.live && <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />}
              {q.stat}
            </span>
          </Link>
        ))}
      </div>

      {/* Latest notifications: filter chips, NEW badge, official link */}
      <div className="flex items-center justify-between mt-8 mb-3">
        <h2 className="text-2xl font-bold">Latest notifications</h2>
        <Link to="/notifications" className="text-sm font-bold text-blue-700 hover:underline">View all →</Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {CATS.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3 py-1 rounded-full border text-xs font-bold ${cat === c ? 'bg-blue-700 border-blue-700 text-white' : 'bg-white text-slate-600'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="bg-white border rounded-xl p-4">
        {list.length === 0 && <p className="text-slate-500">No notifications in this category yet.</p>}
        {list.map((n, idx) => (
          <div key={n.title} className="flex items-center justify-between gap-3 py-3 border-b last:border-0">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {idx === 0 && cat === 'All' && (
                  <span className="text-[10px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded">NEW</span>
                )}
                <b>{n.title}</b>
              </div>
              <p className="text-sm text-slate-500">{n.org} · {n.date}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`hidden sm:inline text-xs font-bold px-3 py-1 rounded-full ${CAT_STYLE[n.category] || 'bg-slate-100 text-slate-700'}`}>
                {n.category}
              </span>
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-700 border border-blue-700 px-3 py-1 rounded-lg hover:bg-blue-700 hover:text-white transition">
                Official
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}