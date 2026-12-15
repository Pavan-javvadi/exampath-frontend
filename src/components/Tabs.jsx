// Reusable tabs: ye page lo aina vaadochu.
// items = ['Daily','Weekly'], active = ippudu select ayindi, onChange = marchadaniki function
export default function Tabs({ items, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {items.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`px-4 py-2 rounded-full border text-sm font-bold ${
            active === t ? 'bg-blue-700 border-blue-700 text-white' : 'bg-white'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
