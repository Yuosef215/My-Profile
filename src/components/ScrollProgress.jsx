import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const value = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100
      setPct(value || 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed left-0 top-0 z-[9998] h-[3px] bg-gradient-to-r from-primary via-secondary to-accent"
      style={{ width: `${pct}%` }}
    />
  )
}
