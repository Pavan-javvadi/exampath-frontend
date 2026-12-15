import { NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/notifications', 'Notifications'],
  ['/syllabus', 'Syllabus'],
  ['/exams', 'Exams'],
  ['/updates', 'Current Updates'],
  ['/planner', 'Study Planner'],
  ['/resources', 'Resources'],
]

export default function Navbar() {
  return (
    <header className="sticky top-0 bg-white border-b">
      <div className="max-w-6xl mx-auto px-5 py-3 text-xl font-extrabold">ExamPath</div>
      <nav className="max-w-6xl mx-auto px-5 pb-2 flex gap-2 overflow-x-auto">
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${
                isActive ? 'bg-blue-700 text-white' : 'text-slate-600 hover:bg-blue-50'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}