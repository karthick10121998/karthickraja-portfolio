import { useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { data } from '../data'

/* ============================================================
   UX DESIGNER · INTERACTION · UX RESEARCH — "The Investigation Room"
   Cork research wall + field notebook + case files.
   Special Elite (typewriter) · Caveat (handwriting) · Permanent Marker (wall) · Inter Tight (body)
   ============================================================ */

const R = { cork: '#C49C6C', wood: '#3B2A1A', manila: '#E8C98A', manila2: '#D9B672', paper: '#FBF8EF', grid: '#DCE6F2', ink: '#1F2A44', blue: '#1F3A93', red: '#B3261E', y: '#FFE66D', p: '#FF9AA2', t: '#A0E7E5', g: '#C1F5A9', o: '#FFC48C' }
const TYPE = { fontFamily: '"Special Elite", "Courier New", monospace' }
const HAND = { fontFamily: 'Caveat, cursive', fontWeight: 600 }
const MARK = { fontFamily: '"Permanent Marker", cursive' }
const CORK = 'img/research-cork.webp'
const corkBg = { backgroundColor: R.cork, backgroundImage: `url(${CORK})`, backgroundSize: '800px auto' }
const gridPaper = { backgroundColor: R.paper, backgroundImage: `linear-gradient(${R.grid} 1px, transparent 1px), linear-gradient(90deg, ${R.grid} 1px, transparent 1px)`, backgroundSize: '22px 22px' }

/* ---------- small parts ---------- */
const Pin = ({ color = R.red, className = '' }) => (
  <span className={`absolute left-1/2 top-[-9px] z-10 h-[18px] w-[18px] -translate-x-1/2 rounded-full ${className}`} style={{ background: `radial-gradient(circle at 35% 35%, #fff8, ${color} 55%)`, boxShadow: '0 4px 5px rgba(0,0,0,.4)' }} />
)
const Tape = ({ className = '', rotate = -6, color = 'rgba(247,197,159,.85)' }) => (
  <span className={`absolute z-10 h-6 w-24 ${className}`} style={{ background: color, transform: `rotate(${rotate}deg)`, boxShadow: '0 1px 2px rgba(0,0,0,.15)' }} />
)
function Stamp({ children, color = R.red, rotate = -12, className = '', delay = 0.3 }) {
  return (
    <motion.span initial={{ scale: 2.4, opacity: 0, rotate: rotate - 10 }} whileInView={{ scale: 1, opacity: 1, rotate }} viewport={{ once: true }} transition={{ delay, type: 'spring', stiffness: 260, damping: 14 }}
      className={`inline-block rounded-md border-[3px] px-3 py-1 text-lg tracking-widest ${className}`} style={{ ...TYPE, fontWeight: 700, color, borderColor: color, mixBlendMode: 'multiply' }}>
      {children}
    </motion.span>
  )
}
function Sticky({ children, color = R.y, rotate = 0, className = '', drag = false, delay = 0, pin = true }) {
  return (
    <motion.div drag={drag} dragMomentum={false} whileDrag={{ scale: 1.08, rotate: 0, zIndex: 30, cursor: 'grabbing' }}
      initial={{ opacity: 0, y: 30, rotate: rotate - 6 }} whileInView={{ opacity: 1, y: 0, rotate }} viewport={{ once: true }} transition={{ delay, type: 'spring', stiffness: 120, damping: 14 }}
      className={`relative p-4 ${drag ? 'cursor-grab touch-none' : ''} ${className}`} style={{ background: color, boxShadow: '2px 10px 18px -6px rgba(0,0,0,.45)' }}>
      {pin && <Pin />}
      <div className="text-[22px] leading-[1.1] text-[#2A2A2A]" style={HAND}>{children}</div>
    </motion.div>
  )
}
function Label({ children, className = '' }) {
  return <div className={`mb-3 inline-block bg-[#1F2A44] px-3 py-1 text-xs tracking-[0.2em] text-[#FBF8EF] ${className}`} style={TYPE}>{children}</div>
}
function TypeText({ text, className = '', style }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  return (
    <span ref={ref} className={className} style={style}>
      {text.split('').map((c, i) => (
        <motion.span key={i} initial={{ opacity: reduce ? 1 : 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: i * 0.025, duration: 0.01 }}>{c}</motion.span>
      ))}
    </span>
  )
}

/* ================= HERO: the wall ================= */
function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="relative min-h-[100svh] overflow-hidden" style={corkBg}>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 0 14px #3B2A1A, inset 0 0 120px rgba(0,0,0,.45)' }} />
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-10 px-6 pb-28 pt-28 md:px-12 lg:grid-cols-[1.1fr_1fr]">
        {/* headline on notebook paper */}
        <motion.div initial={{ opacity: 0, rotate: -4, y: 40 }} animate={{ opacity: 1, rotate: -1.5, y: 0 }} transition={{ delay: 0.3, type: 'spring', stiffness: 70 }} className="relative p-8 md:p-12" style={{ ...gridPaper, boxShadow: '4px 20px 40px -10px rgba(0,0,0,.55)' }}>
          <Tape className="-top-3 left-8" rotate={-8} />
          <Tape className="-top-3 right-8" rotate={7} />
          <span className="absolute bottom-0 left-6 top-0 w-[2px]" style={{ background: '#E57373' }} />
          <div className="pl-4">
            <div className="text-sm tracking-[0.25em]" style={{ ...TYPE, color: R.red }}>CASE FILE · KARTHICKRAJA V.</div>
            <h1 className="mt-4 text-[clamp(44px,6.4vw,96px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>
              Every great design starts with a <span className="relative inline-block" style={{ color: R.blue }}>question.
                <motion.svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 300 20" preserveAspectRatio="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}>
                  <motion.path d="M4 14 C 80 2, 160 20, 296 6" fill="none" stroke={R.red} strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.8 }} />
                </motion.svg>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3A3A3A]">
              I’m a UX designer who investigates first. Interviews, observation and data tell me the real problem, then I design the fix and test it with people.
            </p>
            <div className="mt-6 text-[28px]" style={{ ...HAND, color: R.blue }}>UX Designer · Interaction Designer · UX Researcher</div>
          </div>
        </motion.div>

        {/* the wall: polaroid + clues + red string */}
        <div className="relative h-[540px] md:h-[600px]">
          <svg className="pointer-events-none absolute inset-0 z-[5] h-full w-full" viewBox="0 0 500 600" preserveAspectRatio="none">
            {[['M250 150 L90 380', 1.6], ['M250 150 L410 330', 1.8], ['M90 380 L300 500', 2], ['M410 330 L300 500', 2.2], ['M250 150 L120 70', 1.4]].map(([d, del]) => (
              <motion.path key={d} d={d} fill="none" stroke={R.red} strokeWidth="2.5" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ delay: del, duration: 0.7 }} />
            ))}
          </svg>
          {/* polaroid */}
          <motion.div initial={{ opacity: 0, y: -60, rotate: 10 }} animate={{ opacity: 1, y: 0, rotate: 3 }} transition={{ delay: 0.6, type: 'spring', stiffness: 80, damping: 12 }} className="absolute left-1/2 top-[4%] z-10 w-[210px] -translate-x-1/2 bg-white p-3 pb-12 md:w-[240px]" style={{ boxShadow: '4px 16px 30px -6px rgba(0,0,0,.5)' }}>
            <Pin color="#1F3A93" />
            <div className="overflow-hidden" style={{ background: '#D9D2C5' }}><img src="img/karthick.webp" alt="Karthickraja Velmurugan" className="aspect-square w-full object-cover object-top" style={{ filter: 'sepia(.25) contrast(1.05)' }} /></div>
            <div className="absolute bottom-2 left-0 right-0 text-center text-2xl" style={{ ...HAND, color: R.ink }}>the investigator 🔍</div>
          </motion.div>
          <div className="absolute left-[2%] top-[55%] z-10 w-40"><Sticky color={R.y} rotate={-6} delay={1.4} drag>Who is it really for?</Sticky></div>
          <div className="absolute right-[0%] top-[46%] z-10 w-40"><Sticky color={R.p} rotate={5} delay={1.6} drag>What do they do today?</Sticky></div>
          <div className="absolute bottom-[2%] left-[42%] z-10 w-44"><Sticky color={R.t} rotate={-3} delay={1.8} drag>What’s the <u>real</u> problem?</Sticky></div>
          <div className="absolute left-[8%] top-[4%] z-10 w-32"><Sticky color={R.g} rotate={-9} delay={1.2} drag>Why?</Sticky></div>
          <div className="absolute right-[4%] top-[8%] z-10"><Stamp delay={2.4} rotate={10}>OPEN CASE</Stamp></div>
          <div className="absolute bottom-[-6px] right-2 text-xl" style={{ ...HAND, color: '#2A1A0A' }}>← drag the notes</div>
        </div>
      </div>
    </section>
  )
}

