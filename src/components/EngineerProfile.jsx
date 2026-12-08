import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, Reorder, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { data } from '../data'

/* ============================================================
   DESIGN ENGINEER — "what's underneath".
   Hero: a real product UI (Sandarbh AI answer card) with an
   x-ray lens that reveals the wireframe spec or the code under
   it. Lab: live, hand-tuned interface components.
   ============================================================ */

const D = { bg: '#09090B', panel: '#111114', card: '#16161A', line: '#26262C', text: '#EDEDEF', soft: '#8B8B93', acc: '#FF6A3D', blue: '#5B8CFF' }
const SANS = { fontFamily: '"Inter Tight", system-ui, sans-serif' }
const MONO = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' }
const REPO = 'https://github.com/karthick10121998/karthickraja-portfolio'

/* ---------------- hero: x-ray lens ---------------- */
function AnswerUI() {
  return (
    <div className="flex h-full w-full flex-col rounded-2xl p-6 md:p-7" style={{ background: '#F7F7F5', color: '#16181D', ...SANS }}>
      <div className="flex items-center gap-2 text-xs" style={{ color: '#6B7280' }}>
        <span className="grid h-6 w-6 place-items-center rounded-md text-[11px] font-bold text-white" style={{ background: '#0B1430' }}>S</span>
        Sandarbh · AI search
        <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: '#E8F5EE', color: '#0F7A4F' }}>Offline · secure</span>
      </div>
      <div className="mt-5 rounded-xl px-4 py-3 text-[15px]" style={{ background: '#EBEBE7' }}>What is the maintenance interval for the main engine fuel filter?</div>
      <div className="mt-4 text-[15px] leading-relaxed">
        Replace the fuel filter element every <b>500 running hours</b> or at each scheduled overhaul, whichever comes first. Inspect the differential pressure gauge daily.
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {['Engine Manual · p.214', 'SOP-ENG-07', 'Refit log 2025'].map((s, i) => (
          <span key={s} className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]" style={{ borderColor: '#DADAD4', background: '#fff' }}>
            <span className="grid h-4 w-4 place-items-center rounded-full text-[9px] font-bold text-white" style={{ background: '#0B1430' }}>{i + 1}</span>{s}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2 border-t pt-4" style={{ borderColor: '#E3E3DE' }}>
        <span className="text-xs" style={{ color: '#6B7280' }}>Was this right?</span>
        <span className="rounded-md border px-2 py-1 text-xs" style={{ borderColor: '#DADAD4' }}>👍</span>
        <span className="rounded-md border px-2 py-1 text-xs" style={{ borderColor: '#DADAD4' }}>👎</span>
        <span className="ml-auto rounded-lg px-3 py-1.5 text-xs font-semibold text-white" style={{ background: '#0B1430' }}>Open source doc</span>
      </div>
    </div>
  )
}

function SpecLayer() {
  const R = ({ x, y, w, h, label, rad = 8 }) => (
    <div className="absolute" style={{ left: x, top: y, width: w, height: h, border: '1.5px dashed #5B8CFF', borderRadius: rad, background: 'rgba(91,140,255,.06)' }}>
      {label && <span className="absolute -top-[18px] left-0 whitespace-nowrap text-[10px]" style={{ ...MONO, color: '#9DB7FF' }}>{label}</span>}
    </div>
  )
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl" style={{ background: '#0D1530', backgroundImage: 'linear-gradient(rgba(91,140,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(91,140,255,.12) 1px, transparent 1px)', backgroundSize: '8px 8px' }}>
      <R x="6%" y="7%" w="88%" h="8%" label="header · 24 h · gap 8" />
      <R x="6%" y="22%" w="88%" h="13%" label="query bubble · radius 12 · padding 12/16" rad={12} />
      <R x="6%" y="42%" w="88%" h="17%" label="answer · 15 / 1.6 · max 3 lines before sources" />
      <R x="6%" y="66%" w="58%" h="7%" label="source chips · always visible, never hidden" rad={999} />
      <R x="6%" y="82%" w="88%" h="9%" label="feedback row · 44 px touch targets" />
      <span className="absolute bottom-2 right-3 text-[10px]" style={{ ...MONO, color: '#9DB7FF' }}>8 pt grid · Figma</span>
    </div>
  )
}

