import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { notifications } from '../data/notifications'

const slides = [
  { title: 'Study smart for APPSC, SSC and RRB', text: 'Syllabus-wise notes, mock tests and daily current affairs in one place.', btn: 'Explore syllabus', to: '/syllabus', icon: '📚', bg: 'from-blue-800 to-blue-500' },
  { title: 'Practise like it is exam day', text: 'Previous year papers, chapter tests and live mocks with detailed explanations.', btn: 'Start a test', to: '/exams', icon: '✍️', bg: 'from-emerald-800 to-emerald-500' },
  { title: 'Build a streak, earn rewards', text: 'Plan your day, track every test and collect coins for consistent study.', btn: 'Open planner', to: '/planner', icon: '🏆', bg: 'from-amber-700 to-amber-500' },
]

const quick = [
  { icon: '🔔', title: 'Notifications', text: 'Admit cards, results, answer keys', to: '/notifications' },
  { icon: '🗂️', title: 'Syllabus', text: 'Subject, topic and sub-topic', to: '/syllabus' },
  { icon: '📝', title: 'Exams', text: 'Past papers, topic tests, live mocks', to: '/exams' },
  { icon: '📰', title: 'Current Updates', text: 'Daily to yearly, plus live news', to: '/updates' },
  { icon: '📅', title: 'Study Planner', text: 'Tracker, to-do, streaks and coins', to: '/planner' },
  { icon: '🧠', title: 'Resources', text: 'Mind-map style PDF notes', to: '/resources' },
]

export default function Home() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setI(p => (p + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const s = slides[i]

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

      {/* Quick links */}
      <div className="grid gap-4 mt-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {quick.map(q => (
          <Link key={q.to} to={q.to} className="bg-white border rounded-xl p-4 hover:border-blue-600 hover:shadow transition">
            <div className="text-3xl">{q.icon}</div>
            <h3 className="font-bold mt-1">{q.title}</h3>
            <p className="text-sm text-slate-500">{q.text}</p>
          </Link>
        ))}
      </div>

      {/* Latest notifications */}
      <h2 className="text-2xl font-bold mt-8 mb-3">Latest notifications</h2>
      <div className="bg-white border rounded-xl p-4">
        {notifications.slice(0, 4).map(n => (
          <div key={n.title} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <b>{n.title}</b>
              <p className="text-sm text-slate-500">{n.org} · {n.date}</p>
            </div>
            <span className="text-xs font-bold bg-blue-50 text-blue-800 px-3 py-1 rounded-full">{n.category}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
