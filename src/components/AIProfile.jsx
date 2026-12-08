import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { data } from '../data'
import { mocks } from './Mocks'

/* ============================================================
   AI PRODUCT & CONVERSATIONAL UX — "Navy & Gold"
   A naval control room at night: deep navy, warm gold, ivory.
   Radar, sea charts, moonlit ocean, frosted glass with gold edges.
   Playfair Display italic (voice) + Space Grotesk (UI).
   ============================================================ */

const N = { ink: '#070D22', navy: '#0B1430', deep: '#0F1B3D', mid: '#16244F', gold: '#C9A24A', gold2: '#E9C46A', ivory: '#F3EBDD', line: 'rgba(233,196,106,.22)' }
const GOLD = 'linear-gradient(100deg, #9C7A2C 0%, #E9C46A 45%, #F7E2A8 60%, #C9A24A 100%)'
const SANS = { fontFamily: '"Space Grotesk", "Inter Tight", sans-serif' }
const SERIF = { fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600 }
const OCEAN = 'img/ai/contours.webp'
const PHOTO = 'img/ai/karthick-gold.webp'

const Gold = ({ children, className = '' }) => (
  <span className={className} style={{ background: GOLD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{children}</span>
)
const glass = 'border backdrop-blur-xl'
const glassStyle = { background: 'rgba(15,27,61,.55)', borderColor: N.line, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06), 0 30px 80px -40px rgba(0,0,0,.8)' }

function Words({ text, delay = 0, style, className = '' }) {
  return (
    <span className={className} style={style}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.14em] align-top">
          <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.85, delay: delay + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Kicker({ children, className = '' }) {
  return (
    <div className={`mb-5 flex items-center gap-3 text-[13px] font-medium ${className}`} style={{ ...SANS, color: N.gold2 }}>
      <span className="h-px w-10" style={{ background: N.gold }} />
      {children}
    </div>
  )
}

/* --------- sea-chart background (SVG) --------- */
function Chart({ className = '', opacity = 0.35 }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} style={{ opacity }} preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 800" aria-hidden>
      <defs>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke={N.gold} strokeOpacity=".18" strokeWidth="1" /></pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#grid)" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M-50 ${520 + k * 40} C 200 ${430 + k * 38}, 420 ${610 + k * 30}, 650 ${500 + k * 42} S 1050 ${430 + k * 36}, 1260 ${520 + k * 40}`} fill="none" stroke={N.gold} strokeOpacity={0.22 - k * 0.025} strokeWidth="1.2" />
      ))}
      <g transform="translate(1040 150)" stroke={N.gold} strokeOpacity=".4" fill="none">
        <circle r="70" /><circle r="52" strokeDasharray="2 6" />
        {Array.from({ length: 16 }).map((_, i) => <line key={i} x1="0" y1="-70" x2="0" y2={i % 4 ? -62 : -48} transform={`rotate(${i * 22.5})`} />)}
        <path d="M0 -60 L8 0 L0 60 L-8 0 Z" fill={N.gold} fillOpacity=".35" />
      </g>
    </svg>
  )
}