function CodeLayer() {
  const L = [
    ['#6A737D', '// AnswerCard.jsx  ·  React + Tailwind'],
    ['#FF7B72', 'export function AnswerCard({ q, answer, sources }) {'],
    ['#E6EDF3', '  return ('],
    ['#7EE787', '    <Card className="rounded-2xl p-7 bg-stone-50">'],
    ['#7EE787', '      <Header app="Sandarbh" badge="Offline · secure" />'],
    ['#7EE787', '      <QueryBubble>{q}</QueryBubble>'],
    ['#E6EDF3', '      <Answer text={answer} clamp={3} />'],
    ['#79C0FF', '      {/* sources are never optional in AI answers */}'],
    ['#7EE787', '      <Sources items={sources} onOpen={openDoc} />'],
    ['#7EE787', '      <Feedback onRate={logRating} />'],
    ['#7EE787', '    </Card>'],
    ['#E6EDF3', '  )'],
    ['#E6EDF3', '}'],
  ]
  return (
    <div className="h-full w-full overflow-hidden rounded-2xl p-6 text-[12.5px] leading-[1.9] md:p-7" style={{ ...MONO, background: '#0E1116' }}>
      {L.map(([c, s], i) => <div key={i} className="whitespace-pre" style={{ color: c }}><span className="mr-4 inline-block w-5 text-right" style={{ color: '#3D444D' }}>{i + 1}</span>{s}</div>)}
    </div>
  )
}

