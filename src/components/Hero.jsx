import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { roles } from "../data/content";
import { useLang } from "../context/LangContext";
import { useToast } from "../context/ToastContext";
import { useCounter } from "../hooks/useCounter";

function TypingRole() {
  const [text, setText] = useState("");
  const stateRef = useRef({ roleIndex: 0, charIndex: 0, deleting: false });

  useEffect(() => {
    let timeout;
    const tick = () => {
      const s = stateRef.current;
      const word = roles[s.roleIndex];
      if (!s.deleting) {
        s.charIndex++;
        setText(word.slice(0, s.charIndex));
        if (s.charIndex === word.length) {
          s.deleting = true;
          timeout = setTimeout(tick, 1400);
          return;
        }
      } else {
        s.charIndex--;
        setText(word.slice(0, s.charIndex));
        if (s.charIndex === 0) {
          s.deleting = false;
          s.roleIndex = (s.roleIndex + 1) % roles.length;
        }
      }
      timeout = setTimeout(tick, s.deleting ? 40 : 80);
    };
    tick();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="mb-5 min-h-[28px] font-mono text-base text-secondary md:text-xl">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-secondary align-middle" />
    </div>
  );
}

function StatBlock({ count, label, active }) {
  const value = useCounter(count, active);
  return (
    <div>
      <b className="font-display text-2xl">{value}</b>
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}

export default function Hero() {
  const { t } = useLang();
  const { showToast } = useToast();
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setStatsActive(true),
      { threshold: 0.3 },
    );
    if (heroRef.current) io.observe(heroRef.current);
    return () => io.disconnect();
  }, []);

  const onMouseMove = (e) => {
    const r = heroRef.current.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: mx * 10, y: -my * 10 });
  };

  const downloadCV = () => {
  const link = document.createElement("a");
  link.href = "/cv/Youssef-Alaa-CV.pdf";
  link.download = "Youssef-Alaa-CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-32"
    >
      <div className="absolute -right-16 -top-24 h-[420px] w-[420px] rounded-full bg-primary opacity-30 blur-[70px]" />
      <div className="absolute -left-16 -bottom-20 h-[340px] w-[340px] rounded-full bg-secondary opacity-30 blur-[70px]" />

      <div className="section-container relative z-10 grid grid-cols-1 items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] text-muted"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <span className="h-[7px] w-[7px] rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />
            {t("hero.tag")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 font-display text-4xl leading-[1.05] md:text-6xl"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Youssef Alaa
            </span>
          </motion.h1>

          <TypingRole />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-9 max-w-lg text-[16.5px] leading-relaxed text-muted"
          >
            {t("hero.desc")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12 flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn btn-primary">
              {t("hero.cta1")}
            </a>
            <button
              className="btn btn-outline"
              onClick={() =>
                showToast(
                  "Demo build — connect a real CV file to enable this download.",
                ),downloadCV
              }
            >
              Download CV
            </button>
          </motion.div>

          <div className="flex flex-wrap gap-9">
            <StatBlock
              count={14}
              label="Projects Completed"
              active={statsActive}
            />
            <StatBlock count={8} label="ERP Systems" active={statsActive} />
            <StatBlock
              count={2.5}
              label="Years Experience"
              active={statsActive}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div
            className="glass relative flex aspect-square w-full max-w-[380px] items-center justify-center rounded-[28px] shadow-glow transition-transform duration-200"
            style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            <img
              src="/me.jpeg"
              className="w-90 h-90 rounded-2xl bg-gradient-to-br from-primary to-accent bg-clip-text font-display text-[110px] font-bold text-transparent"
            />

            <div className="glass absolute -left-[8%] top-[8%] rounded-xl px-4 py-2.5 font-mono text-xs">
              const api = express()
            </div>
            <div className="glass absolute -right-[10%] bottom-[14%] rounded-xl px-4 py-2.5 font-mono text-xs">
              MongoDB ✓ connected
            </div>
            <div className="glass absolute -right-[14%] top-[46%] rounded-xl px-4 py-2.5 font-mono text-xs">
              Docker · Redis
            </div>
            <div className="glass absolute -left-[10%] top-[70%] rounded-xl px-4 py-2.5 font-mono text-xs">
              console.log("Youssef Alaa")
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-widest text-muted">
        <span>SCROLL</span>
        <div
          className="flex h-9 w-[22px] justify-center rounded-full border pt-1.5"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <motion.div
            animate={{ y: [0, 10], opacity: [1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-[7px] w-[3px] rounded-sm bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
