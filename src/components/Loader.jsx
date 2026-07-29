import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 18, 100)
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => setHidden(true), 250)
        }
        return next
      })
    }, 140)
    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[5000] flex flex-col items-center justify-center gap-4 bg-bg"
        >
          <div className="font-display text-2xl font-bold">
            YA<span className="text-accent">.</span>dev
          </div>
          <div className="h-[2px] w-[180px] overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
