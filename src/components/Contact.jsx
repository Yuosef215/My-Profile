import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMessageCircle, FiMapPin, FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi'
import { useReveal } from '../hooks/useReveal'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const [headRef, headVisible] = useReveal()
  const { showToast } = useToast()
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = true
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = true
    if (values.message.trim().length < 5) next.message = true
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Demo only — replace with a real API call or EmailJS.send(...) here.
    setTimeout(() => {
      setLoading(false)
      showToast("Message sent — I'll reply within a day.")
      setValues({ name: '', email: '', phone: '', message: '' })
      setErrors({})
    }, 1400)
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText('youssef.alaa.dev@gmail.com').catch(() => {})
    showToast('Email copied to clipboard')
  }

  const fieldClass = (key) =>
    `w-full rounded-[11px] border bg-white/[0.02] px-4 py-3.5 text-[14.5px] transition-colors focus:outline-none ${
      errors[key] ? 'border-red-400' : 'focus:border-accent'
    }`

  return (
    <section id="contact">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">Contact</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Let's build something reliable</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Have a project in mind? Tell me about it — I read every message myself.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <form onSubmit={onSubmit} noValidate>
            <div className="mb-5">
              <label className="mb-2 block text-[13px] text-muted" htmlFor="f-name">Name</label>
              <input id="f-name" name="name" value={values.name} onChange={onChange}
                style={{ borderColor: errors.name ? undefined : 'var(--border)' }}
                className={fieldClass('name')} placeholder="Your full name" autoComplete="name" />
              {errors.name && <span className="mt-1.5 block text-xs text-red-400">Enter your name.</span>}
            </div>
            <div className="mb-5">
              <label className="mb-2 block text-[13px] text-muted" htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" value={values.email} onChange={onChange}
                style={{ borderColor: errors.email ? undefined : 'var(--border)' }}
                className={fieldClass('email')} placeholder="name@company.com" autoComplete="email" />
              {errors.email && <span className="mt-1.5 block text-xs text-red-400">Enter a valid email address.</span>}
            </div>
            <div className="mb-5">
              <label className="mb-2 block text-[13px] text-muted" htmlFor="f-phone">Phone</label>
              <input id="f-phone" name="phone" type="tel" value={values.phone} onChange={onChange}
                style={{ borderColor: 'var(--border)' }}
                className={fieldClass('phone')} placeholder="+20 100 000 0000" autoComplete="tel" />
            </div>
            <div className="mb-5">
              <label className="mb-2 block text-[13px] text-muted" htmlFor="f-message">Message</label>
              <textarea id="f-message" name="message" value={values.message} onChange={onChange} rows={5}
                style={{ borderColor: errors.message ? undefined : 'var(--border)' }}
                className={fieldClass('message') + ' resize-y'} placeholder="Tell me about your project" />
              {errors.message && <span className="mt-1.5 block text-xs text-red-400">Add a short message.</span>}
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary relative w-full justify-center">
              <span className={loading ? 'opacity-0' : ''}>Send Message</span>
              {loading && (
                <span className="absolute h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}
            </button>
          </form>

          <div>
            <div className="flex flex-col gap-4">
              <InfoRow icon={<FiMail size={18} />} label="Email">
                <span className="cursor-pointer" onClick={copyEmail}>youssef.alaa.dev@gmail.com (click to copy)</span>
              </InfoRow>
              <InfoRow icon={<FiMessageCircle size={18} />} label="WhatsApp">+20 150 764 1911</InfoRow>
              <InfoRow icon={<FiMapPin size={18} />} label="Location">Cairo, Egypt</InfoRow>
            </div>
            <div className="mt-7 flex gap-3">
              <a href="https://github.com/Yuosef215" className="icon-btn" aria-label="GitHub"><FiGithub size={16} /></a>
              <a href="www.linkedin.com/in/youssef-alaa-321267288" className="icon-btn" aria-label="LinkedIn"><FiLinkedin size={16} /></a>
              <a href="#" className="icon-btn" aria-label="Facebook"><FiFacebook size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon, label, children }) {
  return (
    <div className="flex items-center gap-3.5">
      <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[11px] bg-primary/10 text-accent">
        {icon}
      </div>
      <div>
        <b className="block text-sm">{label}</b>
        <span className="text-[13px] text-muted">{children}</span>
      </div>
    </div>
  )
}