/* --------- radar (canvas) --------- */
function Radar({ className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf, a = -Math.PI / 2
    const blips = Array.from({ length: 9 }, (_, i) => ({ ang: (i * 2.4) % (Math.PI * 2), r: 0.3 + ((i * 37) % 60) / 100, life: 0 }))
    const size = () => { const d = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    size(); const ro = new ResizeObserver(size); ro.observe(c)
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 4
      ctx.strokeStyle = 'rgba(233,196,106,.28)'; ctx.lineWidth = 1
      for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.arc(cx, cy, (R * k) / 4, 0, 6.283); ctx.stroke() }
      ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke()
      for (let i = 0; i < 72; i++) { const t = (i / 72) * 6.283, l = i % 6 ? 6 : 14; ctx.beginPath(); ctx.moveTo(cx + Math.cos(t) * R, cy + Math.sin(t) * R); ctx.lineTo(cx + Math.cos(t) * (R - l), cy + Math.sin(t) * (R - l)); ctx.stroke() }
      // sweep
      const g = ctx.createConicGradient ? ctx.createConicGradient(a - 0.9, cx, cy) : null
      if (g) { g.addColorStop(0, 'rgba(233,196,106,0)'); g.addColorStop(0.14, 'rgba(233,196,106,.32)'); g.addColorStop(0.145, 'rgba(233,196,106,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a - 0.9, a); ctx.closePath(); ctx.fill() }
      ctx.strokeStyle = 'rgba(247,226,168,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke()
      blips.forEach((b) => {
        let d = (a - b.ang) % 6.283; if (d < 0) d += 6.283
        if (d < 0.05) b.life = 1
        if (b.life > 0) {
          const x = cx + Math.cos(b.ang) * R * b.r, y = cy + Math.sin(b.ang) * R * b.r
          ctx.fillStyle = `rgba(247,226,168,${b.life})`; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 6.283); ctx.fill()
          ctx.strokeStyle = `rgba(233,196,106,${b.life * 0.6})`; ctx.beginPath(); ctx.arc(x, y, 3.5 + (1 - b.life) * 14, 0, 6.283); ctx.stroke()
          b.life -= 0.006
        }
      })
      if (!reduce) a += 0.012
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [reduce])
  return <canvas ref={ref} className={className} aria-hidden />
}

/* ================= HERO ================= */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div className="absolute inset-0 -top-[6%] h-[112%] bg-cover bg-center" style={{ backgroundImage: `url(${OCEAN})`, y: bgY }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(7,13,34,.85) 0%, rgba(7,13,34,.35) 60%, rgba(7,13,34,.15) 100%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: `linear-gradient(transparent, ${N.ink})` }} />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-10 px-5 pb-32 pt-32 md:px-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ opacity: fade }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Kicker>AI Product Designer · Conversational UX</Kicker>
          </motion.div>
          <h1 className="leading-[0.95]">
            <span className="block text-[clamp(56px,8.6vw,138px)] tracking-[-0.02em]" style={SERIF}><Words text="Trusted AI," delay={0.5} style={{ background: GOLD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }} /></span>
            <span className="mt-2 block text-[clamp(34px,4.6vw,72px)] font-medium tracking-[-0.035em]" style={{ ...SANS, color: N.ivory }}><Words text="designed with care." delay={0.75} /></span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-7 max-w-lg text-lg leading-relaxed md:text-xl" style={{ color: 'rgba(243,235,221,.72)' }}>
            I designed 7 AI products for the Indian Navy’s AI centre: answers with sources, clear limits and a human in control, so people use AI with confidence from day one.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#ai-story" className="group relative overflow-hidden rounded-full px-7 py-4 text-sm font-bold" style={{ ...SANS, background: GOLD, color: N.ink }}>
              <span className="relative z-10">Explore the AI products</span>
              <span className="absolute inset-0 -translate-x-full bg-white/50 transition duration-700 group-hover:translate-x-full" />
            </a>
            <a href="#ai-chat" className={`rounded-full px-7 py-4 text-sm font-semibold ${glass}`} style={{ ...SANS, ...glassStyle, color: N.ivory }}>Ask my portfolio</a>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto h-[560px] w-full max-w-[460px] md:h-[620px]">
          {/* offset gold arch outline */}
          <motion.div initial={{ opacity: 0, x: 20, y: -20 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.7, duration: 1 }} className="absolute left-[12%] right-[2%] top-0 bottom-[6%] rounded-t-full border" style={{ borderColor: N.gold }} />
          {/* arch with photo */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }} className="absolute bottom-0 left-[4%] right-[10%] top-[6%] overflow-hidden rounded-t-full" style={{ background: `linear-gradient(180deg, ${N.mid} 0%, ${N.deep} 55%, ${N.ink} 100%)`, boxShadow: '0 60px 120px -40px rgba(0,0,0,.9)' }}>
            <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: `url(${OCEAN})` }} />
            <div className="absolute left-1/2 top-[28%] h-[55%] w-[80%] -translate-x-1/2 rounded-full opacity-50 blur-3xl" style={{ background: N.gold }} />
            <img src={PHOTO} alt="Karthickraja Velmurugan" className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2" />
            <div className="absolute inset-x-0 bottom-0 h-1/4" style={{ background: `linear-gradient(transparent, ${N.ink})` }} />
          </motion.div>
          {/* rotating badge */}
          <motion.div className="absolute -left-2 bottom-[14%] h-32 w-32 md:h-36 md:w-36" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>
            <svg viewBox="0 0 120 120" className="h-full w-full">
              <circle cx="60" cy="60" r="58" fill={N.ink} stroke={N.gold} strokeWidth="1" />
              <defs><path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
              <text fill={N.gold2} fontSize="10" style={{ fontFamily: 'Space Grotesk', fontWeight: 600 }}><textPath href="#ring" textLength="272" lengthAdjust="spacing">AI PRODUCT DESIGNER ✦ INDIAN NAVY ✦</textPath></text>
            </svg>
          </motion.div>
          <div className="pointer-events-none absolute -left-2 bottom-[14%] flex h-32 w-32 items-center justify-center text-3xl md:h-36 md:w-36" style={{ color: N.gold2 }}>✦</div>
          {/* glass cards */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0, y: [0, -8, 0] }} transition={{ delay: 1.5, y: { duration: 5, repeat: Infinity } }} className={`absolute -right-4 top-[22%] hidden w-60 rounded-2xl p-4 md:block ${glass}`} style={glassStyle}>
            <div className="text-[11px] font-semibold" style={{ ...SANS, color: N.gold2 }}>Answer with sources</div>
            <div className="mt-1.5 text-sm" style={{ color: N.ivory }}>Extinguishers are checked monthly<sup style={{ color: N.gold2 }}>[1]</sup></div>
            <div className="mt-2.5 rounded-lg border px-2.5 py-1.5 text-[11px]" style={{ borderColor: N.line, color: N.gold2 }}>Safety Manual · page 42 ↗</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0, y: [0, 8, 0] }} transition={{ delay: 1.8, y: { duration: 6, repeat: Infinity } }} className={`absolute -right-6 bottom-[16%] hidden w-52 rounded-2xl p-4 md:block ${glass}`} style={glassStyle}>
            <div className="flex justify-between text-[11px] font-semibold" style={{ ...SANS, color: N.gold2 }}><span>Human approval</span><span>Required</span></div>
            <div className="mt-2.5 flex gap-2 text-[11px]"><span className="rounded-full px-3 py-1" style={{ background: 'rgba(243,235,221,.1)', color: N.ivory }}>Edit</span><span className="rounded-full px-3 py-1 font-bold" style={{ background: GOLD, color: N.ink }}>Approve</span></div>
          </motion.div>
        </div>
      </div>

      <div className={`absolute inset-x-0 bottom-0 border-t ${glass}`} style={{ background: 'rgba(7,13,34,.55)', borderColor: N.line }}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-5 md:grid-cols-4 md:px-10">
          {[['7', 'AI products designed'], ['4', 'shown at India AI Impact Summit 2026'], ['50K+', 'documents made answerable'], ['20', 'languages, live in class']].map(([n, l], i) => (
            <motion.div key={l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + i * 0.1 }} className="flex items-baseline gap-3 border-white/5 py-5 md:border-l md:px-6 md:first:border-l-0">
              <span className="text-4xl md:text-5xl" style={SERIF}><Gold>{n}</Gold></span>
              <span className="text-xs leading-tight" style={{ color: 'rgba(243,235,221,.6)' }}>{l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= MARQUEE ================= */
function Marquee() {
  const items = ['Human-AI interaction', 'Trust & transparency', 'Conversational UX', 'RAG interfaces', 'Speech & translation', 'Computer vision', 'Guardrails', 'Human in the loop']
  return (
    <div className="relative overflow-hidden border-y py-7" style={{ borderColor: N.line, background: N.ink }}>
      <div className="flex w-max animate-marquee gap-12">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap text-3xl md:text-5xl" style={i % 2 ? SERIF : { ...SANS, fontWeight: 500, color: N.ivory }}>
            {i % 2 ? <Gold>{t}</Gold> : t}
            <span className="text-xl" style={{ color: N.gold }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ================= STICKY PRODUCT STORY ================= */
function Story({ onOpen }) {
  const suite = data.projects.filter((p) => p.suite)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [i, setI] = useState(0)
  useEffect(() => scrollYProgress.on('change', (v) => setI(Math.min(suite.length - 1, Math.floor(v * suite.length)))), [scrollYProgress, suite.length])
  const rot = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [12, 0, 0, -6])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const p = suite[i]
  const Mock = mocks[p.mock]
  return (
    <>
    <section className="relative space-y-20 px-5 py-20 lg:hidden" style={{ background: N.ink }}>
      {suite.map((q, k) => {
        const M = mocks[q.mock]
        return (
          <div key={q.id}>
            <div className="text-sm font-semibold" style={{ ...SANS, color: N.gold2 }}>0{k + 1} · {q.short}</div>
            <h2 className="mt-1 text-5xl" style={{ ...SERIF, color: N.ivory }}>{q.title}</h2>
            <p className="mt-3" style={{ color: 'rgba(243,235,221,.7)' }}>{q.summary}</p>
            <div className="theme-navy mt-6 rounded-[18px] border p-2" style={{ borderColor: N.line, background: '#050A1A' }}><M /></div>
            <button onClick={() => onOpen(q)} className="mt-5 rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ ...SANS, borderColor: N.gold, color: N.gold2 }}>Read the case study →</button>
          </div>
        )
      })}
    </section>
    <section id="ai-story" ref={ref} className="relative hidden lg:block" style={{ height: `${suite.length * 85}vh`, background: N.ink }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <Chart opacity={0.3} />
        <div className="absolute right-[-10%] top-1/2 h-[80vh] w-[80vh] -translate-y-1/2 rounded-full opacity-25 blur-[120px]" style={{ background: N.gold }} />
        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="mb-6 flex items-center gap-3 text-sm" style={{ ...SANS, color: 'rgba(243,235,221,.55)' }}>
              <span className="text-2xl" style={SERIF}><Gold>0{i + 1}</Gold></span>
              <div className="h-px w-24 bg-white/15"><motion.div className="h-px" style={{ width: bar, background: GOLD }} /></div>
              <span>0{suite.length}</span>
              <span className="ml-2">Shipped for the Indian Navy</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={p.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
                <div className="text-sm font-semibold" style={{ ...SANS, color: N.gold2 }}>{p.short}</div>
                <h2 className="mt-2 text-[clamp(52px,7vw,112px)] leading-[0.95]" style={{ ...SERIF, color: N.ivory }}>{p.title}</h2>
                <p className="mt-5 max-w-md text-lg" style={{ color: 'rgba(243,235,221,.7)' }}>{p.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.numbers.slice(0, 3).map((n) => (
                    <span key={n.label} className={`rounded-full px-4 py-2 text-sm ${glass}`} style={{ ...glassStyle, color: 'rgba(243,235,221,.8)' }}><b style={{ color: N.gold2 }}>{n.n}</b> {n.label}</span>
                  ))}
                </div>
                <button onClick={() => onOpen(p)} className="mt-8 rounded-full border px-6 py-3 text-sm font-semibold transition hover:bg-[#E9C46A] hover:text-[#070D22]" style={{ ...SANS, borderColor: N.gold, color: N.gold2 }}>Read the case study →</button>
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div style={{ rotateY: rot, transformPerspective: 1400 }} className="theme-navy relative">
            <div className="relative rounded-[22px] border p-2.5" style={{ borderColor: N.line, background: '#050A1A', boxShadow: '0 60px 140px -40px rgba(0,0,0,.9), 0 0 0 1px rgba(233,196,106,.08)' }}>
              <AnimatePresence mode="wait">
                <motion.div key={p.id} initial={{ opacity: 0, scale: 0.97, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }} transition={{ duration: 0.45 }}>
                  <Mock />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-2xl" style={{ background: 'linear-gradient(#2A3350, #121A33)' }} />
            <div className="mt-3 text-center text-xs" style={{ color: 'rgba(243,235,221,.4)' }}>Recreated mock with dummy data · real screens are confidential</div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
          {suite.map((s, k) => <i key={s.id} className="h-1.5 rounded-full transition-all duration-500" style={{ width: k === i ? 30 : 6, background: k === i ? N.gold2 : 'rgba(243,235,221,.25)' }} />)}
        </div>
      </div>
    </section>
    </>
  )
}

/* ================= AI DATA CENTRE MONITORING ================= */
function useTick(ms, n) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => { if (reduce) return; const t = setInterval(() => setI((x) => (x + 1) % n), ms); return () => clearInterval(t) }, [ms, n, reduce])
  return i
}
function DataCentre() {
  const t = useTick(1400, 1000)
  const racks = Array.from({ length: 48 }, (_, k) => {
    const v = (Math.sin(k * 1.7 + t * 0.6) + Math.sin(k * 0.4 + t * 0.3) + 2) / 4
    return k === 19 ? 0.97 : v
  })
  const pts = Array.from({ length: 40 }, (_, k) => 60 + Math.sin((k + t) * 0.45) * 18 + Math.sin((k + t) * 0.13) * 22)
  const path = pts.map((v, k) => `${k ? 'L' : 'M'}${(k / 39) * 600} ${160 - v}`).join(' ')
  const metric = (base, amp, k) => Math.round(base + Math.sin(t * 0.7 + k) * amp)
  const cards = [
    ['GPU utilisation', `${metric(78, 6, 1)}%`, 'across 384 GPUs'],
    ['Inference latency', `${metric(210, 25, 2)} ms`, 'p95 · all models'],
    ['Tokens per second', `${metric(18400, 900, 3).toLocaleString('en-IN')}`, 'live throughput'],
    ['Power draw', `${metric(412, 12, 4)} kW`, 'PUE 1.31'],
  ]
  const heat = (v) => (v > 0.9 ? '#FF6B5A' : v > 0.7 ? N.gold2 : v > 0.45 ? '#8FA3D9' : '#2A3B70')
  return (
    <section id="ai-dc" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36" style={{ background: N.navy }}>
      <Chart opacity={0.22} />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-12 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Kicker>AI infrastructure</Kicker>
            <h2 className="text-[clamp(40px,5.6vw,88px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
              <Words text="Watching the machines" /> <span style={SERIF}><Gold>that run the AI.</Gold></span>
            </h2>
          </div>
          <p className="text-lg" style={{ color: 'rgba(243,235,221,.65)' }}>An AI data centre monitoring dashboard: GPU racks, model servers, latency and power at a glance, with an AI assistant that explains every alert in plain words. Live demo with dummy data.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9 }} className={`rounded-[32px] p-4 md:p-6 ${glass}`} style={glassStyle}>
          <div className="mb-5 flex flex-wrap items-center gap-3 border-b pb-4" style={{ borderColor: N.line }}>
            <span className="flex items-center gap-2 text-sm font-semibold" style={{ ...SANS, color: N.ivory }}><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Data centre · Hall A</span>
            <span className="rounded-full px-3 py-1 text-xs" style={{ background: 'rgba(233,196,106,.12)', color: N.gold2 }}>All systems normal · 1 warning</span>
            <span className="ml-auto text-xs" style={{ color: 'rgba(243,235,221,.45)' }}>Updated live</span>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {cards.map(([l, v, s]) => (
              <div key={l} className="rounded-2xl border p-4" style={{ borderColor: N.line, background: 'rgba(7,13,34,.45)' }}>
                <div className="text-xs" style={{ color: 'rgba(243,235,221,.55)' }}>{l}</div>
                <div className="mt-1 text-3xl tabular-nums md:text-4xl" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>{v}</div>
                <div className="mt-1 text-[11px]" style={{ color: N.gold2 }}>{s}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1.1fr_1fr_0.9fr]">
            <div className="rounded-2xl border p-4" style={{ borderColor: N.line, background: 'rgba(7,13,34,.45)' }}>
              <div className="mb-3 flex justify-between text-xs" style={{ color: 'rgba(243,235,221,.6)' }}><span>GPU racks · heat map</span><span>48 racks</span></div>
              <div className="grid grid-cols-8 gap-1.5">
                {racks.map((v, k) => (
                  <div key={k} className="relative aspect-[3/4] rounded-[5px] transition-colors duration-700" style={{ background: heat(v), opacity: 0.35 + v * 0.65 }}>
                    {k === 19 && <span className="absolute -inset-1 animate-ping rounded-md border-2" style={{ borderColor: '#FF6B5A' }} />}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-3 text-[10px]" style={{ color: 'rgba(243,235,221,.5)' }}>
                {[['#2A3B70', 'Idle'], ['#8FA3D9', 'Normal'], [N.gold2, 'Busy'], ['#FF6B5A', 'Hot']].map(([c, l]) => <span key={l} className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm" style={{ background: c }} />{l}</span>)}
              </div>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: N.line, background: 'rgba(7,13,34,.45)' }}>
              <div className="mb-3 flex justify-between text-xs" style={{ color: 'rgba(243,235,221,.6)' }}><span>Requests per minute</span><span style={{ color: N.gold2 }}>live</span></div>
              <svg viewBox="0 0 600 170" className="h-40 w-full" preserveAspectRatio="none">
                <defs><linearGradient id="dcg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={N.gold2} stopOpacity=".45" /><stop offset="1" stopColor={N.gold2} stopOpacity="0" /></linearGradient></defs>
                {[40, 80, 120].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(243,235,221,.08)" />)}
                <path d={`${path} L600 170 L0 170 Z`} fill="url(#dcg)" />
                <path d={path} fill="none" stroke={N.gold2} strokeWidth="2.5" />
              </svg>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                {[['Sandarbh LLM', 'Healthy'], ['Speech model', 'Healthy'], ['Vision model', 'Busy']].map(([m, s]) => (
                  <div key={m} className="rounded-lg px-2 py-1.5" style={{ background: 'rgba(243,235,221,.05)', color: 'rgba(243,235,221,.75)' }}>{m}<div style={{ color: s === 'Busy' ? N.gold2 : '#6EE7B7' }}>● {s}</div></div>
                ))}
              </div>
            </div>
            <div className="flex flex-col rounded-2xl border p-4" style={{ borderColor: 'rgba(255,107,90,.4)', background: 'rgba(255,107,90,.06)' }}>
              <div className="text-xs font-semibold" style={{ color: '#FF8A7A' }}>⚠ Rack B-04 running hot · 84 °C</div>
              <div className="mt-3 flex-1 rounded-xl p-3 text-sm leading-relaxed" style={{ background: 'rgba(7,13,34,.55)', color: 'rgba(243,235,221,.85)' }}>
                <span className="mb-1 block text-[11px] font-semibold" style={{ color: N.gold2 }}>AI assistant explains</span>
                Cooling fan 3 slowed down 6 minutes ago. Two training jobs are pushing this rack to full load. Moving them to rack C-02 should bring it under 70 °C.
              </div>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full px-4 py-2 text-xs font-bold" style={{ background: GOLD, color: N.ink }}>Move 2 jobs</span>
                <span className="rounded-full border px-4 py-2 text-xs" style={{ borderColor: N.line, color: N.ivory }}>Open rack</span>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[['Status before detail', 'One glance tells the operator if anything needs attention, before any numbers.'], ['Alerts that explain', 'Every warning comes with the reason and a suggested fix, not just a red light.'], ['A human decides', 'The AI suggests moving jobs, but an operator approves the change.']].map(([t2, d], k) => (
            <motion.div key={t2} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} className="border-t pt-4" style={{ borderColor: N.gold }}>
              <div className="text-lg" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>{t2}</div>
              <p className="mt-1 text-sm" style={{ color: 'rgba(243,235,221,.6)' }}>{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= CAPABILITIES (glass bento over ocean image) ================= */
function Cell({ children, className = '', title, sub, delay = 0 }) {
  const ref = useRef(null)
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); ref.current.style.setProperty('--x', `${e.clientX - r.left}px`); ref.current.style.setProperty('--y', `${e.clientY - r.top}px`) }
  return (
    <motion.div ref={ref} onPointerMove={onMove} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay }}
      className={`group relative overflow-hidden rounded-[28px] p-6 ${glass} ${className}`} style={glassStyle}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(360px circle at var(--x) var(--y), rgba(233,196,106,.16), transparent 60%)' }} />
      <div className="relative flex h-full flex-col">
        <div className="flex-1">{children}</div>
        <div className="mt-5">
          <h3 className="text-2xl" style={{ ...SERIF, color: N.ivory }}>{title}</h3>
          <p className="mt-1 text-sm" style={{ color: 'rgba(243,235,221,.6)' }}>{sub}</p>
        </div>
      </div>
    </motion.div>
  )
}
function VisRAG() {
  const reduce = useReducedMotion()
  return (
    <div className="relative h-full min-h-[200px]">
      {[0, 1, 2, 3, 4].map((k) => (
        <motion.div key={k} className="absolute left-[4%] h-24 w-[72px] rounded-lg border" style={{ top: 6 + k * 24, rotate: -8 + k * 4, borderColor: N.line, background: 'rgba(243,235,221,.92)' }}
          animate={reduce ? {} : { x: [0, 170, 170], opacity: [1, 0.3, 0], scale: [1, 0.4, 0.2] }} transition={{ duration: 3, repeat: Infinity, delay: k * 0.6, ease: 'easeInOut' }}>
          {[0, 1, 2, 3].map((l) => <i key={l} className="mx-2 mt-2.5 block h-[4px] rounded" style={{ background: 'rgba(11,20,48,.35)' }} />)}
        </motion.div>
      ))}
      <div className="absolute right-[2%] top-1/2 grid -translate-y-1/2 grid-cols-8 gap-2">
        {Array.from({ length: 48 }).map((_, k) => (
          <motion.i key={k} className="block h-3.5 w-3.5 rounded" style={{ background: k % 3 ? N.gold2 : N.ivory }} animate={reduce ? {} : { opacity: [0.1, 0.95, 0.1] }} transition={{ duration: 2.4, repeat: Infinity, delay: (k % 8) * 0.12 + Math.floor(k / 8) * 0.1 }} />
        ))}
      </div>
    </div>
  )
}
function VisTokens() {
  const words = 'Your leave balance is 12 days. Three expire in March.'.split(' ')
  const i = useTick(260, words.length + 6)
  return (
    <div className="flex min-h-[140px] flex-wrap content-start gap-1.5">
      {words.map((w, k) => (
        <motion.span key={k} animate={{ opacity: k < i ? 1 : 0.1 }} className="rounded-md px-1.5 py-0.5 text-xl" style={{ ...SANS, color: N.ivory, background: k === i - 1 ? 'rgba(233,196,106,.25)' : 'transparent' }}>{w}</motion.span>
      ))}
    </div>
  )
}
function VisSpeech() {
  const langs = ['வணக்கம்', 'नमस्ते', 'నమస్కారం', 'ನಮಸ್ಕಾರ', 'নমস্কার', 'നമസ്കാരം', 'Hello']
  const i = useTick(1300, langs.length)
  const reduce = useReducedMotion()
  return (
    <div className="flex min-h-[140px] flex-col justify-between">
      <div className="flex h-16 items-center gap-[3px]">
        {Array.from({ length: 34 }).map((_, k) => <motion.i key={k} className="w-1 rounded-full" style={{ background: k % 3 ? N.gold2 : N.ivory }} animate={reduce ? { height: 18 } : { height: [6, 8 + ((k * 31) % 46), 6] }} transition={{ duration: 0.9 + (k % 5) * 0.12, repeat: Infinity }} />)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }} className="text-4xl font-bold" style={{ color: N.ivory }}>{langs[i]}</motion.div>
      </AnimatePresence>
    </div>
  )
}
function VisVision() {
  const reduce = useReducedMotion()
  const ppl = [[18, '0.97'], [52, '0.91'], [78, '0.88']]
  return (
    <div className="relative min-h-[210px] overflow-hidden rounded-2xl border" style={{ borderColor: N.line, background: 'linear-gradient(180deg,#121C3C,#050A1A)' }}>
      <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: 'repeating-linear-gradient(90deg, rgba(233,196,106,.08) 0 1px, transparent 1px 40px)' }} />
      {ppl.map(([x, c], k) => (
        <motion.div key={k} className="absolute bottom-[14%]" style={{ left: `${x}%` }} animate={reduce ? {} : { x: [0, 30, 0] }} transition={{ duration: 6 + k, repeat: Infinity, ease: 'easeInOut' }}>
          <svg width="34" height="80" viewBox="0 0 34 80"><circle cx="17" cy="10" r="8" fill="#3A4670" /><rect x="7" y="20" width="20" height="34" rx="9" fill="#3A4670" /><rect x="8" y="52" width="7" height="26" rx="3" fill="#3A4670" /><rect x="19" y="52" width="7" height="26" rx="3" fill="#3A4670" /></svg>
          <div className="absolute -inset-2 rounded-md border-2" style={{ borderColor: N.gold2, boxShadow: '0 0 14px rgba(233,196,106,.45)' }} />
          <span className="absolute -top-7 left-[-8px] whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: N.gold2, color: N.ink }}>person {c}</span>
        </motion.div>
      ))}
      <motion.div className="absolute inset-x-0 h-px" style={{ background: N.gold2, boxShadow: `0 0 12px ${N.gold2}` }} animate={reduce ? {} : { top: ['0%', '100%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
      <div className="absolute left-3 top-3 flex items-center gap-1.5 text-[10px] font-semibold" style={{ ...SANS, color: 'rgba(243,235,221,.7)' }}><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> CAM 03 · LIVE</div>
    </div>
  )
}
function VisGuard() {
  const i = useTick(1500, 3)
  const s = ['Checking policy', 'Checking access level', 'Safe to answer ✓'][i]
  return (
    <div className="flex min-h-[140px] items-center gap-5">
      <motion.svg width="74" height="86" viewBox="0 0 74 86" animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
        <path d="M37 3 L69 15 V42 C69 62 55 76 37 83 C19 76 5 62 5 42 V15 Z" fill="rgba(233,196,106,.12)" stroke={N.gold2} strokeWidth="3" />
        <path d="M24 43 l9 9 l18 -20" fill="none" stroke={N.ivory} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
      <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="text-xl" style={{ ...SERIF, color: N.gold2 }}>{s}</motion.div></AnimatePresence>
    </div>
  )
}
function VisHuman() {
  const i = useTick(1600, 3)
  return (
    <div className="min-h-[140px]">
      <div className="rounded-xl border p-3 text-sm" style={{ borderColor: N.line, background: 'rgba(7,13,34,.4)', color: N.ivory }}>Q3. Explain two causes of engine overheating.<div className="mt-1 text-[11px]" style={{ color: 'rgba(243,235,221,.45)' }}>AI draft · Bloom level: Understand</div></div>
      <div className="mt-3 flex gap-2">
        {['Edit', 'Reject', 'Approve'].map((b, k) => <span key={b} className="rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-300" style={{ ...SANS, background: k === 2 && i === 2 ? N.gold2 : 'rgba(243,235,221,.08)', color: k === 2 && i === 2 ? N.ink : 'rgba(243,235,221,.7)', transform: k === 2 && i === 2 ? 'scale(1.08)' : 'none' }}>{b}</span>)}
      </div>
    </div>
  )
}
function Capabilities() {
  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="absolute inset-0 bg-cover bg-fixed bg-center" style={{ backgroundImage: `url(${OCEAN})` }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(7,13,34,.92), rgba(7,13,34,.55) 40%, rgba(7,13,34,.9))' }} />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Kicker>What I design for</Kicker>
            <h2 className="text-[clamp(40px,5.6vw,88px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
              <Words text="Every kind of AI needs" /> <span style={SERIF}><Gold>its own interface.</Gold></span>
            </h2>
          </div>
          <p className="text-lg" style={{ color: 'rgba(243,235,221,.65)' }}>I know how each type of AI works well enough to design for its strengths and its failures. Move your cursor across the cards.</p>
        </div>
        <div className="grid auto-rows-[minmax(250px,auto)] gap-4 md:grid-cols-6">
          <Cell className="md:col-span-4" title="Retrieval (RAG)" sub="Documents become searchable knowledge; design shows which ones were used."><VisRAG /></Cell>
          <Cell className="md:col-span-2" title="LLM streaming" sub="Answers appear as they're written, with a stop button." delay={0.08}><VisTokens /></Cell>
          <Cell className="md:col-span-2" title="Speech & translation" sub="One lecture, 20 languages, live." delay={0.04}><VisSpeech /></Cell>
          <Cell className="md:col-span-4" title="Computer vision" sub="Detect, track and explain, with confidence shown, not hidden." delay={0.1}><VisVision /></Cell>
          <Cell className="md:col-span-3" title="Guardrails" sub="Safety checks that explain themselves in plain words."><VisGuard /></Cell>
          <Cell className="md:col-span-3" title="Human in the loop" sub="AI drafts. A person decides." delay={0.08}><VisHuman /></Cell>
        </div>
      </div>
    </section>
  )
}

/* ================= PIPELINE ================= */
const pipes = {
  'GenAI · RAG + LLM': { used: 'Sandarbh.AI · I, Saras', steps: ['Documents', 'Chunk & embed', 'Retrieve', 'LLM', 'Guardrails', 'Answer + sources'], design: { 2: 'Show which documents were used, so users can check', 3: 'Stream the answer, with a clear stop button', 4: 'Explain refusals in plain words', 5: 'Feedback buttons to flag wrong answers' } },
  'Speech AI': { used: 'Echonote · Prashikshan', steps: ['Audio in', 'Speech-to-text', 'Speaker labels', 'Translate', 'Summarise', 'Captions · DOCX'], design: { 1: 'Keep live captions steady while the AI corrects itself', 2: 'Let users rename speakers', 3: 'Pick the language once; everything follows', 5: 'Link every line back to the audio' } },
  'Computer Vision': { used: 'Third Eye', steps: ['Cameras', 'Detect', 'Re-identify', 'Map', 'Search', 'Path'], design: { 1: 'Show detection confidence, not just a box', 3: 'One map instead of a wall of screens', 4: 'Ask in plain words, no filters', 5: 'Every point opens the matching video' } },
}
function Pipeline() {
  const names = Object.keys(pipes)
  const [k, setK] = useState(names[0])
  const p = pipes[k]
  const [hi, setHi] = useState(null)
  const reduce = useReducedMotion()
  return (
    <section id="ai-pipeline" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36" style={{ background: N.ink }}>
      <Chart opacity={0.2} />
      <div className="relative mx-auto max-w-[1400px]">
        <Kicker>Pipeline literacy</Kicker>
        <h2 className="max-w-5xl text-[clamp(40px,5.6vw,88px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
          <Words text="I know the pipeline, so I know" /> <span style={SERIF}><Gold>where design matters.</Gold></span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {names.map((n) => (
            <button key={n} onClick={() => { setK(n); setHi(null) }} className="relative rounded-full border px-5 py-2.5 text-sm font-semibold transition" style={{ ...SANS, borderColor: N.line, color: k === n ? N.ink : 'rgba(243,235,221,.75)' }}>
              {k === n && <motion.span layoutId="pp" className="absolute inset-0 rounded-full" style={{ background: GOLD }} />}
              <span className="relative">{n}</span>
            </button>
          ))}
          <span className="ml-auto text-sm" style={{ color: 'rgba(243,235,221,.5)' }}>Used in <b style={{ color: N.gold2 }}>{p.used}</b></span>
        </div>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[44px] hidden h-px md:block" style={{ background: N.line }} />
          {!reduce && <motion.div key={k} className="absolute top-[42px] hidden h-[5px] w-40 rounded-full md:block" style={{ background: `linear-gradient(90deg, transparent, ${N.gold2}, transparent)` }} animate={{ left: ['-10%', '100%'] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }} />}
          <div className="grid grid-cols-2 gap-6 md:grid-cols-6">
            {p.steps.map((s, i) => {
              const d = p.design[i]
              return (
                <motion.button key={k + s} onMouseEnter={() => setHi(i)} onFocus={() => setHi(i)} onClick={() => setHi(i)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="text-left">
                  <div className="relative mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full border backdrop-blur md:mx-0" style={{ borderColor: hi === i ? N.gold2 : N.line, background: d ? 'radial-gradient(circle, rgba(233,196,106,.22), rgba(15,27,61,.9) 70%)' : 'rgba(15,27,61,.9)', boxShadow: hi === i ? '0 0 40px rgba(233,196,106,.35)' : 'none' }}>
                    <span className="text-3xl" style={SERIF}><Gold>{String(i + 1).padStart(2, '0')}</Gold></span>
                    {d && <span className="absolute -right-1 -top-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={{ background: N.gold2, color: N.ink }}>design</span>}
                  </div>
                  <div className="mt-4 text-center text-base font-medium md:text-left" style={{ ...SANS, color: N.ivory }}>{s}</div>
                </motion.button>
              )
            })}
          </div>
          <div className={`mt-10 min-h-[84px] rounded-3xl p-6 ${glass}`} style={glassStyle}>
            <AnimatePresence mode="wait">
              {hi !== null && p.design[hi] ? (
                <motion.div key={k + hi} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-wrap items-baseline gap-4">
                  <span className="text-sm font-semibold" style={{ ...SANS, color: N.gold2 }}>Where I design →</span>
                  <span className="text-2xl" style={{ ...SERIF, color: N.ivory }}>{p.design[hi]}</span>
                </motion.div>
              ) : (
                <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg" style={{ color: 'rgba(243,235,221,.55)' }}>Hover or tap a step marked <b style={{ color: N.gold2 }}>design</b> to see what I add there.</motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= PATTERNS: ivory stacking cards ================= */
const patterns = [
  ['Answers with sources', 'Every claim links to the exact document and page. Trust is earned, not asked for.', 'source'],
  ['Honest confidence', 'Uncertainty is shown in plain words. Low confidence asks the user to confirm.', 'conf'],
  ['Human in the loop', 'The AI drafts questions, minutes and reports. A person approves before anything is saved.', 'human'],
  ['Graceful refusals', 'When the AI can’t help, it says why and offers the next step, never a silent failure.', 'refuse'],
  ['Feedback that teaches', 'One tap tells the team which answers were wrong, so the product keeps improving.', 'fb'],
]
function PatternVisual({ kind }) {
  const box = { background: '#fff', border: '1px solid rgba(11,20,48,.1)' }
  if (kind === 'source') return (
    <div className="space-y-3">
      <p className="text-xl" style={{ color: N.navy }}>Extinguishers are checked monthly<sup style={{ color: '#9C7A2C' }}>[1]</sup> and serviced every year<sup style={{ color: '#9C7A2C' }}>[2]</sup>.</p>
      {['Safety Manual · page 42', 'Fire Order 2023 · section 3.1'].map((s, i) => <motion.div key={s} whileHover={{ x: 8 }} className="flex items-center gap-3 rounded-2xl p-4" style={{ ...box, color: N.navy }}><span className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold" style={{ background: N.navy, color: N.gold2 }}>{i + 1}</span>{s}<span className="ml-auto opacity-40">open ↗</span></motion.div>)}
    </div>
  )
  if (kind === 'conf') return (
    <div className="space-y-5">{[['Gate 2 · 10:42', 96], ['Corridor · 10:43', 71], ['Store · 10:44', 32]].map(([t, v]) => (
      <div key={t}><div className="mb-1.5 flex justify-between text-sm" style={{ color: N.navy }}><span>{t}</span><span style={{ color: v < 50 ? '#C0392B' : '#9C7A2C' }}>{v < 50 ? 'Low · please confirm' : v < 80 ? 'Medium' : 'High'}</span></div>
        <div className="h-2.5 rounded-full" style={{ background: 'rgba(11,20,48,.08)' }}><motion.div className="h-full rounded-full" initial={{ width: 0 }} whileInView={{ width: `${v}%` }} transition={{ duration: 1.2 }} style={{ background: v < 50 ? '#E07A5F' : GOLD }} /></div></div>))}
    </div>
  )
  if (kind === 'human') return (
    <div className="rounded-2xl p-5" style={box}>
      <div className="text-xs font-semibold" style={{ color: '#9C7A2C' }}>AI draft · minutes of meeting</div>
      <ul className="mt-3 space-y-2" style={{ color: N.navy }}><li>✓ Drill moved to Thursday morning</li><li>✓ Lt. B to update the schedule</li><li>✓ Final report due Friday</li></ul>
      <div className="mt-5 flex gap-2"><span className="rounded-full px-5 py-2 text-sm" style={{ background: 'rgba(11,20,48,.06)', color: N.navy }}>Edit</span><motion.span animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.6, repeat: Infinity }} className="rounded-full px-5 py-2 text-sm font-bold" style={{ background: N.navy, color: N.gold2 }}>Approve & export</motion.span></div>
    </div>
  )
  if (kind === 'refuse') return (
    <div className="rounded-2xl p-5" style={{ background: '#FFF6F2', border: '1px solid rgba(224,122,95,.35)' }}>
      <div className="text-sm font-bold" style={{ color: '#C0392B' }}>I can’t share this document</div>
      <p className="mt-2 text-lg" style={{ color: N.navy }}>It’s restricted to a higher access level. You can request access from your unit officer.</p>
      <span className="mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold" style={{ background: N.navy, color: N.gold2 }}>Request access →</span>
    </div>
  )
  return <Feedback />
}
function Feedback() {
  const [v, setV] = useState(null)
  return (
    <div>
      <p className="text-xl" style={{ color: N.navy }}>Was this answer helpful?</p>
      <div className="mt-4 flex gap-3">{['👍 Yes', '👎 No'].map((e) => <motion.button key={e} whileTap={{ scale: 0.9 }} onClick={() => setV(e)} className="rounded-full border-2 px-6 py-3 text-lg transition" style={{ borderColor: v === e ? N.navy : 'rgba(11,20,48,.15)', background: v === e ? N.navy : '#fff', color: v === e ? N.gold2 : N.navy }}>{e}</motion.button>)}</div>
      <AnimatePresence>{v && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4" style={{ color: '#9C7A2C' }}>{v.includes('Yes') ? 'Thanks! That helps the team keep good answers.' : 'Thanks. Was it outdated, wrong, or missing a source?'}</motion.p>}</AnimatePresence>
      <p className="mt-6 text-sm" style={{ color: 'rgba(11,20,48,.45)' }}>Go on, try it.</p>
    </div>
  )
}
function PatternCard({ p, i, total }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const [t, d, kind] = p
  return (
    <div ref={ref} className="sticky h-[80vh]" style={{ top: `${96 + i * 22}px` }}>
      <motion.div style={{ scale, background: N.ivory, boxShadow: '0 40px 100px -40px rgba(0,0,0,.8)' }} className="relative grid h-[min(560px,72vh)] origin-top overflow-hidden rounded-[36px] md:grid-cols-2">
        <div className="absolute inset-3 rounded-[28px] border" style={{ borderColor: 'rgba(156,122,44,.35)' }} />
        <div className="relative flex flex-col justify-between p-8 md:p-12">
          <div className="flex items-start justify-between">
            <span className="text-[110px] leading-none md:text-[150px]" style={{ ...SERIF, color: 'transparent', WebkitTextStroke: '1.5px #9C7A2C' }}>0{i + 1}</span>
            <span className="mt-4 text-sm font-semibold" style={{ ...SANS, color: 'rgba(11,20,48,.45)' }}>{i + 1} / {total}</span>
          </div>
          <div>
            <h3 className="text-4xl leading-[1] md:text-6xl" style={{ ...SERIF, color: N.navy }}>{t}</h3>
            <p className="mt-4 max-w-md text-lg" style={{ color: 'rgba(11,20,48,.65)' }}>{d}</p>
          </div>
        </div>
        <div className="relative flex items-center p-8 md:p-12" style={{ background: 'rgba(11,20,48,.04)' }}>
          <div className="w-full"><PatternVisual kind={kind} /></div>
        </div>
      </motion.div>
    </div>
  )
}
function Patterns() {
  return (
    <section id="ai-patterns" className="relative px-5 pt-28 md:px-10 md:pt-36" style={{ background: N.navy }}>
      <div className="relative mx-auto max-w-[1400px]">
        <Kicker>Conversational UX playbook</Kicker>
        <h2 className="mb-16 max-w-5xl text-[clamp(40px,5.6vw,88px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
          <Words text="Five patterns that make AI" /> <span style={SERIF}><Gold>feel safe to use.</Gold></span>
        </h2>
        {patterns.map((p, i) => <PatternCard key={p[0]} p={p} i={i} total={patterns.length} />)}
      </div>
    </section>
  )
}

/* ================= CHAT ================= */
const answers = [
  { q: 'What AI products have you designed?', k: ['product', 'built', 'design', 'work', 'project', 'navy'], a: 'I designed 7 AI-powered apps for the Indian Navy’s AI centre. Four were shown at the India AI Impact Summit 2026: Sandarbh.AI, Echonote, Prashikshan and Third Eye. I also designed I, Saras, a live AI mentor for UPSC aspirants.', src: [['AI products', '#ai-story'], ['isaras.ai', 'https://isaras.ai/']] },
  { q: 'How do you make AI trustworthy?', k: ['trust', 'how', 'principle', 'approach', 'safe'], a: 'Show where every answer came from, say clearly what the AI can’t do, let a person approve anything important, make checking the AI one click, and explain refusals in plain words.', src: [['Patterns', '#ai-patterns']] },
  { q: 'Do you understand the AI pipeline?', k: ['pipeline', 'rag', 'llm', 'model', 'vision', 'speech', 'understand', 'technical', 'data', 'gpu'], a: 'Yes, at the flow level. I work closely with AI engineers, so I know how RAG retrieves before an LLM answers, how speech becomes translated text, and how vision tracks people. That tells me where loading, uncertainty, errors and trust need design.', src: [['Pipeline', '#ai-pipeline']] },
  { q: 'Are you available?', k: ['available', 'join', 'hire', 'resume', 'cv', 'contact', 'email', 'notice'], a: 'Yes, I can join immediately, and I’m open to relocating anywhere in India. My résumé and email are just below.', src: [['Résumé (PDF)', 'Karthickraja_Velmurugan_UIUX_Product_Designer_Resume.pdf'], ['Email me', `mailto:${data.person.email}`]] },
]
function Stream({ text, onDone }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? text.length : 0)
  useEffect(() => {
    if (reduce) { setN(text.length); onDone?.(); return }
    setN(0)
    const t = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(t); onDone?.(); return v } return v + 2 }), 14)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])
  return <>{text.slice(0, n)}{n < text.length && <span className="ml-0.5 inline-block h-5 w-2 translate-y-1 animate-pulse" style={{ background: N.gold2 }} />}</>
}
function Chat() {
  const [log, setLog] = useState([])
  const [busy, setBusy] = useState(false)
  const [text, setText] = useState('')
  const box = useRef(null), list = useRef(null)
  const seen = useInView(box, { once: true, margin: '-200px' })
  const ask = (item, asked) => {
    if (busy) return
    setBusy(true)
    setLog((l) => [...l, { me: asked || item.q }, { thinking: true }])
    setTimeout(() => setLog((l) => [...l.slice(0, -1), { ai: item }]), 900)
  }
  useEffect(() => { if (seen && !log.length) ask(answers[0]) // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen])
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [log])
  const submit = (e) => {
    e.preventDefault()
    const t = text.trim().toLowerCase(); if (!t) return
    const hit = answers.find((a) => a.k.some((k) => t.includes(k))) || { a: 'Good question! This is a scripted demo, not a live AI, so I can only answer a few things here. Try a suggestion, or email me and I’ll reply personally.', src: [['Email me', `mailto:${data.person.email}`]] }
    ask(hit, text.trim()); setText('')
  }
  return (
    <section id="ai-chat" ref={box} className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${OCEAN})` }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(11,20,48,1), rgba(7,13,34,.7) 50%, rgba(7,13,34,.95))' }} />
      <div className="relative mx-auto max-w-4xl text-center">
        <Kicker className="justify-center">Conversational UX, live</Kicker>
        <h2 className="text-[clamp(44px,6vw,96px)] leading-[0.98]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}><Words text="Ask my" /> <span style={SERIF}><Gold>portfolio.</Gold></span></h2>
        <p className="mt-4" style={{ color: 'rgba(243,235,221,.55)' }}>A scripted demo, built with the same patterns I use in real AI products.</p>
      </div>
      <div className="relative mx-auto mt-12 max-w-3xl">
        <div className="absolute -inset-[1px] rounded-[33px]" style={{ background: GOLD, opacity: 0.6 }} />
        <div className="relative overflow-hidden rounded-[32px] backdrop-blur-2xl" style={{ background: 'rgba(11,20,48,.82)' }}>
          <div className="flex items-center gap-3 border-b px-6 py-4" style={{ borderColor: N.line }}>
            <img src={PHOTO} alt="" className="h-10 w-10 rounded-full object-cover object-top" style={{ boxShadow: `0 0 0 2px ${N.gold}` }} />
            <div className="text-left"><div className="text-sm font-semibold" style={{ ...SANS, color: N.ivory }}>Karthick’s portfolio assistant</div><div className="text-xs" style={{ color: 'rgba(243,235,221,.45)' }}>Scripted demo · no real AI call</div></div>
            <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-300"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />online</span>
          </div>
          <div ref={list} className="h-[360px] space-y-5 overflow-y-auto px-6 py-6 text-left no-scrollbar" aria-live="polite">
            {log.map((m, i) => m.me ? (
              <motion.div key={i} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="ml-auto w-fit max-w-[80%] rounded-3xl rounded-br-lg px-5 py-3 text-[15px] font-medium" style={{ background: GOLD, color: N.ink }}>{m.me}</motion.div>
            ) : m.thinking ? (
              <div key={i} className="flex gap-1.5 pl-1">{[0, 1, 2].map((d) => <motion.i key={d} className="h-2.5 w-2.5 rounded-full" style={{ background: N.gold2 }} animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />)}</div>
            ) : (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[90%] text-[17px] leading-relaxed" style={{ color: 'rgba(243,235,221,.9)' }}>
                <Stream text={m.ai.a} onDone={() => setBusy(false)} />
                <div className="mt-3 flex flex-wrap gap-2">{m.ai.src.map(([t, h]) => <a key={t} href={h} target={h.startsWith('http') || h.endsWith('.pdf') ? '_blank' : undefined} rel="noreferrer" className="rounded-full border px-3 py-1 text-xs font-semibold transition hover:bg-white/5" style={{ borderColor: N.line, color: N.gold2 }}>↗ {t}</a>)}</div>
              </motion.div>
            ))}
          </div>
          <div className="border-t p-4" style={{ borderColor: N.line }}>
            <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar">{answers.map((a) => <button key={a.q} disabled={busy} onClick={() => ask(a)} className="shrink-0 rounded-full border px-4 py-2 text-xs transition hover:border-[#E9C46A] disabled:opacity-40" style={{ borderColor: N.line, color: 'rgba(243,235,221,.8)' }}>{a.q}</button>)}</div>
            <form onSubmit={submit} className="flex items-center gap-2 rounded-2xl border px-4 py-2.5" style={{ borderColor: N.line, background: 'rgba(7,13,34,.5)' }}>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything about my AI work…" aria-label="Ask my portfolio" className="flex-1 bg-transparent text-base outline-none placeholder:text-white/30" style={{ color: N.ivory }} />
              <button disabled={busy} aria-label="Send" className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold disabled:opacity-40" style={{ background: GOLD, color: N.ink }}>↑</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= I, SARAS + CTA ================= */
function Saras({ onOpen }) {
  const s = data.projects.find((p) => p.id === 'aimentor')
  if (!s) return null
  return (
    <section className="px-5 py-20 md:px-10" style={{ background: N.ink }}>
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] p-8 md:p-14" style={{ background: N.ivory }}>
        <div className="absolute inset-3 rounded-[32px] border" style={{ borderColor: 'rgba(156,122,44,.4)' }} />
        <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold" style={{ ...SANS, background: N.navy, color: N.gold2 }}><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Live product · EdTech AI</div>
            <h3 className="mt-5 text-[clamp(40px,5.5vw,84px)] leading-[0.98]" style={{ ...SERIF, color: N.navy }}>I, Saras. <span style={{ ...SANS, fontStyle: 'normal', fontWeight: 500 }}>An AI teacher for UPSC.</span></h3>
            <p className="mt-4 max-w-xl text-lg" style={{ color: 'rgba(11,20,48,.7)' }}>AI mentor with step-by-step answers and voice mode, 1,592+ previous-year questions, mock tests, and Hindi and Tamil support.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="https://isaras.ai/" target="_blank" rel="noreferrer" className="rounded-full px-7 py-4 text-sm font-bold" style={{ ...SANS, background: N.navy, color: N.gold2 }}>Visit isaras.ai ↗</a>
            <button onClick={() => onOpen(s)} className="rounded-full border-2 px-7 py-4 text-sm font-bold" style={{ ...SANS, borderColor: N.navy, color: N.navy }}>Case study →</button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
function CTA() {
  const P = data.person
  return (
    <section className="relative overflow-hidden px-5 pb-40 pt-32 md:px-10">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${OCEAN})` }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #070D22 0%, rgba(7,13,34,.35) 45%, rgba(7,13,34,.85))' }} />
      <div className="relative mx-auto max-w-5xl text-center">
        <h2 className="leading-[0.95]">
          <span className="block text-[clamp(44px,7vw,110px)] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}><Words text="Let’s build" /></span>
          <span className="block text-[clamp(60px,10vw,170px)]" style={SERIF}><Gold>trusted AI.</Gold></span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg" style={{ color: 'rgba(243,235,221,.7)' }}>Available to join immediately · Open to relocate anywhere in India</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${P.email}`} className="rounded-full px-8 py-4 font-bold" style={{ ...SANS, background: GOLD, color: N.ink }}>{P.email}</a>
          <a href={P.linkedin} target="_blank" rel="noreferrer" className={`rounded-full px-8 py-4 font-semibold ${glass}`} style={{ ...SANS, ...glassStyle, color: N.ivory }}>LinkedIn ↗</a>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className={`rounded-full px-8 py-4 font-semibold ${glass}`} style={{ ...SANS, ...glassStyle, color: N.ivory }}>Résumé</a>
        </div>
        <p className="mt-16 text-xs" style={{ color: 'rgba(243,235,221,.35)' }}>© {new Date().getFullYear()} {P.name} · Designed & built by me</p>
      </div>
    </section>
  )
}


/* ================= SUMMIT EXPO HIGHLIGHT ================= */
function Expo() {
  const suite = data.projects.filter((p) => p.suite)
  const P = data.person
  return (
    <section id="ai-expo" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40" style={{ background: N.ink }}>
      <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: `url(${OCEAN})` }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 70% at 30% 50%, rgba(7,13,34,.4), #070D22 85%)' }} />
      {/* spotlight beams */}
      <div className="pointer-events-none absolute -top-20 left-[18%] h-[120%] w-40 origin-top rotate-[14deg] opacity-25 blur-2xl" style={{ background: `linear-gradient(${N.gold2}, transparent 70%)` }} />
      <div className="pointer-events-none absolute -top-20 left-[38%] h-[120%] w-32 origin-top -rotate-[10deg] opacity-20 blur-2xl" style={{ background: `linear-gradient(${N.gold2}, transparent 70%)` }} />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-20 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative mb-16 lg:mb-0">
          <motion.div initial={{ opacity: 0, x: -20, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="absolute -left-4 -top-4 bottom-4 right-4 rounded-[30px] border" style={{ borderColor: N.gold }} />
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="relative overflow-hidden rounded-[28px]" style={{ boxShadow: '0 60px 120px -40px rgba(0,0,0,.9)' }}>
            <img src="img/ai/expo.webp" alt="Karthickraja at the Indian Navy display, India AI Impact Summit 2026, with Sandarbh and Third Eye screens" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 p-5" style={{ background: 'linear-gradient(transparent, rgba(7,13,34,.9))' }}>
              <span className="text-xs font-semibold" style={{ ...SANS, color: N.gold2 }}>India AI Impact Summit 2026 · Indian Navy display</span>
            </div>
          </motion.div>
          {/* event pass */}
          <motion.div initial={{ opacity: 0, y: -80, rotate: -8 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 70, damping: 12 }} whileHover={{ rotate: 0, scale: 1.02 }} className="absolute -bottom-16 -right-2 hidden w-[210px] sm:block md:-right-10 md:w-[250px]">
          <div className="mx-auto h-16 w-5" style={{ background: `repeating-linear-gradient(45deg, ${N.gold} 0 6px, #9C7A2C 6px 12px)` }} />
          <div className="relative -mt-2 overflow-hidden rounded-[22px] p-4" style={{ background: N.ivory, boxShadow: '0 50px 120px -30px rgba(0,0,0,.9)' }}>
            <div className="absolute left-1/2 top-3 h-2.5 w-14 -translate-x-1/2 rounded-full" style={{ background: 'rgba(11,20,48,.15)' }} />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.2em]" style={{ ...SANS, color: '#9C7A2C' }}>INDIA AI IMPACT SUMMIT</span>
              <span className="text-lg" style={{ ...SERIF, color: N.navy }}>2026</span>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <img src={PHOTO} alt="" className="h-16 w-16 rounded-xl object-cover object-top" style={{ boxShadow: `0 0 0 3px ${N.gold}` }} />
              <div>
                <div className="text-lg leading-tight" style={{ ...SERIF, color: N.navy }}>{P.first}</div>
                <div className="text-sm" style={{ color: 'rgba(11,20,48,.65)' }}>UI/UX Designer</div>
                <div className="mt-1 text-xs font-semibold" style={{ color: '#9C7A2C' }}>Indian Navy · AI products</div>
              </div>
            </div>
            <div className="mt-6 rounded-xl py-3 text-center text-sm font-bold tracking-[0.25em]" style={{ ...SANS, background: N.navy, color: N.gold2 }}>EXHIBITOR</div>
            <div className="mt-4 flex justify-between">
              {Array.from({ length: 26 }).map((_, k) => <i key={k} className="h-8" style={{ width: k % 3 ? 2 : 4, background: N.navy }} />)}
            </div>
          </div>
        </motion.div>

        </div>

        <div>
          <Kicker>On the national stage</Kicker>
          <h2 className="text-[clamp(40px,5.4vw,84px)] leading-[1] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
            <Words text="I represented the Indian Navy’s" /> <span style={SERIF}><Gold>AI products at the Summit Expo.</Gold></span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: 'rgba(243,235,221,.75)' }}>
            At the India AI Impact Summit 2026 Expo, I stood at the Indian Navy display and explained our AI products to visitors: officers, students, founders and families. Explaining AI to people from every background taught me the real test of design: if I can’t explain it in one sentence, the interface isn’t simple enough yet.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4">
            {suite.map((p, k) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + k * 0.1 }} whileHover={{ y: -6 }} className={`rounded-2xl p-4 ${glass}`} style={glassStyle}>
                <div className="text-xs" style={{ color: N.gold2 }}>Exhibit 0{k + 1}</div>
                <div className="mt-1 text-xl leading-tight" style={{ ...SERIF, color: N.ivory }}>{p.title}</div>
                <div className="mt-2 text-xs" style={{ color: 'rgba(243,235,221,.6)' }}>{p.short}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm" style={{ color: 'rgba(243,235,221,.7)' }}>
            {['Explained AI to non-technical visitors', 'Live product demos', 'Represented the Indian Navy'].map((t) => (
              <span key={t} className="flex items-center gap-2"><span style={{ color: N.gold2 }}>✦</span>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= AI CHANGED HOW I DESIGN + FUNNY NOTES ================= */
const shifts = [
  ['Drawing screens', 'Designing behaviour'],
  ['The happy path', 'Every way it can fail'],
  ['Fixed content', 'Answers that change every time'],
  ['Lorem ipsum in mockups', 'Real model outputs in prototypes'],
  ['Hand off and move on', 'Test, measure, tune with engineers'],
]
const notes = [
  'AI is confident even when it’s wrong. Good design adds “I’m not sure.”',
  'Hallucination is a fancy word for “it made that up.” Show the sources.',
  'The best AI feature I ever designed? The Undo button.',
  'A 12-second spinner isn’t magic. It’s anxiety. Stream the answer.',
  'If the AI needs a user manual, the design isn’t finished.',
  'AI won’t replace designers. Designers who understand AI will replace the ones who don’t.',
]
function Perspective() {
  const area = useRef(null)
  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36" style={{ background: N.navy }}>
      <Chart opacity={0.18} />
      <div className="relative mx-auto max-w-[1400px]">
        <Kicker>Perspective</Kicker>
        <h2 className="max-w-5xl text-[clamp(40px,5.6vw,88px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
          <Words text="AI changed what a designer" /> <span style={SERIF}><Gold>actually designs.</Gold></span>
        </h2>

        <div className="mt-14 overflow-hidden rounded-[28px] border" style={{ borderColor: N.line }}>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b px-6 py-4 text-xs font-semibold md:px-10" style={{ ...SANS, borderColor: N.line, color: 'rgba(243,235,221,.5)' }}>
            <span>Before AI, I designed…</span><span /><span className="text-right" style={{ color: N.gold2 }}>Now I design…</span>
          </div>
          {shifts.map(([a, b], k) => (
            <motion.div key={a} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: k * 0.08 }} className="group grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-b px-6 py-5 transition hover:bg-white/[.03] md:px-10" style={{ borderColor: 'rgba(233,196,106,.1)' }}>
              <span className="text-lg line-through decoration-1 md:text-2xl" style={{ ...SANS, color: 'rgba(243,235,221,.4)' }}>{a}</span>
              <motion.span className="text-2xl" style={{ color: N.gold }} initial={{ x: -10, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + k * 0.08 }}>→</motion.span>
              <span className="text-right text-xl md:text-3xl" style={{ ...SERIF, color: N.ivory }}>{b}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-4xl md:text-5xl" style={{ ...SERIF, color: N.ivory }}>Notes from my design desk</h3>
          <span className="text-sm" style={{ color: N.gold2 }}>Drag them around, they won’t mind.</span>
        </div>
        <div ref={area} className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((t, k) => (
            <motion.div key={k} drag dragConstraints={area} dragElastic={0.2} whileDrag={{ scale: 1.06, rotate: 0, zIndex: 20 }} whileHover={{ y: -6 }}
              initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: [-3, 2, -2, 3, -1.5, 2.5][k] }} viewport={{ once: true }} transition={{ delay: k * 0.08, type: 'spring', stiffness: 90 }}
              className="relative cursor-grab touch-none p-6 pt-8 active:cursor-grabbing" style={{ background: k % 3 === 1 ? '#F7E2A8' : N.ivory, boxShadow: '0 25px 50px -20px rgba(0,0,0,.7)' }}>
              <span className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(circle at 35% 35%, #F7E2A8, #9C7A2C)', boxShadow: '0 3px 6px rgba(0,0,0,.4)' }} />
              <p className="font-hand text-[28px] leading-[1.15]" style={{ color: N.navy }}>{t}</p>
              <span className="mt-4 block text-right text-sm" style={{ ...SERIF, color: '#9C7A2C' }}>— K.</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


/* ================= TEAM ================= */
function Team() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: N.ink }}>
      <div className="relative h-[78vh] min-h-[520px] overflow-hidden">
        <motion.img style={{ y }} src="img/ai/team.webp" alt="The INICAI team at the Indian Navy's AI centre" className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover object-[50%_35%]" loading="lazy" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #070D22 0%, rgba(7,13,34,.15) 25%, rgba(7,13,34,.2) 55%, #070D22 100%)' }} />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1400px] px-5 pb-12 md:px-10">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <Kicker>The crew</Kicker>
              <h2 className="text-[clamp(40px,5.4vw,84px)] leading-[0.98] tracking-[-0.03em]" style={{ ...SANS, fontWeight: 500, color: N.ivory }}>
                Great AI is a <span style={SERIF}><Gold>team sport.</Gold></span>
              </h2>
            </div>
            <div className={`rounded-2xl p-5 ${glass}`} style={glassStyle}>
              <p style={{ color: 'rgba(243,235,221,.85)' }}>With the INICAI team at the Indian Navy’s AI centre: AI engineers, developers, and me as the UI/UX designer, turning models into products people trust.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= PAGE ================= */
export default function AIProfile({ onOpen }) {
  const P = data.person
  return (
    <div className="relative min-h-screen overflow-x-clip" style={{ background: N.ink, color: N.ivory }}>
      <header className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl" style={{ background: 'rgba(7,13,34,.72)', borderColor: 'rgba(233,196,106,.15)' }}>
        <div className="mx-auto flex max-w-[1400px] items-center px-5 py-3.5 md:px-10">
          <span className="text-lg font-semibold tracking-tight" style={{ ...SANS, color: N.ivory }}>{P.name.split(' ')[0]}<span style={{ color: N.gold2 }}>.</span></span>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="ml-auto mr-5 text-sm font-medium underline-offset-4 hover:underline" style={{ ...SANS, color: N.ivory }}>Résumé</a>
          <a href={`mailto:${P.email}`} className="rounded-full px-5 py-2.5 text-sm font-bold" style={{ ...SANS, background: GOLD, color: N.ink }}>Hire me</a>
        </div>
      </header>
      <Hero />
      <Marquee />
      <Story onOpen={onOpen} />
      <Expo />
      <Team />
      <DataCentre />
      <Capabilities />
      <Pipeline />
      <Patterns />
      <Perspective />
      <Chat />
      <Saras onOpen={onOpen} />
      <CTA />
    </div>
  )
}
