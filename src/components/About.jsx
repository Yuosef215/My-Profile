import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'
import { useReveal } from '../hooks/useReveal'
import { useCounter } from '../hooks/useCounter'
import { aboutTimeline } from '../data/content'

const bioAr = [
  'أنا يوسف، مطور full stack وbackend مقيم في القاهرة، متخصص في واجهات Node.js وExpress مدعومة بـ MongoDB وRedis، مع واجهات React لا تتدخل في تدفق البيانات.',
  'معظم أعمالي في مجال ERP وSaaS: أنظمة تصنيع تتابع المخزون لحظياً، ومنصات صالات رياضية تدير العضويات والفواتير، وأنظمة مستودعات تحافظ على دقة الجرد.',
  'درست علوم الحاسب، ثم قضيت السنوات التالية في بناء أنظمة backend لشركات صغيرة لا تحتمل الخطأ — وهذا ما علمني تصميم الأنظمة للموثوقية أولاً.',
]
const bioEn = [
  "I'm Youssef, a full stack and backend developer based in Cairo, specializing in Node.js and Express APIs backed by MongoDB and Redis, with React front ends that stay out of the way of the data.",
  'Most of my work lives in ERP and SaaS territory: manufacturing systems that track inventory in real time, gym platforms that manage memberships and billing, and warehouse software that keeps stock counts honest.',
  "I studied computer science, then spent the years since shipping backend systems for small businesses that couldn't afford to get it wrong — which is where I learned to design for reliability first.",
]

function StatCard({ count, label }) {
  const [ref, visible] = useReveal(0.4)
  const value = useCounter(count, visible)
  return (
    <div ref={ref} className="glass rounded-2xl p-5 text-center">
      <b className="block bg-gradient-to-br from-primary to-accent bg-clip-text font-display text-[30px] text-transparent">
        {value}
      </b>
      <span className="text-xs text-muted">{label}</span>
    </div>
  )
}

export default function About() {
  const { lang } = useLang()
  const bio = lang === 'ar' ? bioAr : bioEn
  const [headRef, headVisible] = useReveal()

  return (
    <section id="about">
      <div className="section-container">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-xl"
        >
          <div className="eyebrow">About</div>
          <h2 className="mb-4 font-display text-3xl md:text-4xl">Backend-minded, product-focused</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            Two years of turning messy operational problems into dependable software — the kind that keeps
            running quietly in the background of a warehouse, a gym or a factory floor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            {bio.map((p, i) => (
              <p key={i} className="mb-4 text-[15.5px] leading-loose text-muted">{p}</p>
            ))}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <StatCard count={14} label="Projects" />
              <StatCard count={8} label="ERP Systems" />
              <StatCard count={11} label="Happy Clients" />
              <StatCard count={2.5} label="Years Exp." />
              <StatCard count={230} label="GitHub Commits" />
              <StatCard count={99} label="Uptime %" />
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute left-[6px] top-1.5 bottom-1.5 w-px" style={{ background: 'var(--border-strong)' }} />
            {aboutTimeline.map((item, i) => (
              <TimelineItem key={i} period={item[0]} title={item[1]} desc={item[2]} last={i === aboutTimeline.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ period, title, desc, last }) {
  const [ref, visible] = useReveal(0.3)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`relative ${last ? '' : 'pb-9'}`}
    >
      <div className="absolute -left-8 top-1 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
      <span className="mb-1.5 block font-mono text-xs text-secondary">{period}</span>
      <h4 className="mb-1 text-base">{title}</h4>
      <p className="text-[14.5px] leading-relaxed text-muted">{desc}</p>
    </motion.div>
  )
}
