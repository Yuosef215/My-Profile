import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 30, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border hover:border-accent hover:text-accent"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <FiX size={16} />
            </button>

            <h3 className="mb-1.5 text-2xl">{project.title}</h3>
            <div className="mb-6 font-mono text-[12.5px] text-secondary">
              {project.tag} · {project.tech.join(' · ')}
            </div>

            <ModalSection title="Overview"><p>{project.overview}</p></ModalSection>
            <ModalSection title="Architecture"><p>{project.architecture}</p></ModalSection>
            <ModalSection title="Key Features">
              <ul className="space-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="relative pl-4">
                    <span className="absolute left-0 text-accent">—</span>{f}
                  </li>
                ))}
              </ul>
            </ModalSection>
            <ModalSection title="Challenges"><p>{project.challenges}</p></ModalSection>
            <ModalSection title="Gallery">
              <div className="grid grid-cols-4 gap-2">
                {(project.gallery && project.gallery.length > 0
                  ? project.gallery
                  : [0, 1, 2, 3]
                ).map((src, i) =>
                  typeof src === 'string' ? (
                    <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} className="aspect-square rounded-xl object-cover" loading="lazy" />
                  ) : (
                    <div key={i} className="aspect-square rounded-xl bg-gradient-to-br from-card-2 to-primary/15" />
                  )
                )}
              </div>
            </ModalSection>

            <div className="mt-2 flex gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">GitHub</a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Live Demo</a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ModalSection({ title, children }) {
  return (
    <div className="mb-5">
      <h4 className="mb-2.5 text-xs uppercase tracking-wider text-accent">{title}</h4>
      <div className="text-[14.5px] leading-relaxed text-muted">{children}</div>
    </div>
  )
}
