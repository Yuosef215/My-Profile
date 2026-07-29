import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { navItems } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t py-14" style={{ borderColor: 'var(--border)' }}>
      <div className="section-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-8">
          <a href="#hero" className="font-display text-xl font-bold">
            YA<span className="text-accent">.</span>dev
          </a>
          <ul className="flex flex-wrap gap-7">
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-[13.5px] text-muted hover:text-accent">{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            <a href="#" className="icon-btn" aria-label="GitHub"><FiGithub size={14} /></a>
            <a href="#" className="icon-btn" aria-label="LinkedIn"><FiLinkedin size={14} /></a>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[12.5px] text-muted"
          style={{ borderColor: 'var(--border)' }}
        >
          <span>© 2026 Youssef Alaa. All rights reserved.</span>
          <span>Built with care in Cairo, Egypt.</span>
        </div>
      </div>
    </footer>
  )
}
