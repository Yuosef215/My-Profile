import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { skills } from '../data/content'

function SkillCard({ name, level }) {
  const [ref, visible] = useReveal(0.3)
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="glass rounded-2xl p-5 text-center"
    >
      <div className="mx-auto mb-3 flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-primary/10 font-display font-bold text-accent">
        {initials}
      </div>
      <span className="mb-2.5 block text-[13.5px] font-medium">{name}</span>
      <div className="bar">
        <motion.i
          initial={{ width: '0%' }}
          animate={visible ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  )
}

function SkillCategory({ title, list }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className="mb-11">
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-5 font-mono text-base font-medium text-accent"
      >
        // {title}
      </motion.h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map(([name, level]) => (
          <SkillCard key={name} name={name} level={level} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [headRef, headVisible] = useReveal()
  return (
    <section id="skills">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">Skills</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Tools I reach for daily</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            A backend-first stack, with enough frontend and DevOps fluency to ship complete systems alone.
          </p>
        </motion.div>

        <SkillCategory title="Backend" list={skills.backend} />
        <SkillCategory title="Frontend" list={skills.frontend} />
        <SkillCategory title="Tools" list={skills.tools} />
      </div>
    </section>
  )
}
