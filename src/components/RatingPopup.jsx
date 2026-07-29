import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiStar } from 'react-icons/fi'
import { supabaseConfigured } from '../lib/supabaseClient'
import { useReviews } from '../context/ReviewsContext'
import { useToast } from '../context/ToastContext'

const SHOW_AFTER_MS = 25000 // ~25s after the visitor lands on the page
const STORAGE_KEY = 'ya-reviewed' // set once a review is actually submitted
const SESSION_KEY = 'ya-review-dismissed' // set for this tab session on close/skip

export default function RatingPopup() {
  const [visible, setVisible] = useState(false)
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { submitReview } = useReviews()
  const { showToast } = useToast()

  useEffect(() => {
    const alreadyReviewed = localStorage.getItem(STORAGE_KEY)
    const dismissedThisSession = sessionStorage.getItem(SESSION_KEY)
    if (alreadyReviewed || dismissedThisSession) return

    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setVisible(false)
    sessionStorage.setItem(SESSION_KEY, '1')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (name.trim().length < 2) next.name = true
    if (rating < 1) next.rating = true
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setLoading(true)
    const { error, local } = await submitReview({ name: name.trim(), rating, message: message.trim() })
    setLoading(false)

    if (error) {
      showToast('Could not submit — please try again in a moment.')
      return
    }

    localStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
    showToast(local ? 'Thanks! (Connect Supabase to save this for real — see README.)' : 'Thanks for the rating!')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass fixed bottom-28 right-7 z-[1300] w-[min(360px,88vw)] rounded-2xl p-6 shadow-glow"
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border hover:border-accent hover:text-accent"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <FiX size={14} />
          </button>

          <h4 className="mb-1.5 pr-6 font-display text-base">Got a second?</h4>
          <p className="mb-4 text-[13px] leading-relaxed text-muted">
            If you like what you see, rate my work and leave your name — it'll show right here on the site.
          </p>
          {!supabaseConfigured && (
            <p className="mb-3 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-3 py-2 text-[11.5px] text-yellow-200">
              Demo mode: ratings aren't saved for other visitors yet.
            </p>
          )}

          <form onSubmit={onSubmit}>
            <div className="mb-3 flex justify-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHoverRating(n)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                  className="p-0.5"
                >
                  <FiStar
                    size={24}
                    className={(hoverRating || rating) >= n ? 'fill-accent text-accent' : 'text-muted'}
                  />
                </button>
              ))}
            </div>
            {errors.rating && <p className="mb-2 text-center text-xs text-red-400">Pick a star rating.</p>}

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mb-2 w-full rounded-[10px] border bg-white/[0.02] px-3.5 py-2.5 text-sm focus:outline-none"
              style={{ borderColor: errors.name ? '#f87171' : 'var(--border)' }}
            />
            {errors.name && <p className="mb-2 text-xs text-red-400">Enter your name.</p>}

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="A short comment (optional)"
              rows={2}
              className="mb-3 w-full resize-none rounded-[10px] border bg-white/[0.02] px-3.5 py-2.5 text-sm focus:outline-none"
              style={{ borderColor: 'var(--border)' }}
            />

            <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center py-2.5 text-[13px]">
              {loading ? 'Sending…' : 'Submit rating'}
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
