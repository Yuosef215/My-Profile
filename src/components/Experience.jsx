import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { experience } from '../data/content'

function ExpItem({ period, title, company, desc, last }) {
  const [ref, visible] = useReveal(0.3)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`relative ${last ? '' : 'pb-9'}`}
    >
      <div className="absolute -left-8 top-1 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
      <span className="mb-1.5 block font-mono text-xs text-secondary">{period}</span>
      <h4 className="mb-1 text-base">{title}</h4>
      <p className="mb-1.5 text-[13px] text-secondary">{company}</p>
      <p className="text-[14.5px] leading-relaxed text-muted">{desc}</p>
    </motion.div>
  )
}

export default function Experience() {
  const [headRef, headVisible] = useReveal()
  return (
    <section id="experience">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">Experience</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Where I've worked</h2>
          <p className="text-[17px] leading-relaxed text-muted">A quick look at the roles that shaped how I build.</p>
        </motion.div>

        <div className="relative max-w-2xl pl-8">
          <div className="absolute left-[6px] top-1.5 bottom-1.5 w-px" style={{ background: 'var(--border-strong)' }} />
          {experience.map((e, i) => (
            <ExpItem key={i} period={e[0]} title={e[1]} company={e[2]} desc={e[3]} last={i === experience.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
