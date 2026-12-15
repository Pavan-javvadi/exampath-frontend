import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Notifications from './pages/Notifications'
import Syllabus from './pages/Syllabus'
import Exams from './pages/Exams'
import Updates from './pages/Updates'
import Planner from './pages/Planner'
import Resources from './pages/Resources'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto p-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </main>
    </>
  )
}