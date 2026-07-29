# Youssef Alaa — Portfolio (React + Vite + Tailwind + Framer Motion)

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens in `tailwind.config.js` matching the brief's dark palette)
- Framer Motion for scroll reveals, modal transitions, toasts and the mobile menu
- react-icons for iconography

## Structure

```
src/
  components/     one component per section (Hero, About, Skills, Projects, Contact, ...)
  context/        Theme (dark/light), Language (EN/AR demo), Toast providers
  data/content.js single source of truth for all copy, skills, projects, testimonials, blog posts
  hooks/          useReveal (IntersectionObserver), useCounter (animated counters)
```

## Visitor ratings setup (shared across everyone who visits)

The site shows a small popup ~25 seconds after someone lands on the page, asking them to rate the work
(1–5 stars) and leave their name + an optional comment. Submitted ratings appear immediately in the
**"Visitor Ratings"** section on the site (`src/components/VisitorReviews.jsx`), visible to *every* visitor —
not just the person who submitted it.

This needs a small shared database, since a static site alone can't remember data across different visitors'
browsers. We use [Supabase](https://supabase.com) (free tier is plenty for this):

1. Create a free account at supabase.com and create a new project.
2. In your project, go to **SQL Editor → New query**, paste the contents of `supabase-setup.sql` (included in
   this project) and run it. This creates the `reviews` table with security rules that let anyone submit a
   rating and everyone read the list, but nobody edit or delete existing ratings through the public API.
3. Go to **Project Settings → API**. Copy the **Project URL** and the **`anon` public** key.
4. Copy `.env.example` to `.env` and paste those two values in:
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
5. Restart `npm run dev` (Vite only reads `.env` on startup).

That's it — ratings submitted from any device will now show up for every visitor. Until you do this, the
popup and the reviews section still work locally (so the UI doesn't look broken during development), but
each visitor only sees their own rating, and it disappears on refresh.

**Where the popup timing/limits live:** `src/components/RatingPopup.jsx` — change `SHOW_AFTER_MS` to adjust
the delay (currently 25000ms). A visitor is only ever asked once (tracked via `localStorage`), and closing it
without submitting won't ask again for that browser tab session (tracked via `sessionStorage`).

## Things left as demos (wire these up for production use)

- **Contact form** — `src/components/Contact.jsx` fakes a network call with `setTimeout`. Replace with a real
  API call or [EmailJS](https://www.emailjs.com/) `emailjs.send(...)`.
- **GitHub stats** — `src/components/GithubStats.jsx` uses static numbers and a random decorative graph.
  Replace with a real call to the GitHub REST/GraphQL API.
- **Download CV** — currently shows a toast. Point the button at a real PDF file.
- **Project media** — project cards use gradient placeholders instead of screenshots; drop real images into
  `public/` and reference them in `src/data/content.js`.
- **i18n** — the EN/AR toggle swaps a handful of hero/about strings as a demo. For full bilingual content,
  move all copy into `src/data/content.js` under `en`/`ar` keys and read through `useLang().t(key)`.
- **PWA / offline support** — not included; add `vite-plugin-pwa` if you need it.

## Theme & language

Dark/light preference is persisted to `localStorage` (`ya-theme`). The EN/AR toggle also flips the document
`dir` attribute to `rtl` for basic right-to-left layout support.
