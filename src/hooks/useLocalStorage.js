import { useState, useEffect } from 'react'

// useState laanti ede, kani value browser lo save avtundi.
// Page refresh chesina, browser close chesina data undipotundi.
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full / blocked ayithe ignore chestham
    }
  }, [key, value])

  return [value, setValue]
}