/* ================= DOUBLE DIAMOND (notebook) ================= */
const phases = [
  ['Discover', 'Go wide. Learn the world.', ['User interviews', 'Observation', 'Competitive analysis', 'Surveys'], R.y],
  ['Define', 'Narrow down. Name the real problem.', ['Affinity mapping', 'Personas', 'Problem statement', '5 Whys'], R.p],
  ['Develop', 'Go wide again. Explore ideas.', ['Sketches', 'User flows', 'Wireframes', 'Prototypes'], R.t],
  ['Deliver', 'Test, refine and ship.', ['Usability testing', 'A/B testing', 'Design QA', 'Handoff'], R.g],
]
function Diamond() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center 50%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [hi, setHi] = useState(null)
  return (
    <section ref={ref} className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32" style={corkBg}>
      <div className="relative mx-auto max-w-[1300px] p-6 md:p-12" style={{ ...gridPaper, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.55)' }}>
        <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
        <span className="absolute bottom-0 left-8 top-0 hidden w-[2px] md:block" style={{ background: '#E57373' }} />
        <div className="md:pl-10">
          <Label>METHOD · THE DOUBLE DIAMOND</Label>
          <h2 className="text-[clamp(36px,5vw,72px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>How I crack a problem</h2>
          <p className="mt-3 max-w-2xl text-lg text-[#444]">Two diamonds: first find the <b>right problem</b>, then design the <b>right solution</b>. Hover a phase to see the tools I use there.</p>

          <div className="relative mt-10">
            <svg viewBox="0 0 1000 300" className="w-full">
              <motion.path d="M20 150 L250 30 L480 150 L250 270 Z" fill="rgba(31,58,147,.06)" stroke={R.blue} strokeWidth="4" strokeLinejoin="round" style={{ pathLength: draw }} />
              <motion.path d="M520 150 L750 30 L980 150 L750 270 Z" fill="rgba(179,38,30,.06)" stroke={R.red} strokeWidth="4" strokeLinejoin="round" style={{ pathLength: draw }} />
              <line x1="250" y1="30" x2="250" y2="270" stroke="#999" strokeDasharray="6 8" />
              <line x1="750" y1="30" x2="750" y2="270" stroke="#999" strokeDasharray="6 8" />
              <text x="250" y="20" textAnchor="middle" style={{ ...TYPE, fontSize: 15 }} fill={R.blue}>THE RIGHT PROBLEM</text>
              <text x="750" y="20" textAnchor="middle" style={{ ...TYPE, fontSize: 15 }} fill={R.red}>THE RIGHT SOLUTION</text>
              {phases.map(([t], k) => (
                <text key={t} x={[135, 365, 635, 865][k]} y="158" textAnchor="middle" style={{ ...HAND, fontSize: 36, cursor: 'pointer' }} fill={hi === k ? R.red : R.ink} onMouseEnter={() => setHi(k)}>{t}</text>
              ))}
            </svg>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map(([t, d, tools, c], k) => (
              <motion.div key={t} onMouseEnter={() => setHi(k)} onMouseLeave={() => setHi(null)} animate={{ y: hi === k ? -8 : 0, rotate: hi === k ? 0 : [-2, 1.5, -1, 2][k] }} className="relative p-5" style={{ background: c, boxShadow: '2px 10px 18px -6px rgba(0,0,0,.35)' }}>
                <Pin />
                <div className="text-3xl" style={{ ...HAND, color: R.ink }}>{k + 1}. {t}</div>
                <div className="mt-1 text-sm text-[#333]">{d}</div>
                <ul className="mt-3 space-y-1">
                  {tools.map((x) => <li key={x} className="text-xl text-[#222]" style={HAND}>✓ {x}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


/* ================= CLIENT SAID / USER DID / I DID (comic) ================= */
const stories = [
  { tab: 'The AI search', client: 'Make it answer everything!', user: 'Got a confident answer. Didn’t trust it. Called a senior anyway.', me: 'Every answer shows its source page, and it says “I don’t know” when it doesn’t.', tag: 'From my Navy AI work' },
  { tab: 'The sign-up form', client: 'Add more fields. We need the data.', user: 'Saw 14 fields. Closed the tab.', me: 'Ask 4 things now. Ask the rest later, once they trust us.', tag: 'A pattern I see everywhere' },
  { tab: 'The dashboard', client: 'Put every number on the home screen.', user: 'Checked one number. Every day. The same one.', me: 'Made that one number big. Everything else is one tap away.', tag: 'A pattern I see everywhere' },
  { tab: 'The new feature', client: 'Users want a chatbot!', user: 'Wanted the “Download PDF” button to work.', me: 'Fixed the button first. The chatbot is on the roadmap. Still.', tag: 'Every team, ever' },
]
function Face({ who }) {
  const skin = '#C68B59'
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden>
      <circle cx="60" cy="112" r="46" fill={who === 'client' ? '#1F2A44' : who === 'user' ? '#A0E7E5' : '#FFE66D'} stroke="#1F2A44" strokeWidth="3" />
      {who === 'client' && <path d="M60 70 L52 84 L60 112 L68 84 Z" fill="#B3261E" stroke="#1F2A44" strokeWidth="2.5" />}
      <circle cx="60" cy="48" r="28" fill={skin} stroke="#1F2A44" strokeWidth="3" />
      <path d={who === 'client' ? 'M33 42 Q60 8 87 42 Q74 28 60 30 Q44 28 33 42Z' : who === 'user' ? 'M32 46 Q34 16 60 18 Q88 18 88 44 Q78 30 64 34 Q48 26 32 46Z' : 'M31 44 Q30 14 60 16 Q90 16 89 44 L84 36 Q70 22 58 30 Q44 22 36 36Z'} fill="#1F1A17" />
      {who === 'me' ? (<g fill="none" stroke="#1F2A44" strokeWidth="2.5"><circle cx="49" cy="50" r="7" /><circle cx="71" cy="50" r="7" /><path d="M56 50h8" /></g>) : (<g fill="#1F2A44"><circle cx="49" cy="50" r="3" /><circle cx="71" cy="50" r="3" /></g>)}
      <path d={who === 'client' ? 'M50 64 Q60 70 70 64' : who === 'user' ? 'M50 66 Q60 60 70 66' : 'M48 62 Q60 72 72 62'} fill="none" stroke="#1F2A44" strokeWidth="3" strokeLinecap="round" />
      {who === 'user' && <rect x="76" y="78" width="18" height="30" rx="3" fill="#1F2A44" />}
      {who === 'me' && <path d="M88 70 L104 98" stroke="#B3261E" strokeWidth="5" strokeLinecap="round" />}
    </svg>
  )
}
function Panel({ who, label, text, k, color }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30, rotate: k === 1 ? 2 : -2 }} animate={{ opacity: 1, y: 0, rotate: k === 1 ? 0.8 : -0.8 }} transition={{ delay: 0.15 + k * 0.35, type: 'spring', stiffness: 160, damping: 16 }}
      className="relative flex min-h-[300px] flex-col justify-between overflow-hidden border-[3px] p-5" style={{ borderColor: R.ink, background: color, boxShadow: '6px 6px 0 #1F2A44' }}>
      <div className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(#1F2A44 1.2px, transparent 1.3px)', backgroundSize: '10px 10px' }} />
      <div className="relative inline-block self-start border-2 bg-[#FBF8EF] px-2 py-0.5 text-[11px] tracking-[0.2em]" style={{ ...TYPE, borderColor: R.ink, color: R.ink }}>{k + 1} · {label}</div>
      <div className="relative mt-4 rounded-[22px] border-[3px] bg-white p-4" style={{ borderColor: R.ink }}>
        <div className="text-[24px] leading-[1.05]" style={{ ...HAND, color: R.ink }}>{text}</div>
        <span className="absolute -bottom-[14px] left-10 h-0 w-0" style={{ borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: `14px solid ${R.ink}` }} />
        <span className="absolute -bottom-[9px] left-[42px] h-0 w-0" style={{ borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '10px solid #fff' }} />
      </div>
      <div className="relative mt-4"><Face who={who} /></div>
    </motion.div>
  )
}
const beliefs = [
  ['Users don’t read. They hunt.', 'So I design for scanning: clear headings, one main action per screen.'],
  ['The loudest person in the room is not the user.', 'Opinions start the meeting. Evidence ends it.'],
  ['If it needs a tooltip, I designed it wrong.', 'Clear labels first. Help text is the backup plan.'],
  ['Every user “error” is a design suggestion.', 'When people slip, the screen taught them wrong. I fix the screen.'],
  ['Empathy is a habit, not a workshop.', 'I watch the real work, not the demo version of it.'],
  ['AI can draw screens fast. Knowing which screen to draw is still my job.', 'Research decides what to build. Tools just build it faster.'],
]
function Belief({ f, b, k }) {
  const [flip, setFlip] = useState(false)
  const colors = [R.y, R.t, R.p, R.g, R.o, '#FBF8EF']
  return (
    <motion.button type="button" onClick={() => { if (window.matchMedia('(hover: none)').matches) setFlip((x) => !x) }} onMouseEnter={() => setFlip(true)} onMouseLeave={() => setFlip(false)} onFocus={() => setFlip(true)} onBlur={() => setFlip(false)}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.06 }}
      className="relative h-[190px] text-left" style={{ perspective: 900 }} aria-label={f}>
      <motion.div className="relative h-full w-full" animate={{ rotateY: flip ? 180 : 0 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }} style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute inset-0 flex flex-col justify-between p-5" style={{ background: colors[k], backfaceVisibility: 'hidden', boxShadow: '2px 12px 20px -8px rgba(0,0,0,.5)', transform: `rotate(${k % 2 ? 1 : -1}deg)` }}>
          <Pin />
          <div className="text-[26px] leading-[1.02]" style={{ ...HAND, color: '#222' }}>{f}</div>
          <div className="text-[10px] tracking-[0.2em] text-[#1F2A44]/60" style={TYPE}>BELIEF #{k + 1} · FLIP →</div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-between p-5 text-[#FBF8EF]" style={{ background: R.ink, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', boxShadow: '2px 12px 20px -8px rgba(0,0,0,.5)' }}>
          <div className="text-[10px] tracking-[0.2em] text-[#FFE66D]" style={TYPE}>SO IN PRACTICE</div>
          <div className="text-[19px] leading-snug">{b}</div>
        </div>
      </motion.div>
    </motion.button>
  )
}
function Comic() {
  const [i, setI] = useState(0)
  const s = stories[i]
  return (
    <section id="rs-comic" className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32" style={{ background: R.paper }}>
      <div className="pointer-events-none absolute inset-0 opacity-60" style={gridPaper} />
      <div className="relative mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>THREE VERSIONS OF THE TRUTH</Label>
            <h2 className="text-[clamp(36px,5vw,76px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>Client said. User did. <span style={{ color: R.red }}>I did.</span></h2>
            <p className="mt-3 max-w-xl text-lg text-[#444]">Clients know the business. Users know the pain. I sit in the middle and find the version that works for both.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {stories.map((x, k) => (
              <button key={x.tab} role="tab" aria-selected={k === i} onClick={() => setI(k)} className="border-2 px-3 py-1.5 text-sm transition-transform hover:-translate-y-0.5"
                style={{ ...TYPE, borderColor: R.ink, background: k === i ? R.ink : '#fff', color: k === i ? R.y : R.ink, boxShadow: k === i ? 'none' : '3px 3px 0 #1F2A44' }}>{x.tab}</button>
            ))}
          </div>
        </div>
        <div key={i} className="mt-10 grid gap-6 md:grid-cols-3">
          <Panel who="client" label="CLIENT SAID" text={s.client} k={0} color="#E8C98A" />
          <Panel who="user" label="USER DID" text={s.user} k={1} color={R.t} />
          <Panel who="me" label="I DID" text={s.me} k={2} color={R.y} />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs tracking-[0.2em] text-[#777]" style={TYPE}>{s.tag.toUpperCase()} · {i + 1}/{stories.length}</span>
          <button onClick={() => setI((i + 1) % stories.length)} className="text-2xl underline decoration-wavy underline-offset-4" style={{ ...HAND, color: R.red }}>Next story →</button>
        </div>

        <div className="mt-24">
          <Label>WHAT I BELIEVE · HOVER OR TAP TO FLIP</Label>
          <h3 className="text-[clamp(30px,4vw,56px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>My UX rules, pinned to the wall</h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {beliefs.map(([f, b], k) => <Belief key={f} f={f} b={b} k={k} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= QUAL vs QUANT (notebook spread) ================= */
function QualQuant() {
  return (
    <section className="relative px-5 py-24 md:px-12 md:py-32" style={{ background: R.wood }}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 text-center">
          <Label className="bg-[#FFE66D] !text-[#1F2A44]">EVIDENCE · TWO KINDS</Label>
          <h2 className="text-[clamp(36px,5vw,72px)] leading-[0.95] text-[#FBF8EF]" style={MARK}>Stories tell me <span style={{ color: R.y }}>why</span>. Numbers tell me <span style={{ color: R.t }}>how many</span>.</h2>
        </div>
        <motion.div initial={{ rotateX: 30, opacity: 0 }} whileInView={{ rotateX: 0, opacity: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9 }} style={{ transformPerspective: 1600 }} className="relative grid md:grid-cols-2">
          <div className="absolute left-1/2 top-0 z-10 hidden h-full w-8 -translate-x-1/2 md:block" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,.18), transparent 40%, transparent 60%, rgba(0,0,0,.18))' }} />
          {/* qualitative */}
          <div className="relative p-8 md:p-12" style={{ ...gridPaper, boxShadow: '-6px 20px 40px -10px rgba(0,0,0,.6)' }}>
            <div className="text-sm tracking-[0.2em]" style={{ ...TYPE, color: R.blue }}>QUALITATIVE</div>
            <div className="mt-1 text-5xl" style={{ ...HAND, color: R.ink }}>The “why”</div>
            <p className="mt-3 text-[#444]">Small number of people, deep understanding. I listen for feelings, workarounds and moments of confusion.</p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {['User interviews', 'Observation', 'Usability tests', 'Open-ended answers'].map((x) => <li key={x} className="text-2xl" style={{ ...HAND, color: R.blue }}>● {x}</li>)}
            </ul>
            <div className="relative mt-8 rounded-sm border-l-4 p-4" style={{ borderColor: R.red, background: 'rgba(255,230,109,.35)' }}>
              <div className="text-2xl leading-snug" style={{ ...HAND, color: '#222' }}>“I don’t know which document has the answer, so I ask a senior.”</div>
              <div className="mt-1 text-xs" style={{ ...TYPE, color: '#666' }}>Example of the kind of quote I collect</div>
            </div>
          </div>
          {/* quantitative */}
          <div className="relative p-8 md:p-12" style={{ ...gridPaper, boxShadow: '6px 20px 40px -10px rgba(0,0,0,.6)' }}>
            <div className="text-sm tracking-[0.2em]" style={{ ...TYPE, color: R.red }}>QUANTITATIVE</div>
            <div className="mt-1 text-5xl" style={{ ...HAND, color: R.ink }}>The “how many”</div>
            <p className="mt-3 text-[#444]">Larger numbers, clear patterns. I check if what I heard in interviews is true for most users.</p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {['Surveys', 'Analytics', 'A/B tests', 'Task success rate'].map((x) => <li key={x} className="text-2xl" style={{ ...HAND, color: R.red }}>● {x}</li>)}
            </ul>
            <div className="mt-8">
              <svg viewBox="0 0 320 150" className="w-full max-w-sm">
                <line x1="20" y1="130" x2="310" y2="130" stroke="#222" strokeWidth="2" />
                <line x1="20" y1="10" x2="20" y2="130" stroke="#222" strokeWidth="2" />
                {[[50, 30], [105, 52], [160, 108], [215, 44], [270, 24]].map(([x, h], k) => (
                  <motion.rect key={x} x={x - 18} width="36" y={130 - h} height={h} fill={k === 2 ? R.red : 'rgba(31,58,147,.55)'} stroke="#222" strokeWidth="1.5" style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.12 }} />
                ))}
                <text x="160" y="146" textAnchor="middle" style={{ ...HAND, fontSize: 18 }} fill={R.red}>← most users stuck here</text>
              </svg>
              <div className="text-xs" style={{ ...TYPE, color: '#666' }}>Example chart · illustrative data</div>
            </div>
          </div>
        </motion.div>
        <div className="mt-8 text-center text-3xl text-[#FBF8EF]" style={HAND}>I use both: stories to find the problem, numbers to prove it.</div>
      </div>
    </section>
  )
}

