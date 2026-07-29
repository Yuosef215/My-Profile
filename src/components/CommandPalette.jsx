import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navItems } from '../data/content'

const items = [{ label: 'Home', href: '#hero' }, ...navItems.slice(1),
  { label: 'Testimonials', href: '#testimonials' }, { label: 'GitHub', href: '#github' }]

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef(null)

  const filtered = items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQuery('')
      setSel(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  const goTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    onClose()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    if (e.key === 'Enter' && filtered[sel]) goTo(filtered[sel].href)
    if (e.key === 'Escape') onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[1500] flex justify-center bg-black/60 pt-[14vh] backdrop-blur-sm"
        >
          <div className="glass h-fit w-[min(560px,90vw)] overflow-hidden rounded-2xl">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSel(0) }}
              onKeyDown={onKeyDown}
              placeholder="Jump to a section… (try 'projects')"
              autoComplete="off"
              className="w-full border-b bg-transparent px-5 py-5 text-[15px] focus:outline-none"
              style={{ borderColor: 'var(--border)' }}
            />
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <div className="px-4 py-3 text-sm text-muted">No matches</div>}
              {filtered.map((item, i) => (
                <div
                  key={item.href}
                  onClick={() => goTo(item.href)}
                  onMouseEnter={() => setSel(i)}
                  className="flex cursor-pointer justify-between rounded-[10px] px-4 py-3 text-sm"
                  style={i === sel ? { background: 'rgba(56,189,248,.08)', color: 'var(--text)' } : { color: 'var(--muted)' }}
                >
                  {item.label}<span>↵</span>
                </div>
              ))}
            </div>
            <div className="border-t px-5 py-2 font-mono text-[11px] text-muted" style={{ borderColor: 'var(--border)' }}>
              ↑↓ navigate · Enter select · Esc close
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
