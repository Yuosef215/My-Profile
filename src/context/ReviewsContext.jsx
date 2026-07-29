import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabaseClient'

const ReviewsContext = createContext(null)

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
  if (!supabaseConfigured) {
    setLoading(false)
    return
  }

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  console.log("Reviews:", data);
  console.log("Error:", error);

  setReviews(data || []);
  setLoading(false);
}, []);

  useEffect(() => {
    refresh()
  }, [refresh])

  // Submits to Supabase (when configured) and always updates local state
  // right away so the new review shows up instantly without a refetch.
  const submitReview = useCallback(async ({ name, rating, message }) => {
    const payload = { name, rating, message: message || null }

    if (supabaseConfigured) {
      const { data, error } = await supabase.from('reviews').insert(payload).select().single()
      if (error) return { error }
      setReviews((prev) => [data, ...prev])
      return { data }
    }

    // No backend configured — still resolve locally so the UI works in dev.
    const fallback = { ...payload, id: 'local-' + Date.now(), created_at: new Date().toISOString() }
    setReviews((prev) => [fallback, ...prev])
    return { data: fallback, local: true }
  }, [])

  const average =
    reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null

  return (
    <ReviewsContext.Provider value={{ reviews, loading, average, submitReview }}>
      {children}
    </ReviewsContext.Provider>
  )
}

export function useReviews() {
  return useContext(ReviewsContext)
}
