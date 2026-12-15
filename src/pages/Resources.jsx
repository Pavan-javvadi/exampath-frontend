import { useState } from 'react'
import Tabs from '../components/Tabs'
import { mindMaps } from '../data/resources'

const COLORS = ['#2347d1', '#13875a', '#c27a00', '#b02e7a']

// Data nunchi SVG mind map ni code tho draw chestunnam
function MindMap({ title, branches }) {
  const H = branches.length * 100 + 20
  const mid = H / 2

  return (
    <svg viewBox={`0 0 760 ${H}`} role="img" aria-label={`Mind map of ${title}`} className="w-full h-auto max-h-[560px] text-slate-800">
      <rect x="8" y={mid - 28} width="150" height="56" rx="28" fill="#14203b" />
      <text x="83" y={mid + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">
        {title.length > 16 ? title.split(' ')[0] : title}
      </text>

      {branches.map((b, i) => {
        const y = 60 + i * 100
        const c = COLORS[i % COLORS.length]
        return (
          <g key={b.name}>
            <path d={`M158 ${mid}C230 ${mid} 230 ${y} 290 ${y}`} stroke={c} strokeWidth="3" fill="none" />
            <rect x="290" y={y - 20} width="170" height="40" rx="20" fill={c} />
            <text x="375" y={y + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{b.name}</text>

            {b.leaves.map((leaf, j) => {
              const ly = y - 24 + j * 48
              return (
                <g key={leaf}>
                  <path d={`M460 ${y}C500 ${y} 500 ${ly} 540 ${ly}`} stroke={c} strokeWidth="2" fill="none" />
                  <rect x="540" y={ly - 16} width="200" height="32" rx="8" fill="none" stroke={c} strokeWidth="2" />
                  <text x="550" y={ly + 5} fontSize="13" fontWeight="600" fill="currentColor">{leaf}</text>
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

export default function Resources() {
  const subjects = Object.keys(mindMaps)
  const [subject, setSubject] = useState(subjects[0])

  return (
    <section>
      <h2 className="text-2xl font-bold">Resources</h2>
      <p className="text-slate-500 mb-4">Pick a subject to see its topics as a mind map. Notes are delivered as PDFs in the same style.</p>

      <div className="no-print">
        <Tabs items={subjects} active={subject} onChange={setSubject} />
      </div>

      <div className="bg-white border rounded-xl p-4">
        <MindMap title={subject} branches={mindMaps[subject]} />
        <p className="mt-3 no-print">
          <button onClick={() => window.print()} className="bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-lg">
            Print / Save as PDF
          </button>
        </p>
      </div>
    </section>
  )
}
