import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// If these are missing, the app still runs — the rating popup and reviews
// section just fall back to a "not configured" state instead of crashing.
// See README.md → "Visitor ratings setup" for how to fill them in.
export const supabaseConfigured = Boolean(url && anonKey)

export const supabase = supabaseConfigured ? createClient(url, anonKey) : null

console.log({
  url,
  anonKey,
  supabaseConfigured,
});