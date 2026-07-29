import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { projects, filters } from '../data/content'
import ProjectModal from './ProjectModal'

function ProjectCard({ project, onOpen }) {
  const [ref, visible] = useReveal(0.15)
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onClick={() => onOpen(project)}
      className="glass cursor-pointer overflow-hidden rounded-2xl"
    >
      <div className="relative flex h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-card-2 to-card">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <span className="font-display text-5xl font-bold text-white/[0.08] transition-transform duration-500 group-hover:scale-110">
            {project.glyph}
          </span>
        )}
        <span className="absolute left-3.5 top-3.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] text-accent"
          style={{ borderColor: 'var(--border-strong)', background: 'rgba(2,6,23,.6)' }}>
          {project.tag}
        </span>
      </div>
      <div className="p-6">
        <h3 className="mb-2 text-lg">{project.title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-muted">{project.desc}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tech.map((t) => <span key={t} className="badge">{t}</span>)}
        </div>
        <div className="flex gap-2.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn btn-outline btn-sm"
            >
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn btn-outline btn-sm"
            >
              Live Demo
            </a>
          )}
          <button onClick={(e) => e.stopPropagation()} className="btn btn-primary btn-sm">Case Study</button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [headRef, headVisible] = useReveal()
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const list = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.tag === active)),
    [active]
  )

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
  }, [selected])

  return (
    <section id="projects">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-xl"
        >
          <div className="eyebrow">Projects</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Featured work</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Systems built for real operations — click any card for the full case study.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="rounded-full border px-4 py-2 text-[13px] transition-all"
              style={
                active === f
                  ? { borderColor: 'var(--accent)', color: 'var(--accent)', background: 'rgba(56,189,248,.08)' }
                  : { borderColor: 'var(--border)', color: 'var(--muted)' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProjectCard key={p.title} project={p} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
