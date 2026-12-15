import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { attempted } from '../data/tests'
import { daysAgo, ageLabel, calcStreak } from '../utils/dates'

const SUBJECTS = ['History', 'Polity', 'Geography', 'Maths', 'Reasoning', 'English', 'Current Affairs']
const REWARD_GOAL = 500

const hours = m => (m / 60).toFixed(1) + ' h'
const sumMinutes = list => list.reduce((total, l) => total + l.minutes, 0)

// Modati sari open chesinappudu page khali ga undakunda sample data
const seedLogs = () => [
  [ 'History', 80, 1 ], [ 'Maths', 60, 2 ], [ 'Polity', 90, 3 ], [ 'English', 45, 5 ],
  [ 'Reasoning', 70, 8 ], [ 'Geography', 100, 12 ], [ 'Maths', 60, 20 ],
].map(([subject, minutes, ago], i) => ({ id: `seed-${i}`, subject, minutes, date: daysAgo(ago) }))

const seedTodos = () => [
  'Revise Indian Polity notes',
  'Attempt SSC percentages test',
  'Read today’s current affairs',
].map((text, i) => ({ id: `todo-${i}`, text, done: false }))

export default function Planner() {
  const [logs, setLogs] = useLocalStorage('exampath-logs', seedLogs())
  const [todos, setTodos] = useLocalStorage('exampath-todos', seedTodos())

  const [subject, setSubject] = useState(SUBJECTS[0])
  const [minutes, setMinutes] = useState(30)
  const [taskText, setTaskText] = useState('')
  const [openTest, setOpenTest] = useState(null)

  // DERIVED STATE: coins, streak, hours save cheyyam, logs/todos nunchi lekkistham.
  const today = daysAgo(0)
  const coins =
    logs.reduce((total, l) => total + Math.floor(l.minutes / 30) * 5, 0) +
    todos.filter(t => t.done).length * 10
  const streak = calcStreak(logs)
  const todayMin = sumMinutes(logs.filter(l => l.date === today))
  const weekMin = sumMinutes(logs.filter(l => l.date >= daysAgo(6)))
  const monthMin = sumMinutes(logs.filter(l => l.date >= daysAgo(29)))

  // Last 7 days chart data
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = daysAgo(6 - i)
    const label = new Date(key).toLocaleDateString('en-IN', { weekday: 'short' })
    return { key, label, min: sumMinutes(logs.filter(l => l.date === key)) }
  })
  const maxDay = Math.max(60, ...week.map(d => d.min))

  const recent = [...logs].reverse().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  function addLog() {
    const m = Number(minutes)
    if (!m || m < 5) return
    setLogs([...logs, { id: crypto.randomUUID(), subject, minutes: m, date: today }])
  }

  function addTodo() {
    const text = taskText.trim()
    if (!text) return
    setTodos([...todos, { id: crypto.randomUUID(), text, done: false }])
    setTaskText('')
  }

  const toggleTodo = id => setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  const removeTodo = id => setTodos(todos.filter(t => t.id !== id))

  function resetAll() {
    if (window.confirm('Anni planner data delete cheyyala?')) {
      setLogs([])
      setTodos([])
    }
  }

  const stats = [
    ['🔥 ' + streak, 'Day streak'],
    ['🪙 ' + coins, 'Coins'],
    [hours(todayMin), 'Today'],
    [hours(weekMin), 'This week'],
    [hours(monthMin), 'This month'],
  ]

  return (
    <section>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Study Planner</h2>
          <p className="text-slate-500 mb-4">Plan the day, track what you studied and earn coins for consistency.</p>
        </div>
        <button onClick={resetAll} className="text-sm font-bold border rounded-lg px-3 py-2 bg-white">Reset data</button>
      </div>

      {/* Stats */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5 mb-4">
        {stats.map(([value, label]) => (
          <div key={label} className="bg-white border rounded-xl p-4">
            <b className="block text-2xl">{value}</b>
            <span className="text-sm text-slate-500">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Study tracker */}
        <div className="bg-white border rounded-xl p-4">
          <h3 className="font-bold mb-2">Daily study tracker</h3>
          <div className="flex flex-wrap gap-2 mb-2">
            <select value={subject} onChange={e => setSubject(e.target.value)} className="border rounded-lg px-3 py-2">
              {SUBJECTS.map(s => <option key={s}>{s}</option>)}
            </select>
            <input
              type="number" min="5" step="5" value={minutes}
              onChange={e => setMinutes(e.target.value)}
              aria-label="Minutes" className="w-24 border rounded-lg px-3 py-2"
            />
            <button onClick={addLog} className="bg-blue-700 text-white font-bold px-4 rounded-lg">Add</button>
          </div>
          {recent.length === 0 && <p className="text-sm text-slate-500">Inka em log cheyyaledu.</p>}
          {recent.map(l => (
            <div key={l.id} className="flex justify-between py-2 border-b last:border-0 text-sm">
              <span className="font-semibold">{l.subject}</span>
              <span className="text-slate-500">{l.minutes} min · {ageLabel(l.date)}</span>
            </div>
          ))}
        </div>

        {/* To-do */}
        <div className="bg-white border rounded-xl p-4">
          <h3 className="font-bold mb-2">To-do list</h3>
          <div className="flex gap-2 mb-2">
            <input
              value={taskText} onChange={e => setTaskText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTodo()}
              placeholder="Add a task" className="flex-1 border rounded-lg px-3 py-2 min-w-0"
            />
            <button onClick={addTodo} className="bg-blue-700 text-white font-bold px-4 rounded-lg">Add</button>
          </div>
          {todos.map(t => (
            <div key={t.id} className="flex items-center justify-between py-2 border-b last:border-0">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
                <span className={t.done ? 'line-through text-slate-400' : ''}>{t.text}</span>
              </label>
              <button onClick={() => removeTodo(t.id)} aria-label="Delete task" className="text-slate-400 hover:text-red-600">✕</button>
            </div>
          ))}
        </div>

        {/* Reward */}
        <div className="bg-white border rounded-xl p-4">
          <h3 className="font-bold mb-1">Monthly reward</h3>
          <p className="text-sm text-slate-500">Earn {REWARD_GOAL} coins to unlock a benefit (for example, a free live test pack).</p>
          <div className="h-2.5 rounded-full bg-blue-50 overflow-hidden my-3">
            <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, (coins / REWARD_GOAL) * 100)}%` }} />
          </div>
          <p className="font-bold">
            {coins >= REWARD_GOAL ? 'Reward unlocked. Well done!' : `${REWARD_GOAL - coins} coins to go`}
          </p>
          <p className="text-sm text-slate-500 mt-2">Coins: 5 per 30 minutes studied, 10 per task completed.</p>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-white border rounded-xl p-4 mt-4">
        <h3 className="font-bold mb-3">Last 7 days</h3>
        <div className="flex items-end gap-3 h-40">
          {week.map(d => (
            <div key={d.key} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-xs text-slate-500 mb-1">{d.min ? d.min + 'm' : ''}</span>
              <div className="w-full bg-blue-600 rounded-t-md" style={{ height: `${(d.min / maxDay) * 100}%` }} />
              <span className="text-xs font-bold mt-1">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Exam tracker */}
      <div className="bg-white border rounded-xl p-4 mt-4">
        <h3 className="font-bold mb-2">Exam tracker</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Test</th><th>Right</th><th>Wrong</th><th>Skipped</th><th>Accuracy</th><th />
              </tr>
            </thead>
            <tbody>
              {attempted.map((t, i) => (
                <FragmentRows key={t.name} t={t} open={openTest === i} onToggle={() => setOpenTest(openTest === i ? null : i)} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function FragmentRows({ t, open, onToggle }) {
  const accuracy = Math.round((t.right / (t.right + t.wrong)) * 100)
  return (
    <>
      <tr className="border-b">
        <td className="py-3 font-semibold">{t.name}</td>
        <td className="text-emerald-700 font-bold">{t.right}</td>
        <td className="text-red-600 font-bold">{t.wrong}</td>
        <td>{t.skipped}</td>
        <td>{accuracy}%</td>
        <td className="text-right">
          <button onClick={onToggle} className="bg-blue-50 text-slate-900 font-bold px-3 py-1.5 rounded-lg">
            {open ? 'Hide' : 'Review'}
          </button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={6} className="py-3">
            {t.review.map(q => (
              <p key={q.q} className="mb-3">
                <b>{q.q}</b><br />
                Your answer: <span className={q.ok ? 'text-emerald-700 font-bold' : 'text-red-600 font-bold'}>{q.yours}</span>
                {!q.ok && <> · Correct: <span className="text-emerald-700 font-bold">{q.correct}</span></>}
                <br /><span className="text-slate-500">{q.why}</span>
              </p>
            ))}
          </td>
        </tr>
      )}
    </>
  )
}
