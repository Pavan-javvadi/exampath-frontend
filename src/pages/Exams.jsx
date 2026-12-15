import { useState } from 'react'
import Tabs from '../components/Tabs'
import { exams } from '../data/exams'

function buttonLabel(category) {
  if (category === 'Live Tests') return 'Register'
  if (category === 'Previous Year Papers') return 'Attempt paper'
  return 'Start test'
}

export default function Exams() {
  const categories = Object.keys(exams)
  const [cat, setCat] = useState(categories[0])

  return (
    <section>
      <h2 className="text-2xl font-bold">Exams</h2>
      <p className="text-slate-500 mb-4">Practise with past papers, chapter tests and live tests.</p>

      <Tabs items={categories} active={cat} onChange={setCat} />

      <div className="bg-white border rounded-xl p-4">
        {exams[cat].map(x => (
          <div key={x.title} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <b>{x.title}</b>
              <p className="text-sm text-slate-500">{x.info}</p>
            </div>
            <button className="bg-blue-700 text-white text-sm font-bold px-3 py-2 rounded-lg">
              {buttonLabel(cat)}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
