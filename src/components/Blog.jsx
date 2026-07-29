import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { blogPosts } from '../data/content'
import { useToast } from '../context/ToastContext'

function BlogCard({ tag, title, excerpt, readTime }) {
  const [ref, visible] = useReveal(0.2)
  const { showToast } = useToast()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      onClick={() => showToast('Full article coming soon — this is a demo card.')}
      className="glass cursor-pointer overflow-hidden rounded-2xl"
    >
      <div className="h-[140px] bg-gradient-to-br from-card-2 to-secondary/10" />
      <div className="p-5">
        <span className="mb-2.5 block font-mono text-[11px] text-secondary">{tag}</span>
        <h3 className="mb-2.5 text-[16.5px] leading-snug">{title}</h3>
        <p className="mb-3.5 text-[13.5px] leading-relaxed text-muted">{excerpt}</p>
        <div className="flex justify-between text-xs text-muted">
          <span>{readTime}</span>
          <span>Read more →</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Blog() {
  const [headRef, headVisible] = useReveal()
  return (
    <section id="blog">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">Blog</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Notes on backend engineering</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Short write-ups on the systems and problems I run into most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((b) => (
            <BlogCard key={b[1]} tag={b[0]} title={b[1]} excerpt={b[2]} readTime={b[3]} />
          ))}
        </div>
      </div>
    </section>
  )
}