function XRay() {
  const box = useRef(null)
  const [mode, setMode] = useState('Code')
  const [inside, setInside] = useState(false)
  const mx = useMotionValue(220), my = useMotionValue(170)
  const sx = useSpring(mx, { stiffness: 300, damping: 30 }), sy = useSpring(my, { stiffness: 300, damping: 30 })
  const r = useSpring(110, { stiffness: 200, damping: 20 })
  const clip = useTransform([sx, sy, r], ([x, y, rr]) => `circle(${rr}px at ${x}px ${y}px)`)
  const ringX = useTransform(sx, (x) => x - 110), ringY = useTransform(sy, (y) => y - 110)
  // idle drift so the effect is visible on touch screens and before hover
  useEffect(() => {
    let raf, t0 = performance.now()
    const loop = (now) => {
      if (!inside && box.current) {
        const w = box.current.offsetWidth, h = box.current.offsetHeight, t = (now - t0) / 1000
        mx.set(w * (0.5 + 0.3 * Math.sin(t * 0.7))); my.set(h * (0.5 + 0.28 * Math.sin(t * 1.1)))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [inside, mx, my])
  const move = (e) => { const b = box.current.getBoundingClientRect(); mx.set(e.clientX - b.left); my.set(e.clientY - b.top) }
  return (
    <div>
      <div ref={box} onPointerMove={move} onPointerEnter={() => { setInside(true); r.set(130) }} onPointerLeave={() => { setInside(false); r.set(110) }} onPointerDown={() => r.set(180)} onPointerUp={() => r.set(130)}
        className="relative aspect-[4/5] w-full cursor-none touch-none select-none sm:aspect-[16/11]" aria-label="A product interface. Move over it to see the wireframe or code underneath." role="img">
        <div className="absolute inset-0"><AnswerUI /></div>
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>{mode === 'Code' ? <CodeLayer /> : <SpecLayer />}</motion.div>
        <motion.div className="pointer-events-none absolute left-0 top-0 h-[220px] w-[220px] rounded-full" style={{ x: ringX, y: ringY, boxShadow: `0 0 0 1.5px ${D.acc}, 0 0 0 7px rgba(255,106,61,.12)` }} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs" style={{ ...MONO, color: D.soft }}>Move over the card · press to widen</span>
        <div className="flex rounded-full p-1" style={{ background: D.card }} role="tablist" aria-label="Lens shows">
          {['Code', 'Wireframe'].map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className="relative rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ ...SANS, color: mode === m ? '#000' : D.soft }}>
              {mode === m && <motion.span layoutId="lens" className="absolute inset-0 rounded-full" style={{ background: D.text }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const P = data.person
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-28 md:px-10 md:pt-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: `radial-gradient(${D.line} 1px, transparent 1px)`, backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)' }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs" style={{ ...MONO, color: D.acc }}>DESIGN ENGINEER</motion.span>
          <h1 className="mt-5 text-[clamp(2.8rem,6.2vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]" style={{ ...SANS, color: D.text }}>
            {['Every screen', 'has something', 'underneath.'].map((l, i) => (
              <span key={l} className="block overflow-hidden"><motion.span className="block" style={{ color: i === 2 ? D.acc : D.text }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>{l}</motion.span></span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-7 max-w-lg text-[17px] leading-relaxed" style={{ ...SANS, color: D.soft }}>
            I’m Karthickraja. I spent almost two years as a Senior Software Engineer doing both jobs: half UI/UX design, half .NET development. At the Indian Navy’s AI centre I designed AI products and sat inside the React build, so the spec and the code said the same thing.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="mt-8 flex flex-wrap items-center gap-3" style={SANS}>
            <a href="#lab" className="rounded-full px-5 py-2.5 text-sm font-semibold text-black" style={{ background: D.text }}>Play with the lab ↓</a>
            <a href={REPO} target="_blank" rel="noreferrer" className="rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ borderColor: D.line, color: D.text }}>GitHub ↗</a>
            <a href={`mailto:${P.email}`} className="px-2 text-sm font-semibold" style={{ color: D.acc }}>Email me</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.8 }}><XRay /></motion.div>
      </div>
    </section>
  )
}

/* ---------------- lab: live components ---------------- */
function Magnetic() {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 }), sy = useSpring(y, { stiffness: 220, damping: 15 })
  const move = (e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - (r.left + r.width / 2)) * 0.45); y.set((e.clientY - (r.top + r.height / 2)) * 0.45) }
  return (
    <div className="grid h-full place-items-center" onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>
      <motion.button ref={ref} style={{ x: sx, y: sy, ...SANS, background: D.text }} className="rounded-full px-6 py-3 text-sm font-semibold text-black">Hire me</motion.button>
    </div>
  )
}

function Toggle() {
  const [on, setOn] = useState(false)
  return (
    <div className="grid h-full place-items-center">
      <button onClick={() => setOn(!on)} aria-pressed={on} aria-label="Toggle offline mode" className="flex items-center gap-4" style={SANS}>
        <span className="relative h-9 w-16 rounded-full transition-colors duration-300" style={{ background: on ? D.acc : '#2A2A31' }}>
          <motion.span className="absolute top-1 h-7 rounded-full bg-white" animate={{ left: on ? 32 : 4, width: 28 }} whileTap={{ width: 36 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
        </span>
        <span className="text-sm" style={{ color: D.text }}>Offline mode <span style={{ color: D.soft }}>{on ? 'on' : 'off'}</span></span>
      </button>
    </div>
  )
}

function Dock() {
  const mx = useMotionValue(Infinity)
  const icons = ['#FF6A3D', '#5B8CFF', '#33C17B', '#F5B841', '#B57BFF', '#FF4F8B']
  return (
    <div className="grid h-full place-items-center">
      <div onMouseMove={(e) => mx.set(e.clientX)} onMouseLeave={() => mx.set(Infinity)} className="flex h-16 items-end gap-2 rounded-2xl px-3 pb-2.5" style={{ background: '#1E1E24' }}>
        {icons.map((c, i) => <DockIcon key={i} c={c} mx={mx} />)}
      </div>
    </div>
  )
}
function DockIcon({ c, mx }) {
  const ref = useRef(null)
  const d = useTransform(mx, (v) => { const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }; return v - b.x - b.width / 2 })
  const size = useSpring(useTransform(d, [-120, 0, 120], [36, 64, 36]), { stiffness: 300, damping: 20 })
  return <motion.div ref={ref} style={{ width: size, height: size, background: c }} className="rounded-xl" />
}

function Streaming() {
  const full = 'Replace the fuel filter every 500 running hours. Check the pressure gauge daily.'
  const [n, setN] = useState(0)
  const [run, setRun] = useState(0)
  useEffect(() => { setN(0); const id = setInterval(() => setN((k) => (k >= full.length ? k : k + 2)), 30); return () => clearInterval(id) }, [run])
  const done = n >= full.length
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5" style={SANS}>
      <p className="text-[14px] leading-relaxed" style={{ color: D.text }}>{full.slice(0, n)}{!done && <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse align-middle" style={{ background: D.acc }} />}</p>
      <AnimatePresence>{done && (
        <motion.div className="flex gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          {['Manual p.214', 'SOP-ENG-07'].map((s, i) => <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.12 }} className="rounded-full border px-2.5 py-1 text-[11px]" style={{ borderColor: D.line, color: D.soft }}>{i + 1} · {s}</motion.span>)}
        </motion.div>
      )}</AnimatePresence>
      <button onClick={() => setRun((r) => r + 1)} className="self-start text-xs" style={{ ...MONO, color: D.acc }}>↻ replay</button>
    </div>
  )
}

function Command() {
  const all = ['Open Sandarbh', 'New meeting note', 'Search documents', 'Switch to offline', 'Export minutes', 'Settings']
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const list = all.filter((x) => x.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] overflow-hidden rounded-xl border" style={{ borderColor: D.line, background: '#1A1A1F', ...SANS }}>
        <div className="flex items-center gap-2 border-b px-3 py-2.5" style={{ borderColor: D.line }}>
          <span className="rounded px-1.5 text-[10px]" style={{ ...MONO, background: '#2A2A31', color: D.soft }}>⌘K</span>
          <input value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} onKeyDown={(e) => { if (e.key === 'ArrowDown') setSel((s) => Math.min(list.length - 1, s + 1)); if (e.key === 'ArrowUp') setSel((s) => Math.max(0, s - 1)) }} placeholder="Type a command" aria-label="Command search" className="w-full bg-transparent text-sm outline-none placeholder:text-[#5d5d66]" style={{ color: D.text }} />
        </div>
        <ul className="relative max-h-[150px] overflow-hidden p-1.5">
          {list.slice(0, 4).map((x, i) => (
            <li key={x} onMouseEnter={() => setSel(i)} className="relative rounded-md px-2.5 py-1.5 text-[13px]" style={{ color: i === sel ? D.text : D.soft }}>
              {i === sel && <motion.span layoutId="cmd" className="absolute inset-0 rounded-md" style={{ background: '#2A2A31' }} transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
              <span className="relative">{x}</span>
            </li>
          ))}
          {!list.length && <li className="px-2.5 py-1.5 text-[13px]" style={{ color: D.soft }}>No results for “{q}”</li>}
        </ul>
      </div>
    </div>
  )
}

function ReorderList() {
  const [items, setItems] = useState(['Requirement interview', 'User flow', 'Wireframe', 'UI + design system', 'React handoff'])
  return (
    <div className="flex h-full items-center justify-center p-4">
      <Reorder.Group axis="y" values={items} onReorder={setItems} className="w-full max-w-[260px] space-y-1.5" style={SANS}>
        {items.map((it, i) => (
          <Reorder.Item key={it} value={it} whileDrag={{ scale: 1.04, boxShadow: '0 10px 30px rgba(0,0,0,.5)' }} className="flex cursor-grab items-center gap-3 rounded-lg px-3 py-2 text-[13px] active:cursor-grabbing" style={{ background: '#1E1E24', color: D.text }}>
            <span className="text-[11px]" style={{ ...MONO, color: D.soft }}>{String(i + 1).padStart(2, '0')}</span>{it}<span className="ml-auto" style={{ color: D.soft }}>⋮⋮</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  )
}

function Toasts() {
  const [list, setList] = useState([])
  const add = () => { const id = Date.now(); setList((l) => [...l.slice(-2), { id, t: ['Minutes exported', 'Saved offline', 'Source added'][l.length % 3] }]); setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 2600) }
  return (
    <div className="relative flex h-full flex-col items-center justify-center p-4" style={SANS}>
      <button onClick={add} className="rounded-full border px-4 py-2 text-sm font-semibold" style={{ borderColor: D.line, color: D.text }}>Show a toast</button>
      <div className="absolute bottom-4 left-1/2 w-[230px] -translate-x-1/2">
        <AnimatePresence>
          {list.map((x, i) => {
            const fromTop = list.length - 1 - i
            return (
              <motion.div key={x.id} layout className="absolute bottom-0 left-0 right-0 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[13px]" style={{ borderColor: D.line, background: '#1E1E24', color: D.text, zIndex: 10 - fromTop }}
                initial={{ y: 40, opacity: 0 }} animate={{ y: -fromTop * 10, scale: 1 - fromTop * 0.05, opacity: 1 - fromTop * 0.25 }} exit={{ opacity: 0, y: 20 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
                <span className="h-2 w-2 rounded-full" style={{ background: '#33C17B' }} />{x.t}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

const LAB = [
  { t: 'Streaming AI answer', d: 'Text streams in, sources land last. From the Sandarbh chat.', C: Streaming, span: 'md:col-span-2' },
  { t: 'Magnetic button', d: 'Real component from this site’s repo.', C: Magnetic },
  { t: 'Command menu', d: 'Type to filter, arrow keys to move.', C: Command },
  { t: 'Dock magnification', d: 'Size follows distance to the cursor.', C: Dock, span: 'md:col-span-2' },
  { t: 'Spring toggle', d: 'Squashes when you press it.', C: Toggle },
  { t: 'Drag to reorder', d: 'My process, rearrange it.', C: ReorderList },
  { t: 'Toast stack', d: 'New ones push older ones back.', C: Toasts },
]

function Lab() {
  return (
    <section id="lab" className="px-5 py-24 md:px-10" style={{ background: D.bg }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs" style={{ ...MONO, color: D.acc }}>01 · LAB</span>
            <h2 className="mt-3 text-[clamp(2.2rem,4.6vw,3.8rem)] font-semibold leading-[1] tracking-[-0.035em]" style={{ ...SANS, color: D.text }}>Small things, built properly.</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ ...SANS, color: D.soft }}>Every card is live. These are the details I care about: springs, timing, keyboard support. I design them in Figma and build them in React with AI pair-programming, then tune them by hand.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {LAB.map(({ t, d, C, span }, i) => (
            <motion.div key={t} className={`flex flex-col overflow-hidden rounded-2xl border ${span || ''}`} style={{ borderColor: D.line, background: D.panel }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}>
              <div className="h-[230px]"><C /></div>
              <div className="flex items-baseline justify-between gap-3 border-t px-5 py-4" style={{ borderColor: D.line }}>
                <span className="text-sm font-semibold" style={{ ...SANS, color: D.text }}>{t}</span>
                <span className="text-right text-xs" style={{ ...SANS, color: D.soft }}>{d}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


/* ---------------- built work: exploded layers ---------------- */
const tok = { k: '#C792EA', s: '#C3E88D', f: '#82AAFF', c: '#6B6B75', t: '#EDEDEF', o: '#FF6A3D' }
const Code = ({ lines }) => (
  <pre className="h-full overflow-hidden p-3 text-[9.5px] leading-[1.55]" style={{ ...MONO, color: tok.t }}>
    {lines.map((l, i) => <div key={i}><span style={{ color: '#4A4A52' }}>{String(i + 1).padStart(2, ' ')}  </span>{l.map(([c, t], j) => <span key={j} style={{ color: tok[c] || tok.t }}>{t}</span>)}</div>)}
  </pre>
)
const Box = ({ children, className = '', style }) => <div className={`rounded-md border border-dashed ${className}`} style={{ borderColor: D.acc, ...style }}>{children}</div>
const Tag = ({ children }) => <span className="absolute -top-2 left-2 rounded px-1 text-[8px]" style={{ ...MONO, background: D.acc, color: '#000' }}>{children}</span>

const BUILT = [
  {
    id: 'navy', kicker: 'INDIAN NAVY · INICAI · 2025–26', title: 'AI apps, from Figma to React',
    what: 'I designed the AI products (150+ screens, design systems for 3 apps) and supported the front-end build in React and Tailwind, so the components in Figma and in code match.',
    did: ['Design tokens → Tailwind config', 'Figma components → React components', 'Design QA on the real build', 'Works offline, on secure networks'],
    stack: ['Figma', 'React.js', 'Tailwind CSS', 'HTML/CSS', 'Git'],
    note: 'Recreated with dummy data · real screens are confidential',
    layers: [
      { name: 'UI', C: () => (
        <div className="flex h-full flex-col gap-2 p-3" style={SANS}>
          <div className="flex items-center gap-1.5 text-[9px]" style={{ color: '#555' }}><span className="grid h-4 w-4 place-items-center rounded bg-black text-[8px] text-white">S</span>Sandarbh · AI search<span className="ml-auto rounded-full bg-emerald-100 px-1.5 text-[8px] text-emerald-700">Offline</span></div>
          <div className="rounded-lg bg-[#EFEFF1] p-2 text-[10px] text-[#222]">What is the service interval for the fuel filter?</div>
          <div className="text-[10px] leading-snug text-[#222]">Replace the element every <b>500 hours</b> or at each refit.</div>
          <div className="mt-auto flex gap-1.5">{['Manual p.42', 'Policy 7.1'].map((x) => <span key={x} className="rounded-full border px-1.5 py-0.5 text-[8px] text-[#555]">↗ {x}</span>)}</div>
        </div>), light: true },
      { name: 'Components', C: () => (
        <div className="relative grid h-full grid-rows-[auto_auto_1fr_auto] gap-2 p-3">
          <Box className="relative h-5"><Tag>Header</Tag></Box>
          <Box className="relative h-7"><Tag>QueryBubble</Tag></Box>
          <Box className="relative"><Tag>AnswerCard</Tag></Box>
          <div className="flex gap-1.5"><Box className="relative h-5 w-16"><Tag>SourceChip</Tag></Box><Box className="relative h-5 w-16" /></div>
        </div>) },
      { name: 'Code', C: () => <Code lines={[
        [['k', 'export function '], ['f', 'AnswerCard'], ['t', '({ answer, sources }) {']],
        [['k', '  return '], ['t', '(']],
        [['t', '    <'], ['f', 'Card'], ['s', ' tone="calm"'], ['t', '>']],
        [['t', '      <'], ['f', 'Text'], ['t', '>{answer}</'], ['f', 'Text'], ['t', '>']],
        [['t', '      {sources.'], ['f', 'map'], ['t', '((s) =>']],
        [['t', '        <'], ['f', 'SourceChip'], ['s', ' key'], ['t', '={s.id} {...s} />)}']],
        [['t', '    </'], ['f', 'Card'], ['t', '>']],
        [['t', '  )']], [['t', '}']],
        [['c', '// no source? say "I don’t know".']],
      ]} /> },
    ],
  },
  {
    id: 'site', kicker: 'THIS PORTFOLIO · 2026', title: 'Six portfolios, one link',
    what: 'Designed and built by me. Each role is its own world with its own theme, but they share one router, one role bar and one set of notes. Built with AI pair-programming, reviewed and tuned by hand.',
    did: ['Profile switch without a page reload', 'Shared role bar + “My thinking” notes', 'Videos play only when visible', 'Keyboard support and reduced motion'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    note: 'Real code · simplified from the repo', repo: true,
    layers: [
      { name: 'UI', C: () => (
        <div className="flex h-full flex-col" style={SANS}>
          <div className="flex gap-1 bg-[#0E0E11] px-2 py-1.5">{['#D6FF3D', '#E9C46A', '#FFE66D', '#FF6A3D', '#EC008C', '#F5B841'].map((c, i) => <span key={c} className="h-2.5 flex-1 rounded-full" style={{ background: i === 3 ? c : `${c}33` }} />)}</div>
          <div className="flex-1 p-3" style={{ background: D.bg }}>
            <div className="text-[13px] font-semibold leading-none" style={{ color: D.text }}>Every screen has<br /><span style={{ color: D.acc }}>something underneath.</span></div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded" style={{ background: D.card, border: `1px solid ${D.line}` }} />)}</div>
          </div>
        </div>) },
      { name: 'Components', C: () => (
        <div className="h-full p-3 text-[10px]" style={{ ...MONO, color: D.soft }}>
          {[['App', 0], ['ProfileDock', 1], ['ThinkingLayer', 2], ['WorldWipe', 1], ['EngineerProfile', 1], ['XRay', 2], ['Lab', 2]].map(([n, d]) => (
            <div key={n} className="flex items-center py-[3px]" style={{ paddingLeft: d * 14 }}><span style={{ color: '#4A4A52' }}>{d ? '└ ' : ''}</span><span className="rounded border border-dashed px-1" style={{ borderColor: D.acc, color: D.text }}>{n}</span></div>
          ))}
        </div>) },
      { name: 'Code', C: () => <Code lines={[
        [['k', 'const '], ['f', 'go'], ['t', ' = (id) => {']],
        [['k', '  if '], ['t', '(id === profile) '], ['k', 'return']],
        [['k', '  const '], ['t', 'url = '], ['k', 'new '], ['f', 'URL'], ['t', '(location.href)']],
        [['t', '  url.searchParams.'], ['f', 'set'], ['t', '('], ['s', "'profile'"], ['t', ', id)']],
        [['t', '  history.'], ['f', 'pushState'], ['t', '({}, '], ['s', "''"], ['t', ', url)']],
        [['f', '  setProfile'], ['t', '(id)']],
        [['t', '  window.'], ['f', 'scrollTo'], ['t', '({ top: 0 })']],
        [['t', '}']],
        [['c', '// back button works: listen to popstate']],
      ]} /> },
    ],
  },
  {
    id: 'ttg', kicker: 'TECHNOLOGY TRANSFORMATION GROUP · 2021–23', title: 'Where I learned what’s underneath',
    what: 'Almost two years as a Senior Software Engineer, split 50/50: half my time designing in Figma, half building in .NET, from Razor screens to APIs and the database. Three client projects (Norwood Charity, GS Fresh, PIMS Talkback), each covering design and development, plus interface redesigns across 5+ applications.',
    did: ['50% design in Figma · 50% .NET development', 'Razor views, HTML, CSS, JavaScript', 'APIs, databases, Azure Monitor', 'Norwood: wireframes → prototype → live site'],
    stack: ['Figma', 'C#', 'ASP.NET', 'Razor', 'APIs', 'Azure Monitor'],
    note: 'Illustrative · client work under NDA',
    layers: [
      { name: 'UI', C: () => (
        <div className="flex h-full flex-col gap-1.5 p-3" style={SANS}>
          <div className="flex items-center justify-between text-[10px] font-semibold text-[#222]">Tasks · this week<span className="rounded bg-[#222] px-1.5 py-0.5 text-[8px] text-white">+ New</span></div>
          {[['Approve order #2041', 'Due today', '#FF6A3D'], ['Stock check · Store 3', 'Tomorrow', '#5B8CFF'], ['Donor report', 'Fri', '#16a34a']].map(([a, b, c]) => (
            <div key={a} className="flex items-center gap-2 rounded border px-2 py-1.5 text-[9px] text-[#333]"><span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{a}<span className="ml-auto text-[#888]">{b}</span></div>
          ))}
        </div>), light: true },
      { name: 'API', C: () => (
        <div className="flex h-full flex-col justify-center gap-1.5 p-3 text-[10px]" style={MONO}>
          {[['GET', '/api/tasks', '#16a34a'], ['POST', '/api/orders', '#5B8CFF'], ['PUT', '/api/orders/{id}', '#E9C46A'], ['GET', '/api/reports', '#16a34a']].map(([m, u, c]) => (
            <div key={u} className="flex items-center gap-2"><span className="w-9 rounded px-1 text-center text-[8px] font-bold text-black" style={{ background: c }}>{m}</span><span style={{ color: D.text }}>{u}</span></div>
          ))}
        </div>) },
      { name: 'C# / .NET', C: () => <Code lines={[
        [['t', '['], ['f', 'HttpGet'], ['t', '('], ['s', '"api/tasks"'], ['t', ')]']],
        [['k', 'public async '], ['f', 'Task'], ['t', '<'], ['f', 'IActionResult'], ['t', '>']],
        [['f', '  GetTasks'], ['t', '('], ['k', 'int '], ['t', 'userId)']],
        [['t', '{']],
        [['k', '  var '], ['t', 'tasks = '], ['k', 'await '], ['t', '_service']],
        [['t', '    .'], ['f', 'GetOpenTasks'], ['t', '(userId);']],
        [['k', '  return '], ['f', 'Ok'], ['t', '(tasks);']],
        [['t', '}']],
        [['c', '// the UI is only as clear as the data']],
      ]} /> },
    ],
  },
]

function Exploded({ layers, open }) {
  const [focus, setFocus] = useState(null)
  const big = typeof window !== 'undefined' && window.innerWidth >= 768
  const gap = big ? 88 : 62
  return (
    <div className="relative">
      <div className="relative mx-auto h-[360px] w-full max-w-[520px] md:h-[440px]" style={{ perspective: 1800 }}>
        <div className="absolute left-1/2 top-[62%] h-[190px] w-[260px] md:h-[250px] md:w-[350px]" style={{ transform: 'translate(-50%,-50%) rotateX(56deg) rotateZ(-36deg)', transformStyle: 'preserve-3d' }}>
          {layers.map((L, i) => {
            const z = (layers.length - 1 - i)
            const dim = focus !== null && focus !== i
            return (
              <motion.div key={L.name} className="absolute inset-0 overflow-hidden rounded-xl border"
                style={{ background: L.light ? '#FAFAFA' : D.card, borderColor: focus === i ? D.acc : D.line, boxShadow: '0 30px 40px -20px rgba(0,0,0,.8)' }}
                animate={{ z: open ? z * gap : z * 10, opacity: dim ? 0.25 : 1 }} transition={{ type: 'spring', stiffness: 120, damping: 18, delay: open ? (layers.length - i) * 0.06 : 0 }}>
                <L.C />
              </motion.div>
            )
          })}
        </div>
      </div>
      <div className="mt-2 flex justify-center gap-2">
        {layers.map((L, i) => (
          <button key={L.name} onMouseEnter={() => setFocus(i)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(i)} onBlur={() => setFocus(null)} onClick={() => setFocus((f) => (f === i ? null : i))}
            className="rounded-full border px-3 py-1 text-[11px]" style={{ ...MONO, borderColor: focus === i ? D.acc : D.line, color: focus === i ? D.acc : D.soft }}>
            {String(i + 1).padStart(2, '0')} {L.name}
          </button>
        ))}
      </div>
    </div>
  )
}

function BuiltRow({ p, i }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.article onViewportEnter={() => setOpen(true)} viewport={{ amount: 0.45 }} onMouseEnter={() => setOpen(true)}
      className="grid items-center gap-8 border-t py-16 lg:grid-cols-2 lg:gap-14" style={{ borderColor: D.line }}>
      <div className={i % 2 ? 'lg:order-2' : ''}>
        <span className="text-[11px]" style={{ ...MONO, color: D.acc }}>{p.kicker}</span>
        <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]" style={{ ...SANS, color: D.text }}>{p.title}</h3>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed" style={{ ...SANS, color: D.soft }}>{p.what}</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {p.did.map((d) => <li key={d} className="flex items-start gap-2 text-sm" style={{ ...SANS, color: D.text }}><span style={{ color: D.acc }}>→</span>{d}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">{p.stack.map((t) => <span key={t} className="rounded-md border px-2 py-1 text-[11px]" style={{ ...MONO, borderColor: D.line, color: D.soft }}>{t}</span>)}</div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className="text-[11px]" style={{ ...MONO, color: '#6B6B75' }}>* {p.note}</span>
          {p.repo && <a href={REPO} target="_blank" rel="noreferrer" className="text-sm font-semibold" style={{ ...SANS, color: D.acc }}>View the code on GitHub ↗</a>}
        </div>
      </div>
      <div className={`rounded-3xl border p-4 ${i % 2 ? 'lg:order-1' : ''}`} style={{ borderColor: D.line, background: `radial-gradient(ellipse at 50% 40%, #1A1A20, ${D.bg} 70%)` }}>
        <Exploded layers={p.layers} open={open} />
      </div>
    </motion.article>
  )
}

function Built() {
  return (
    <section id="built" className="px-5 py-24 md:px-10" style={{ background: D.bg }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs" style={{ ...MONO, color: D.acc }}>02 · BUILT WORK</span>
            <h2 className="mt-3 text-[clamp(2.2rem,4.6vw,3.8rem)] font-semibold leading-[1] tracking-[-0.035em]" style={{ ...SANS, color: D.text }}>Pull it apart. <span style={{ color: D.soft }}>See the layers.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ ...SANS, color: D.soft }}>Each project opens into the layers I worked on: the screen, the parts it’s made of, and the code underneath. Hover a layer to bring it forward.</p>
        </div>
        {BUILT.map((p, i) => <BuiltRow key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}

/* ---------------- contact: a terminal you can use ---------------- */
function Contact() {
  const P = data.person
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(P.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch (e) { window.location.href = `mailto:${P.email}` } }
  const lines = [
    ['$ ', 'whoami'], ['', 'karthickraja · designer who reads the code'],
    ['$ ', 'cat availability.txt'], ['', 'joining: immediately · relocate: anywhere in india'],
    ['$ ', 'hire karthick --role design-engineer'],
  ]
  return (
    <section id="contact" className="border-t px-5 py-24 md:px-10" style={{ borderColor: D.line, background: D.bg }}>
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <span className="text-xs" style={{ ...MONO, color: D.acc }}>03 · CONTACT</span>
          <h2 className="mt-3 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]" style={{ ...SANS, color: D.text }}>Let’s ship<br /><span style={{ color: D.acc }}>something real.</span></h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed" style={{ ...SANS, color: D.soft }}>Design in Figma, build in React, and talk to developers in their own language. Available to join immediately.</p>
          <div className="mt-8 flex flex-wrap gap-3" style={SANS}>
            <button onClick={copy} className="rounded-full px-5 py-2.5 text-sm font-semibold text-black" style={{ background: D.acc }}>{copied ? '✓ Email copied' : 'Copy my email'}</button>
            <a href={P.linkedin} target="_blank" rel="noreferrer" className="rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ borderColor: D.line, color: D.text }}>LinkedIn ↗</a>
            <a href={REPO} target="_blank" rel="noreferrer" className="rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ borderColor: D.line, color: D.text }}>GitHub ↗</a>
            <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ borderColor: D.line, color: D.text }}>Résumé</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-2xl border" style={{ borderColor: D.line, background: D.panel }}>
          <div className="flex items-center gap-1.5 border-b px-4 py-3" style={{ borderColor: D.line }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
            <span className="ml-3 text-[11px]" style={{ ...MONO, color: D.soft }}>~/karthick — zsh</span>
          </div>
          <div className="space-y-1.5 p-5 text-[13px] md:p-6" style={MONO}>
            {lines.map(([pr, t], k) => (
              <motion.div key={k} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.35 }} style={{ color: pr ? D.text : D.soft }}>
                <span style={{ color: D.acc }}>{pr}</span>{t}
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 2.2 }} className="pt-2">
              <button onClick={copy} className="group flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left" style={{ borderColor: D.acc, color: D.text }}>
                <span style={{ color: '#28C840' }}>✓</span><span className="truncate">{copied ? 'copied to clipboard!' : P.email}</span>
                <span className="ml-auto text-[11px]" style={{ color: D.acc }}>{copied ? '' : 'click to copy'}</span>
              </button>
            </motion.div>
            <div className="pt-1"><span style={{ color: D.acc }}>$ </span><span className="inline-block h-4 w-2 animate-pulse align-middle" style={{ background: D.text }} /></div>
          </div>
        </motion.div>
      </div>
      <p className="mx-auto mt-20 max-w-[1280px] text-xs" style={{ ...MONO, color: '#4A4A52' }}>© {new Date().getFullYear()} {P.name} · designed in Figma, built in React</p>
    </section>
  )
}

export default function EngineerProfile() {
  const P = data.person
  return (
    <div style={{ background: D.bg, color: D.text }}>
      <header className="fixed inset-x-0 top-0 z-[60] border-b backdrop-blur-md" style={{ background: 'rgba(9,9,11,.72)', borderColor: D.line }}>
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-3 md:px-10" style={SANS}>
          <a href="?profile=engineer" className="font-semibold tracking-tight">Karthickraja V</a>
          <span className="hidden text-sm sm:inline" style={{ color: D.soft }}>/ design engineer</span>
          <nav className="ml-6 hidden gap-5 text-sm md:flex" style={{ color: D.soft }}>{[['Lab', '#lab'], ['Built work', '#built'], ['Contact', '#contact']].map(([t, h]) => <a key={h} href={h} className="hover:text-white">{t}</a>)}</nav>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="ml-auto text-sm font-medium" style={{ color: D.soft }}>Résumé</a>
          <a href={`mailto:${P.email}`} className="rounded-full px-4 py-1.5 text-sm font-semibold text-black" style={{ background: D.text }}>Hire me</a>
        </div>
      </header>
      <main>
        <Hero />
        <Lab />
        <Built />
        <Contact />
      </main>
    </div>
  )
}
