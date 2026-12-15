import { useState } from 'react'
import { notifications } from '../data/notifications'

const CATS = ['All', 'Exam Notifications', 'Admit Cards', 'City Slips', 'Answer Keys', 'Results']

export default function Notifications() {
  const [cat, setCat] = useState('All')
  const list = notifications.filter(n => cat === 'All' || n.category === cat)

  return (
    <section>
      <h2 className="text-2xl font-bold">Notifications</h2>
      <div className="flex flex-wrap gap-2 my-4">
        {CATS.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full border text-sm font-bold ${
              cat === c ? 'bg-blue-700 text-white' : 'bg-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="bg-white border rounded-xl p-4">
        {list.length === 0 && <p>No notifications in this category yet.</p>}
        {list.map(n => (
          <div key={n.title} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <span className="text-xs font-bold bg-blue-50 text-blue-800 px-2 py-1 rounded-full">{n.category}</span>
              <b className="ml-2">{n.title}</b>
              <p className="text-sm text-slate-500">{n.org} · {n.date}</p>
            </div>
            <a href={n.url} target="_blank" rel="noopener noreferrer"
               className="bg-blue-700 text-white text-sm font-bold px-3 py-2 rounded-lg">
              Official site
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}