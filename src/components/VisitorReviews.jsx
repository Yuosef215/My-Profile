import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { supabaseConfigured } from '../lib/supabaseClient'
import { useReviews } from '../context/ReviewsContext'
import { useReveal } from '../hooks/useReveal'

function Stars({ value }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <FiStar key={n} size={14} className={n <= value ? 'fill-accent text-accent' : 'text-muted'} />
      ))}
    </div>
  )
}

function ReviewCard({ review, index }) {
  const [ref, visible] = useReveal(0.2)
  const initials = review.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const date = new Date(review.created_at)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 6) * 0.05 }}
      className="glass rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-xs font-bold">
            {initials}
          </div>
          <b className="text-sm">{review.name}</b>
        </div>
        <Stars value={review.rating} />
      </div>
      {review.message && <p className="text-[13.5px] leading-relaxed text-muted">{review.message}</p>}
      <span className="mt-3 block text-[11px] text-muted">
        {date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
      </span>
    </motion.div>
  )
}

export default function VisitorReviews() {
  const [headRef, headVisible] = useReveal()
  const { reviews, loading, average } = useReviews()

  return (
    <section id="reviews">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <div className="eyebrow">Visitor Ratings</div>
            <h2 className="mb-4 font-display text-3xl md:text-4xl">What people rate this site</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              Real ratings left by visitors — no curation, shown as they come in.
            </p>
          </div>
          {average && (
            <div className="glass rounded-2xl px-6 py-4 text-center">
              <b className="block font-display text-3xl">{average.toFixed(1)}</b>
              <Stars value={Math.round(average)} />
              <span className="mt-1 block text-xs text-muted">
                {reviews.length} rating{reviews.length !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </motion.div>

        {!supabaseConfigured && (
          <p className="glass mb-8 rounded-2xl p-5 text-sm text-muted">
            Visitor ratings aren't connected yet — add your Supabase URL and key to <code>.env</code> to start
            collecting and showing real ratings here. See <code>README.md</code>.
          </p>
        )}

        {supabaseConfigured && !loading && reviews.length === 0 && (
          <p className="glass rounded-2xl p-5 text-sm text-muted">No ratings yet — be the first to leave one!</p>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
