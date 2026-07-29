import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { navItems } from '../data/content'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'

const navLabelsAr = {
  Home: 'الرئيسية', About: 'نبذة', Skills: 'المهارات', Projects: 'المشاريع',
  Services: 'الخدمات', Experience: 'الخبرات', Blog: 'المدونة', Contact: 'تواصل',
}

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang } = useLang()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const pos = window.scrollY + 140
      navItems.forEach((item) => {
        const el = document.querySelector(item.href)
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(item.href.slice(1))
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed left-0 top-0 z-[900] w-full transition-all duration-300 ${
        scrolled ? 'border-b py-3.5 backdrop-blur-xl' : 'py-5'
      }`}
      style={scrolled ? { background: 'color-mix(in srgb, var(--bg) 75%, transparent)', borderColor: 'var(--border)' } : {}}
    >
      <div className="section-container flex items-center justify-between">
        <a href="#hero" className="font-display text-xl font-bold">
          YA<span className="text-accent">.</span>dev
        </a>

        <ul className="hidden gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative py-1 text-[14.5px] transition-colors ${
                  active === item.href.slice(1) ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {lang === 'ar' ? navLabelsAr[item.label] : item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3.5">
          <button className="icon-btn" onClick={onOpenPalette} aria-label="Open command palette (Ctrl+K)" title="Search (Ctrl+K)">
            <FiSearch size={16} />
          </button>
          <button className="icon-btn text-xs font-semibold" onClick={toggleLang} aria-label="Switch language" title="EN / AR">
            {lang === 'en' ? 'EN' : 'AR'}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle dark / light">
            {theme === 'dark' ? <FiMoon size={16} /> : <FiSun size={16} />}
          </button>
          <button
            className="flex h-[38px] w-[38px] flex-col items-center justify-center gap-1.5 rounded-[10px] border lg:hidden"
            style={{ borderColor: 'var(--border)' }}
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.77, 0, 0.18, 1] }}
            className="fixed right-0 top-0 z-[901] flex h-screen w-[min(78vw,340px)] flex-col gap-6 border-l bg-card px-9 pt-28"
            style={{ borderColor: 'var(--border)' }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-lg text-muted hover:text-white"
              >
                {lang === 'ar' ? navLabelsAr[item.label] : item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
