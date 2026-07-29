import { useState, useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import { ToastProvider } from './context/ToastContext'
import { ReviewsProvider } from './context/ReviewsContext'

import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import VisitorReviews from './components/VisitorReviews'
import GithubStats from './components/GithubStats'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import CommandPalette from './components/CommandPalette'
import RatingPopup from './components/RatingPopup'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <ThemeProvider>
      <LangProvider>
        <ToastProvider>
          <ReviewsProvider>
            <Loader />
            <CustomCursor />
            <ScrollProgress />
            <Navbar onOpenPalette={() => setPaletteOpen(true)} />

            <main>
              <Hero />
              <About />
              <Skills />
              <Services />
              <Projects />
              <Experience />
              <Testimonials />
              <VisitorReviews />
              <GithubStats />
              <Blog />
              <Contact />
            </main>

            <Footer />
            <BackToTop />
            <RatingPopup />
            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
          </ReviewsProvider>
        </ToastProvider>
      </LangProvider>
    </ThemeProvider>
  )
}
