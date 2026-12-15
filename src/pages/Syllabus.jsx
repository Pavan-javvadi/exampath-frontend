import { useState } from 'react'
import Tabs from '../components/Tabs'
import { syllabus } from '../data/syllabus'

export default function Syllabus() {
  const exams = Object.keys(syllabus) // ['APPSC', 'SSC', 'RRB']
  const [exam, setExam] = useState(exams[0])

  return (
    <section>
      <h2 className="text-2xl font-bold">Syllabus</h2>
      <p className="text-slate-500 mb-4">Subject, topic and sub-topic for each exam.</p>

      <Tabs items={exams} active={exam} onChange={setExam} />

      {syllabus[exam].map(s => (
        <details key={s.subject} className="border rounded-lg bg-white mb-2">
          <summary className="p-3 font-bold cursor-pointer">{s.subject}</summary>
          <div className="px-3 pb-3">
            {s.topics.map(t => (
              <details key={t.name} className="border rounded-lg mb-2">
                <summary className="p-3 font-semibold cursor-pointer">{t.name}</summary>
                <div className="flex flex-wrap gap-2 p-3">
                  {t.subtopics.map(x => (
                    <span key={x} className="text-sm bg-blue-50 text-blue-800 px-3 py-1 rounded-full">{x}</span>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </details>
      ))}
    </section>
  )
}
