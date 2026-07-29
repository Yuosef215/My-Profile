import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { useCounter } from '../hooks/useCounter'

function GhCard({ count, label }) {
  const [ref, visible] = useReveal(0.4)
  const value = useCounter(count, visible)
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center">
      <b className="mb-1.5 block font-display text-[30px]">{value}</b>
      <span className="text-xs text-muted">{label}</span>
    </div>
  )
}

export default function GithubStats() {
  const [headRef, headVisible] = useReveal()
  const [graphRef, graphVisible] = useReveal(0.2)

  const cells = useMemo(
    () => Array.from({ length: 130 }, () => 0.15 + Math.random() * 0.85),
    []
  )

  return (
    <section id="github">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">GitHub</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Open source activity</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            A snapshot of recent contributions and repository stats.
          </p>
        </motion.div>

        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          <GhCard count={64} label="Repositories" />
          <GhCard count={512} label="Stars" />
          <GhCard count={380} label="Followers" />
          <GhCard count={1240} label="Contributions" />
        </div>

        <div ref={graphRef} className="glass grid gap-1 rounded-2xl p-6" style={{ gridTemplateColumns: 'repeat(26, minmax(0, 1fr))' }}>
          {cells.map((op, i) => (
            <div
              key={i}
              className="aspect-square rounded-[3px] bg-accent transition-opacity duration-700"
              style={{ opacity: graphVisible ? op * 0.4 : 0 }}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          Demo data — connect the GitHub API to pull this live for your own account.
        </p>
      </div>
    </section>
  )
}
