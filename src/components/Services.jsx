import { motion } from 'framer-motion'
import { FiBox } from 'react-icons/fi'
import { useReveal } from '../hooks/useReveal'
import { services } from '../data/content'

function ServiceCard({ index, title, desc }) {
  const [ref, visible] = useReveal(0.3)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl p-8"
    >
      <div className="mb-4 font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</div>
      <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-accent">
        <FiBox size={20} />
      </div>
      <h3 className="mb-2.5 text-lg">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{desc}</p>
    </motion.div>
  )
}

export default function Services() {
  const [headRef, headVisible] = useReveal()
  return (
    <section id="services">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">Services</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">What I build for clients</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Backend-heavy engagements, from a single API to a full operational system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s[0]} index={i} title={s[0]} desc={s[1]} />
          ))}
        </div>
      </div>
    </section>
  )
}
