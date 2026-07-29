import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { testimonials } from '../data/content'

export default function Testimonials() {
  const [headRef, headVisible] = useReveal()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const current = testimonials[index]
  const initials = current[1].split(' ').map((w) => w[0]).join('')

  return (
    <section id="testimonials">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-xl text-center"
        >
          <div className="eyebrow justify-center">Testimonials</div>
          <h2 className="font-display text-3xl md:text-4xl">What clients say</h2>
        </motion.div>

        <div className="glass relative mx-auto min-h-[230px] max-w-3xl overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5 }}
              className="p-10 text-center"
            >
              <p className="mb-6 text-lg leading-relaxed">&ldquo;{current[0]}&rdquo;</p>
              <div className="flex items-center justify-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-sm font-bold">
                  {initials}
                </div>
                <div className="text-left">
                  <b className="block text-sm">{current[1]}</b>
                  <span className="text-xs text-muted">{current[2]}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === index ? 22 : 8,
                background: i === index ? 'var(--accent)' : 'var(--border-strong)',
              }}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