/* ================= ROOT CAUSE: 5 Whys (case file) + fishbone ================= */
const whys = [
  ['Problem', 'Students stop using the study app after the first week.'],
  ['Why?', 'They open it, but don’t know what to study today.'],
  ['Why?', 'Lessons, tests and notes sit in separate menus with no order.'],
  ['Why?', 'The app was organised by content type, not by how students prepare.'],
  ['Why?', 'Nobody mapped the student’s daily routine before designing.'],
  ['Root cause', 'The structure follows the team’s view, not the student’s journey. Fix the information architecture, not the colours.'],
]
function RootCause() {
  const [n, setN] = useState(1)
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32" style={corkBg}>
      <div className="mx-auto grid max-w-[1300px] items-start gap-12 lg:grid-cols-[1.15fr_1fr]">
        {/* case folder */}
        <div className="relative">
          <div className="absolute -top-9 left-6 h-10 w-44 rounded-t-xl" style={{ background: R.manila2 }} />
          <div className="relative rounded-b-lg rounded-tr-lg p-7 md:p-10" style={{ background: R.manila, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)' }}>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs tracking-[0.25em]" style={{ ...TYPE, color: '#5A4420' }}>ROOT CAUSE ANALYSIS · EXAMPLE CASE</div>
                <h2 className="mt-2 text-[clamp(32px,4vw,56px)] leading-[0.95]" style={{ ...MARK, color: '#2A1A08' }}>The 5 Whys</h2>
              </div>
              <span className="text-xs" style={{ ...TYPE, color: '#5A4420' }}>CASE No. 05</span>
            </div>
            <p className="mt-2 text-[#4A3A20]">Keep asking “why?” until you reach a cause you can actually fix. Click to dig deeper.</p>
            <div className="mt-6 space-y-3">
              <AnimatePresence>
                {whys.slice(0, n).map(([k, v], i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-4 border-b border-dashed pb-3" style={{ borderColor: '#9C7A40' }}>
                    <span className="w-24 shrink-0 text-sm" style={{ ...TYPE, color: i === whys.length - 1 ? R.red : '#5A4420' }}>{i === 0 || i === whys.length - 1 ? k : `${k} #${i}`}</span>
                    <span className={i === whys.length - 1 ? 'text-lg font-semibold' : 'text-lg'} style={{ ...TYPE, color: '#1E140A' }}><TypeText text={v} /></span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {n < whys.length ? (
                <button onClick={() => setN((x) => x + 1)} className="rounded-full px-6 py-3 text-sm tracking-widest text-[#FBF8EF] transition hover:scale-105" style={{ ...TYPE, background: R.ink }}>ASK “WHY?” →</button>
              ) : (
                <>
                  <Stamp delay={0.1}>SOLVED</Stamp>
                  <button onClick={() => setN(1)} className="text-sm underline" style={{ ...TYPE, color: '#5A4420' }}>start again</button>
                </>
              )}
            </div>
          </div>
        </div>
        {/* fishbone on notebook */}
        <div className="relative p-6 md:p-8" style={{ ...gridPaper, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)', transform: 'rotate(1.5deg)' }}>
          <Tape className="-top-3 left-10" rotate={-10} />
          <div className="text-4xl" style={{ ...HAND, color: R.ink }}>Fishbone diagram</div>
          <p className="text-sm text-[#555]">When a problem has many causes, I sort them into groups to see where to look first.</p>
          <svg viewBox="0 0 420 260" className="mt-4 w-full">
            <motion.line x1="20" y1="130" x2="330" y2="130" stroke={R.ink} strokeWidth="4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
            <motion.path d="M330 105 L400 130 L330 155 Z" fill={R.red} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 }} />
            <text x="352" y="175" textAnchor="middle" style={{ ...HAND, fontSize: 20 }} fill={R.red}>drop-off</text>
            {[[80, 'People'], [180, 'Process'], [280, 'Content']].map(([x, t], k) => (
              <g key={t}>
                <motion.line x1={x - 50} y1="40" x2={x} y2="130" stroke={R.blue} strokeWidth="2.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + k * 0.15 }} />
                <text x={x - 55} y="30" style={{ ...HAND, fontSize: 22 }} fill={R.blue}>{t}</text>
              </g>
            ))}
            {[[80, 'Product'], [180, 'Tech'], [280, 'Environment']].map(([x, t], k) => (
              <g key={t}>
                <motion.line x1={x - 50} y1="220" x2={x} y2="130" stroke={R.blue} strokeWidth="2.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + k * 0.15 }} />
                <text x={x - 60} y="245" style={{ ...HAND, fontSize: 22 }} fill={R.blue}>{t}</text>
              </g>
            ))}
          </svg>
          <div className="mt-2 text-xs" style={{ ...TYPE, color: '#777' }}>Example case · illustrative</div>
        </div>
      </div>
    </section>
  )
}

/* ================= AFFINITY MAPPING (interactive) ================= */
const obs = [
  ['Asks a senior instead of searching', 'trust'], ['Doesn’t believe AI answers without a source', 'trust'], ['Double-checks every answer in the manual', 'trust'],
  ['Can’t find last week’s meeting notes', 'find'], ['Uses 3 different folders for one project', 'find'], ['Search gives too many results', 'find'],
  ['Forgets what to study next', 'next'], ['Stops after the first week', 'next'], ['Wants a simple daily plan', 'next'],
]
const groups = { trust: ['Trust', R.p], find: ['Finding things', R.t], next: ['What’s next?', R.y] }
function Affinity() {
  const [grouped, setGrouped] = useState(false)
  const scattered = [[4, 6, -8], [38, 2, 5], [70, 10, -4], [14, 44, 6], [52, 36, -7], [80, 48, 4], [6, 74, 3], [40, 70, -5], [72, 80, 7]]
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32" style={corkBg}>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,.35)' }} />
      <div className="relative mx-auto max-w-[1300px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div className="relative bg-[#FBF8EF] p-6" style={{ boxShadow: '4px 16px 30px -8px rgba(0,0,0,.5)', transform: 'rotate(-1deg)' }}>
            <Tape className="-top-3 left-6" rotate={-6} />
            <Label>SYNTHESIS · AFFINITY MAPPING</Label>
            <h2 className="text-[clamp(32px,4.4vw,64px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>From messy notes to clear themes</h2>
            <p className="mt-2 max-w-xl text-[#444]">After interviews, every observation goes on a sticky note. Grouping them shows the patterns hiding inside.</p>
          </div>
          <button onClick={() => setGrouped((g) => !g)} className="rounded-full px-7 py-4 text-sm tracking-widest text-[#FBF8EF] shadow-xl transition hover:scale-105" style={{ ...TYPE, background: grouped ? R.red : R.ink }}>
            {grouped ? '↺ SCATTER AGAIN' : 'GROUP THE NOTES →'}
          </button>
        </div>
        <LayoutGroup>
          {!grouped ? (
            <div className="relative h-[620px] md:h-[520px]">
              {obs.map(([t], k) => (
                <motion.div layoutId={`n${k}`} key={k} className="absolute w-[44%] p-3 md:w-[19%]" style={{ left: `${scattered[k][0]}%`, top: `${scattered[k][1]}%`, rotate: scattered[k][2], background: R.y, boxShadow: '2px 10px 16px -6px rgba(0,0,0,.45)' }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
                  <Pin />
                  <div className="text-xl leading-tight text-[#2A2A2A]" style={HAND}>{t}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {Object.entries(groups).map(([g, [name, c]]) => (
                <div key={g} className="rounded-lg border-2 border-dashed p-4" style={{ borderColor: 'rgba(59,42,26,.5)', background: 'rgba(255,255,255,.12)' }}>
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-4 inline-block px-3 py-1 text-3xl" style={{ ...MARK, background: c, color: R.ink }}>{name}</motion.div>
                  <div className="space-y-3">
                    {obs.map(([t, gg], k) => gg === g && (
                      <motion.div layoutId={`n${k}`} key={k} className="relative p-3" style={{ background: R.y, boxShadow: '2px 10px 16px -6px rgba(0,0,0,.45)' }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
                        <Pin />
                        <div className="text-xl leading-tight text-[#2A2A2A]" style={HAND}>{t}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </LayoutGroup>
        <div className="mt-6 text-right text-xl text-[#2A1A0A]" style={HAND}>Example notes, based on the kind of insights from my projects</div>
      </div>
    </section>
  )
}

/* ================= JOURNEY MAP (notebook) ================= */
const stages = [
  ['Discover', 'Hears about the app', 0.55, 'Curious'],
  ['Sign up', 'Creates an account', 0.45, 'OK'],
  ['First lesson', 'Doesn’t know where to start', 0.15, 'Lost'],
  ['Daily use', 'Follows a 7-day plan', 0.75, 'Confident'],
  ['Mock test', 'Sees progress by subject', 0.9, 'Motivated'],
]
function Journey() {
  const W = 1000, H = 220
  const pts = stages.map((s, i) => [100 + i * 200, 30 + (1 - s[2]) * 160])
  const d = pts.map((p, i) => (i ? `S ${p[0] - 60} ${p[1]}, ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`)).join(' ')
  return (
    <section className="relative px-5 py-24 md:px-12 md:py-32" style={{ background: R.wood }}>
      <div className="relative mx-auto max-w-[1300px] p-6 md:p-12" style={{ ...gridPaper, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)' }}>
        <Tape className="-top-3 left-16" rotate={-5} color="rgba(160,231,229,.9)" />
        <Tape className="-top-3 right-16" rotate={6} color="rgba(255,154,162,.85)" />
        <Label>MAPPING · USER JOURNEY</Label>
        <h2 className="text-[clamp(32px,4.4vw,64px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>Walking in the user’s shoes</h2>
        <p className="mt-2 max-w-2xl text-[#444]">A journey map shows how someone feels at each step, so I know exactly where to design. Example: a UPSC aspirant’s first weeks with a study app.</p>
        <div className="mt-8 overflow-x-auto no-scrollbar">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-5 gap-3">
              {stages.map(([s, a]) => (
                <div key={s} className="border-b-2 pb-2" style={{ borderColor: R.ink }}>
                  <div className="text-3xl" style={{ ...HAND, color: R.blue }}>{s}</div>
                  <div className="text-sm text-[#555]">{a}</div>
                </div>
              ))}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full">
              <line x1="0" y1="110" x2={W} y2="110" stroke="#bbb" strokeDasharray="6 8" />
              <text x="6" y="24" style={{ ...TYPE, fontSize: 12 }} fill="#888">😊 happy</text>
              <text x="6" y="210" style={{ ...TYPE, fontSize: 12 }} fill="#888">😟 frustrated</text>
              <motion.path d={d} fill="none" stroke={R.red} strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
              {pts.map(([x, y], i) => (
                <motion.g key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.25 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
                  <circle cx={x} cy={y} r="12" fill="#fff" stroke={R.red} strokeWidth="3" />
                  <text x={x} y={y - 20} textAnchor="middle" style={{ ...HAND, fontSize: 22 }} fill={R.ink}>{stages[i][3]}</text>
                </motion.g>
              ))}
            </svg>
            <div className="mt-2 grid grid-cols-5 gap-3">
              <div /><div />
              <Sticky color={R.p} rotate={-3} pin={false}>Pain point: no clear first step</Sticky>
              <Sticky color={R.g} rotate={2} pin={false} delay={0.1}>Fix: “Start here” plan on home</Sticky>
              <div />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= CASE FILES (projects) ================= */
function CaseFiles({ onOpen }) {
  const P = (id) => data.projects.find((x) => x.id === id)
  const files = [
    { no: '01', title: 'Indian Navy AI products', q: 'Can officers trust AI answers?', methods: ['Sessions with officers', 'Task observation', 'Expo demos with visitors'], found: 'People trusted AI only when they could see where the answer came from.', fix: 'Answers with source documents, plus a human approval step.', stamp: 'SOLVED', open: P('inicai') },
    { no: '02', title: 'I, Saras · UPSC AI mentor', q: 'Why do students feel lost in the app?', methods: ['Founder brief', 'Mapping how aspirants prepare', 'Wireframe reviews'], found: 'Content was organised by type, not by how students actually study.', fix: 'New information architecture built around “what to study next”.', stamp: 'SOLVED', open: P('aimentor') },
    { no: '03', title: 'PassionPro · team project app', q: 'Why do teams lose track of work?', methods: ['Competitive analysis', 'Personas', 'User journey'], found: 'Team leads needed one place to see every project’s progress.', fix: 'A dashboard home with progress, tasks and team in one view.', stamp: 'SOLVED', open: P('passionpro') },
    { no: '04', title: 'Swiggy · UX study', q: 'What makes food ordering feel easy?', methods: ['Competitor analysis (Zomato, Foodpanda)', 'UX laws review', 'Style guide audit'], found: 'Self-initiated study, not affiliated with Swiggy.', fix: 'A set of UX improvement ideas backed by UX laws.', stamp: 'STUDY', img: 'img/concepts/swiggy.jpg' },
    { no: '05', title: 'SavvyMoney · finance app', q: 'How do people want to manage money?', methods: ['Research questions', 'Survey', 'Personas'], found: 'Concept project from my design course.', fix: 'A problem → solution flow and app screens.', stamp: 'CONCEPT', img: 'img/concepts/savvymoney.jpg' },
  ]
  const [open, setOpen] = useState(null)
  return (
    <section id="rs-cases" className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32" style={corkBg}>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 0 14px #3B2A1A, inset 0 0 120px rgba(0,0,0,.4)' }} />
      <div className="relative mx-auto max-w-[1300px]">
        <div className="mb-12 text-center">
          <div className="inline-block bg-[#FBF8EF] px-8 py-5" style={{ boxShadow: '4px 16px 30px -8px rgba(0,0,0,.5)', transform: 'rotate(-1deg)' }}>
            <Label>EVIDENCE ROOM</Label>
            <h2 className="text-[clamp(36px,5vw,76px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>Cases I’ve cracked</h2>
            <p className="mt-1 text-[#555]">Click a file to open it.</p>
          </div>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {files.map((f, k) => (
            <motion.div key={f.no} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: [-2, 1.5, -1, 2, -1.5][k] }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} whileHover={{ y: -10, rotate: 0 }} className="relative cursor-pointer" onClick={() => setOpen(k)}>
              <div className="absolute -top-8 left-5 h-9 w-36 rounded-t-xl px-3 pt-2 text-xs" style={{ ...TYPE, background: R.manila2, color: '#5A4420' }}>CASE No. {f.no}</div>
              <div className="relative min-h-[300px] rounded-b-lg rounded-tr-lg p-6" style={{ background: R.manila, boxShadow: '4px 20px 40px -12px rgba(0,0,0,.6)' }}>
                <div className="text-xs tracking-[0.2em]" style={{ ...TYPE, color: '#5A4420' }}>{f.title.toUpperCase()}</div>
                <div className="mt-3 text-3xl leading-tight" style={{ ...HAND, color: '#1E140A' }}>{f.q}</div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {f.methods.map((m) => <span key={m} className="bg-[#FBF8EF] px-2 py-0.5 text-[11px]" style={{ ...TYPE, color: '#3A2A10' }}>{m}</span>)}
                </div>
                <div className="absolute bottom-5 right-5"><Stamp delay={0.4 + k * 0.1} rotate={-10} color={f.stamp === 'SOLVED' ? R.red : R.blue}>{f.stamp}</Stamp></div>
                <div className="absolute bottom-6 left-6 text-sm underline" style={{ ...TYPE, color: '#5A4420' }}>open file →</div>
              </div>
            </motion.div>
          ))}
          <div className="relative flex min-h-[300px] items-center justify-center rounded-lg border-4 border-dashed p-6 text-center" style={{ borderColor: 'rgba(59,42,26,.5)' }}>
            <div>
              <div className="text-4xl" style={{ ...HAND, color: '#2A1A0A' }}>Your problem<br />could be next.</div>
              <a href={`mailto:${data.person.email}`} className="mt-4 inline-block rounded-full px-5 py-2.5 text-xs tracking-widest text-[#FBF8EF]" style={{ ...TYPE, background: R.ink }}>OPEN A NEW CASE</a>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div initial={{ y: 80, rotate: -4, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} onClick={(e) => e.stopPropagation()} className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-lg p-7 md:p-10" style={{ background: R.manila, boxShadow: '0 40px 80px rgba(0,0,0,.6)' }}>
              {(() => {
                const f = files[open]
                return (
                  <>
                    <button onClick={() => setOpen(null)} className="absolute right-4 top-4 h-10 w-10 rounded-full text-lg text-[#FBF8EF]" style={{ background: R.ink }} aria-label="Close">×</button>
                    <div className="text-xs tracking-[0.25em]" style={{ ...TYPE, color: '#5A4420' }}>CASE No. {f.no} · {f.title.toUpperCase()}</div>
                    <div className="mt-3 text-4xl leading-tight md:text-5xl" style={{ ...HAND, color: '#1E140A' }}>{f.q}</div>
                    <div className="mt-6 grid gap-4 md:grid-cols-3">
                      {[['INVESTIGATION', f.methods.join(' · ')], ['WHAT I FOUND', f.found], ['WHAT I DID', f.fix]].map(([h, t]) => (
                        <div key={h} className="relative bg-[#FBF8EF] p-4" style={{ boxShadow: '2px 8px 14px -6px rgba(0,0,0,.35)' }}>
                          <Pin />
                          <div className="text-xs tracking-[0.2em]" style={{ ...TYPE, color: R.red }}>{h}</div>
                          <p className="mt-2 text-[15px] text-[#222]">{t}</p>
                        </div>
                      ))}
                    </div>
                    {f.img && <div className="relative mt-6 bg-white p-3 pb-8" style={{ transform: 'rotate(-1deg)', boxShadow: '4px 12px 24px -8px rgba(0,0,0,.5)' }}><img src={f.img} alt={f.title} className="max-h-[360px] w-full object-cover object-top" /><div className="absolute bottom-1 left-0 right-0 text-center text-lg" style={HAND}>exhibit A</div></div>}
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Stamp delay={0.2} color={f.stamp === 'SOLVED' ? R.red : R.blue}>{f.stamp}</Stamp>
                      {f.open && <button onClick={() => { setOpen(null); onOpen(f.open) }} className="rounded-full px-6 py-3 text-xs tracking-widest text-[#FBF8EF]" style={{ ...TYPE, background: R.ink }}>READ FULL CASE STUDY →</button>}
                    </div>
                  </>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ================= USABILITY TESTING + TOOLKIT ================= */
const steps = ['Set a clear goal: what do we need to learn?', 'Write 4–6 real tasks, not leading questions', 'Recruit 5 real users (they find most issues)', 'Watch quietly, ask “what are you thinking?”', 'Rate issues: critical, major, minor', 'Fix, then test again']
const toolkit = ['User interviews', 'Surveys', 'Usability testing', 'A/B testing', 'Competitive analysis', 'Personas', 'Journey maps', 'Affinity mapping', '5 Whys', 'Information architecture', 'User flows', 'Prototyping']
function Usability() {
  const [done, setDone] = useState([])
  return (
    <section id="rs-test" className="relative px-5 py-24 md:px-12 md:py-32" style={{ background: R.wood }}>
      <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-2">
        <div className="relative p-7 md:p-10" style={{ ...gridPaper, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)', transform: 'rotate(-1deg)' }}>
          <Tape className="-top-3 left-10" rotate={-7} />
          <Label>CHECKLIST · USABILITY TEST</Label>
          <h2 className="text-[clamp(30px,3.6vw,52px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>How I test with real people</h2>
          <ul className="mt-6 space-y-3">
            {steps.map((s, k) => {
              const on = done.includes(k)
              return (
                <li key={s}>
                  <button onClick={() => setDone((d) => (on ? d.filter((x) => x !== k) : [...d, k]))} className="flex w-full items-start gap-3 text-left">
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center border-2 text-xl" style={{ ...HAND, borderColor: R.ink, color: R.red }}>{on ? '✓' : ''}</span>
                    <span className="text-2xl leading-tight" style={{ ...HAND, color: on ? '#999' : R.ink, textDecoration: on ? 'line-through' : 'none' }}>{s}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="mt-4 text-sm" style={{ ...TYPE, color: '#777' }}>{done.length === steps.length ? '✓ Test complete. Time to fix things!' : 'Tick the steps, try it.'}</div>
        </div>
        <div className="relative">
          <div className="relative p-7 md:p-10" style={{ background: R.manila, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)', transform: 'rotate(1deg)' }}>
            <div className="text-xs tracking-[0.25em]" style={{ ...TYPE, color: '#5A4420' }}>TOOLKIT · METHODS I USE</div>
            <h2 className="mt-2 text-[clamp(30px,3.6vw,52px)] leading-[0.95]" style={{ ...MARK, color: '#1E140A' }}>My investigation kit</h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {toolkit.map((t, k) => (
                <motion.span key={t} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.04, type: 'spring' }} whileHover={{ rotate: [-2, 2, 0], scale: 1.06 }} className="border-2 px-3 py-1.5 text-sm" style={{ ...TYPE, borderColor: '#1E140A', background: k % 3 === 0 ? R.y : k % 3 === 1 ? '#FBF8EF' : R.t, color: '#1E140A' }}>{t}</motion.span>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 border-t-2 border-dashed pt-6" style={{ borderColor: '#9C7A40' }}>
              <img src="img/karthick.webp" alt="" className="h-16 w-16 rounded-full object-cover object-top" style={{ filter: 'sepia(.25)', boxShadow: '0 0 0 3px #1E140A' }} />
              <div className="text-2xl leading-tight" style={{ ...HAND, color: '#1E140A' }}>“I don’t guess what users want. I go and find out.”</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= CTA ================= */
function CTA() {
  const P = data.person
  return (
    <section className="relative overflow-hidden px-5 pb-40 pt-24 md:px-12" style={corkBg}>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 0 14px #3B2A1A, inset 0 0 140px rgba(0,0,0,.45)' }} />
      <div className="relative mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 40, rotate: 3 }} whileInView={{ opacity: 1, y: 0, rotate: -1 }} viewport={{ once: true }} className="relative p-8 text-center md:p-14" style={{ ...gridPaper, boxShadow: '4px 24px 50px -12px rgba(0,0,0,.6)' }}>
          <Tape className="-top-3 left-10" rotate={-8} />
          <Tape className="-top-3 right-10" rotate={8} />
          <div className="text-sm tracking-[0.25em]" style={{ ...TYPE, color: R.red }}>NEW CASE · OPEN</div>
          <h2 className="mt-3 text-[clamp(40px,6vw,88px)] leading-[0.95]" style={{ ...MARK, color: R.ink }}>Got a problem worth investigating?</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-[#444]">Available to join immediately · Open to relocate anywhere in India</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${P.email}`} className="rounded-full px-7 py-4 text-sm tracking-wider text-[#FBF8EF]" style={{ ...TYPE, background: R.ink }}>{P.email}</a>
            <a href={P.linkedin} target="_blank" rel="noreferrer" className="rounded-full border-2 px-7 py-4 text-sm tracking-wider" style={{ ...TYPE, borderColor: R.ink, color: R.ink }}>LINKEDIN ↗</a>
            <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="rounded-full border-2 px-7 py-4 text-sm tracking-wider" style={{ ...TYPE, borderColor: R.ink, color: R.ink }}>RÉSUMÉ</a>
          </div>
          <div className="absolute -bottom-6 -right-4"><Stamp rotate={-14}>HIRING? CALL ME</Stamp></div>
        </motion.div>
        <p className="mt-16 text-center text-sm text-[#2A1A0A]" style={TYPE}>© {new Date().getFullYear()} {P.name} · Designed & built by me</p>
      </div>
    </section>
  )
}

/* ================= PAGE ================= */
export default function ResearchProfile({ onOpen }) {
  const P = data.person
  return (
    <div className="relative min-h-screen overflow-x-clip" style={{ background: R.wood }}>
      <header className="fixed inset-x-0 top-0 z-40" style={{ background: R.wood, boxShadow: '0 4px 14px rgba(0,0,0,.35)' }}>
        <div className="mx-auto flex max-w-[1400px] items-center px-5 py-3 md:px-12">
          <span className="text-xl text-[#FBF8EF]" style={MARK}>{P.name.split(' ')[0]}<span style={{ color: R.y }}>.</span></span>
          <span className="ml-4 hidden text-xs tracking-[0.2em] text-[#C49C6C] sm:block" style={TYPE}>UX · INTERACTION · RESEARCH</span>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="ml-auto mr-4 text-sm tracking-wider text-[#FBF8EF] hover:underline" style={TYPE}>RÉSUMÉ</a>
          <a href={`mailto:${P.email}`} className="px-4 py-2 text-sm tracking-wider" style={{ ...TYPE, background: R.y, color: R.ink, boxShadow: '2px 3px 0 #000' }}>HIRE ME</a>
        </div>
      </header>
      <Hero />
      <Comic />
      <Diamond />
      <QualQuant />
      <RootCause />
      <Affinity />
      <Journey />
      <CaseFiles onOpen={onOpen} />
      <Usability />
      <CTA />
    </div>
  )
}
