import { useState, useEffect, useRef } from 'react'
import Tabs from '../components/Tabs'
import { currentAffairs, liveNews } from '../data/updates'

const REGIONS = ['India', 'Global']
const nowTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

export default function Updates() {
  const [period, setPeriod] = useState('Daily')
  const [region, setRegion] = useState('India')
  const [feed, setFeed] = useState([])
  const counter = useRef(0) // render madhya value gurthupettukune box (state laaga screen refresh cheyyadu)

  // Live feed: prathi 6 seconds ki kotta news add avtundi
  useEffect(() => {
    const add = () => {
      const n = counter.current++
      const items = REGIONS.map(r => ({
        id: `${n}-${r}`,
        region: r,
        text: liveNews[r][n % liveNews[r].length],
        time: nowTime(),
      }))
      setFeed(prev => [...items, ...prev].slice(0, 30))
    }
    add()
    add()
    const timer = setInterval(add, 6000)
    return () => clearInterval(timer) // page vadilite timer aapali
  }, [])

  const visible = feed.filter(f => f.region === region).slice(0, 6)

  return (
    <section>
      <h2 className="text-2xl font-bold">Current Updates</h2>
      <p className="text-slate-500 mb-4">Daily, weekly, monthly and yearly current affairs, plus live updates.</p>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Tabs items={Object.keys(currentAffairs)} active={period} onChange={setPeriod} />
          <div className="bg-white border rounded-xl p-4">
            {currentAffairs[period].map(x => (
              <div key={x} className="py-3 border-b last:border-0 font-bold">{x}</div>
            ))}
          </div>
        </div>

        <div>
          <Tabs items={REGIONS} active={region} onChange={setRegion} />
          <div className="bg-white border rounded-xl p-4">
            <span className="inline-flex items-center gap-2 text-red-600 font-extrabold text-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              LIVE
            </span>
            {visible.map(x => (
              <div key={x.id} className="py-3 border-b last:border-0">
                <b>{x.text}</b>
                <p className="text-sm text-slate-500">{x.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
