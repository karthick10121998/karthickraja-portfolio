import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { data } from '../data'

/* ============================================================
   MOTION & VIDEO — a camera viewfinder world.
   Background videos everywhere, a working NLE-style timeline,
   a before/after edit slider, reels in phones.
   ============================================================ */

const V = { bg: '#08080A', panel: '#111116', card: '#17171D', line: '#262630', text: '#F2EFE8', soft: '#8C8A94', acc: '#F5B841', pink: '#FF3D7F', blue: '#3B5BFF', rec: '#FF3B30' }
const HEAD = { fontFamily: 'Anton, Impact, sans-serif', letterSpacing: '0.01em' }
const SANS = { fontFamily: '"Inter Tight", system-ui, sans-serif' }
const MONO = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' }
const HAND = { fontFamily: 'Caveat, cursive', fontWeight: 600 }
const SRC = (n) => `vid/${n}.mp4`
const EASE = [0.2, 0.8, 0.2, 1]
const tc = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}:${String(Math.floor((s % 1) * 24)).padStart(2, '0')}`

const REEL_LEN = 58.2
const CH = [
  { l: 'Intro', s: 0, c: '#3a3a44' }, { l: 'Kinetic type', s: 2.5, c: V.acc }, { l: 'Logo animation', s: 8.6, c: '#C65D3B' }, { l: 'Bakery reel', s: 15.5, c: '#F2C46D' },
  { l: 'Explainer', s: 19.6, c: V.blue }, { l: 'Event recap', s: 25.6, c: '#7A5CFF' }, { l: 'Festival promo', s: 32.7, c: '#8E1B2E' }, { l: 'Product promo', s: 37.2, c: '#5E6B47' },
  { l: 'UI motion', s: 42.1, c: '#E9C46A' }, { l: 'Transitions', s: 47.3, c: V.pink }, { l: 'Title pack', s: 51.1, c: '#E62117' }, { l: 'Outro', s: 55.2, c: '#3a3a44' },
]

/* autoplay only while on screen */
function AutoVideo({ src, poster, className = '', style, vref }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (vref) vref.current = v
    if (!v || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [vref])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className={className} style={style} />
}

function In({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: EASE }}>{children}</motion.div>
}
function Label({ children, color = V.acc }) { return <span className="text-xs tracking-[0.28em]" style={{ ...MONO, color }}>{children}</span> }

/* ---------------- viewfinder hero ---------------- */
function Corners() {
  const c = 'absolute h-10 w-10 border-white/70'
  return (<>
    <span className={`${c} left-5 top-20 border-l-2 border-t-2 md:left-8 md:top-24`} /><span className={`${c} right-5 top-20 border-r-2 border-t-2 md:right-8 md:top-24`} />
    <span className={`${c} bottom-6 left-5 border-b-2 border-l-2 md:left-8`} /><span className={`${c} bottom-6 right-5 border-b-2 border-r-2 md:right-8`} />
  </>)
}
function Hero({ onReel }) {
  const [t, setT] = useState(0)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  useEffect(() => { const t0 = performance.now(); let raf; const f = (n) => { setT((n - t0) / 1000); raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf) }, [])
  return (
    <section className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <div className="absolute inset-0" style={{ perspective: 1400 }} onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }) }}>
        <motion.div className="absolute left-1/2 top-1/2 w-[190%] md:w-[150%]" style={{ x: '-50%', y: '-50%' }} animate={{ rotateX: 28 - tilt.y * 8, rotateZ: -10 + tilt.x * 4, rotateY: tilt.x * 6 }} transition={{ type: 'spring', stiffness: 40, damping: 16 }}>
          <motion.div animate={{ x: ['-4%', '4%', '-4%'] }} transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }} className="grid grid-cols-1 gap-3">
            {[0, 1].map((k) => <video key={k} src={SRC('wall')} poster="vid/wall_poster.jpg" autoPlay muted loop playsInline className="block w-full rounded-lg" style={{ transform: k ? 'translateX(-25%)' : undefined, filter: k ? 'brightness(.8)' : 'none' }} />)}
          </motion.div>
        </motion.div>
      </div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(8,8,10,.35), rgba(8,8,10,.85) 75%), linear-gradient(180deg, rgba(8,8,10,.55), transparent 30%, transparent 55%, rgba(8,8,10,.98))' }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)' }} />
      <div className="pointer-events-none absolute inset-0"><Corners /></div>
      <div className="pointer-events-none absolute left-6 top-24 flex items-center gap-2 text-xs md:left-12 md:top-28" style={{ ...MONO, color: V.text }}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: V.rec, opacity: Math.floor(t * 1.6) % 2 ? 1 : 0.2 }} />REC <span className="opacity-60">{tc(t)}</span>
      </div>
      <div className="pointer-events-none absolute right-6 top-24 text-right text-xs leading-relaxed md:right-12 md:top-28" style={{ ...MONO, color: V.text, opacity: 0.75 }}>4K · 24 FPS<br />ISO 800 · 1/48</div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 opacity-30"><span className="absolute left-1/2 top-0 h-full w-px bg-white" /><span className="absolute left-0 top-1/2 h-px w-full bg-white" /></div>
      <div className="absolute inset-x-0 bottom-0 px-5 pb-16 md:px-12 md:pb-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}><Label>KARTHICKRAJA · MOTION DESIGNER & VIDEO EDITOR</Label></motion.div>
          <h1 className="mt-4 uppercase leading-[0.82]" style={{ ...HEAD, color: V.text, fontSize: 'clamp(4.4rem, 15vw, 15rem)', textShadow: '0 10px 60px rgba(0,0,0,.6)' }}>
            {['Motion', '& edit.'].map((w, i) => <span key={w} className="block overflow-hidden"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: EASE }}>{w}</motion.span></span>)}
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="max-w-md text-lg" style={{ ...SANS, color: V.text }}>
              I make pixels move and deadlines panic. <span style={{ color: V.soft }}>Logo animations, reels, explainers, event edits and UI motion.</span>
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex gap-3" style={SANS}>
              <button onClick={onReel} className="group flex items-center gap-3 rounded-full py-2 pl-2 pr-6 text-sm font-bold text-black" style={{ background: V.acc }}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-white transition-transform group-hover:scale-110">▶</span>Play showreel · 0:58
              </button>
              <a href="#m-work" className="rounded-full border px-6 py-3 text-sm font-bold" style={{ borderColor: 'rgba(255,255,255,.35)', color: V.text }}>See work ↓</a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- showreel theatre with chapter timeline ---------------- */
function Theatre({ close }) {
  const ref = useRef(null)
  const [t, setT] = useState(0)
  useEffect(() => { let raf; const f = () => { if (ref.current) setT(ref.current.currentTime || 0); raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f); const k = (e) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', k) } }, [close])
  const seek = (s) => { if (ref.current) { ref.current.currentTime = s; ref.current.play().catch(() => {}) } }
  const cur = [...CH].reverse().find((c) => t >= c.s) || CH[0]
  return (
    <motion.div className="fixed inset-0 z-[95] flex flex-col items-center justify-center p-4 md:p-10" style={{ background: 'rgba(4,4,6,.96)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Showreel">
      <div className="w-full max-w-[1200px]">
        <div className="mb-3 flex items-center justify-between" style={MONO}>
          <span className="text-xs" style={{ color: V.acc }}>SHOWREEL 2026 · {cur.l.toUpperCase()}</span>
          <button onClick={close} className="rounded-full px-4 py-2 text-sm font-bold text-black" style={{ ...SANS, background: V.text }}>Close</button>
        </div>
        <video ref={ref} src={SRC('showreel')} poster="vid/showreel_poster.jpg" autoPlay muted playsInline controls className="aspect-video w-full rounded-xl bg-black" />
        <div className="mt-3 flex h-10 cursor-pointer overflow-hidden rounded-md" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * REEL_LEN) }} role="slider" aria-label="Showreel chapters" aria-valuemin={0} aria-valuemax={REEL_LEN} aria-valuenow={Math.round(t)} tabIndex={0}>
          {CH.map((c, i) => { const e = CH[i + 1]?.s ?? REEL_LEN; return <div key={c.l} className="relative h-full border-r border-black/50" style={{ width: `${((e - c.s) / REEL_LEN) * 100}%`, background: c.c, opacity: c === cur ? 1 : 0.5 }}><span className="absolute left-1.5 top-1 hidden truncate text-[10px] font-bold text-white md:block" style={{ ...SANS, maxWidth: 'calc(100% - 6px)' }}>{c.l}</span></div> })}
        </div>
        <div className="relative -mt-10 h-10 pointer-events-none"><div className="absolute bottom-0 top-0 w-[2px] bg-white" style={{ left: `${(t / REEL_LEN) * 100}%` }} /></div>
        <p className="mt-3 text-center text-xs" style={{ ...MONO, color: V.soft }}>Click a coloured chapter to jump. Silent on purpose, so it can autoplay.</p>
      </div>
    </motion.div>
  )
}

/* ---------------- featured work ---------------- */
const WORK = [
  { id: 'kaveri_explainer', t: 'Logistics explainer', type: 'Explainer · 16:9 · 0:15', fun: 'Explaining truck tracking without a voice-over. The truck did all the talking.', did: ['Problem → solution → proof → logo', 'Route map that draws itself', 'Live ETA chip and counting stats'], tools: 'After Effects' },
  { id: 'expo_recap', t: 'AI Summit Expo recap', type: 'Video edit · 16:9 · 0:18', real: true, fun: 'No footage, only photos. So I made the photos move.', did: ['Ken Burns push-ins on stills', 'Flash cuts between four products', 'Lower thirds, supers and letterbox'], tools: 'Premiere Pro · After Effects' },
  { id: 'logos', t: 'Logo animations', type: 'Motion design · 16:9 · 0:14', fun: 'Four brands, four personalities. The bakery is warm, the trucks are fast, the kids bounce.', did: ['Every mark built from its parts', 'Different easing per brand', 'Wipes that hand over between brands'], tools: 'After Effects' },
  { id: 'transitions', t: 'Transition pack', type: 'Motion graphics · 16:9 · 0:11', fun: 'Five transitions I reach for when a cut needs to feel like a punch.', did: ['Glitch slice', 'Whip pan with motion blur', 'Zoom punch, ink wipe, split slide'], tools: 'After Effects · Premiere Pro' },
  { id: 'kinetic_quotes', t: 'Kinetic type', type: 'Typography in motion · 16:9 · 0:14', fun: 'Keyframes are just opinions with timestamps. Here are four of mine.', did: ['A different entrance per line', 'Hard colour cuts on the beat', 'Progress bar as a rhythm guide'], tools: 'After Effects' },
  { id: 'title_pack', t: 'YouTube title pack', type: 'Motion graphics · 16:9 · 0:12', fun: 'Drop-in graphics so a creator never has to open After Effects.', did: ['Lower third', 'Subscribe click with a bell wiggle', 'Chapter titles and end-screen icons'], tools: 'After Effects' },
]
function Featured({ w, i, open }) {
  const flip = i % 2 === 1
  return (
    <In className={`grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <button onClick={() => open(w)} className="group relative block overflow-hidden rounded-2xl bg-black text-left" aria-label={`Open ${w.t}`}>
        <AutoVideo src={SRC(w.id)} poster={`vid/${w.id}_poster.jpg`} className="block aspect-video w-full transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1 text-[11px]" style={{ ...MONO, background: 'rgba(0,0,0,.6)', color: V.text }}><span className="h-2 w-2 rounded-full" style={{ background: V.rec }} />PLAYING</span>
        {w.real && <span className="absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold text-black" style={{ ...SANS, background: V.acc }}>REAL EVENT PHOTOS</span>}
        <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100"><span className="grid h-20 w-20 place-items-center rounded-full text-2xl text-black" style={{ background: V.acc }}>▶</span></span>
      </button>
      <div style={SANS}>
        <Label color={V.soft}>0{i + 1} · {w.type.toUpperCase()}</Label>
        <h3 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] uppercase leading-[0.92]" style={{ ...HEAD, color: V.text }}>{w.t}</h3>
        <p className="mt-4 text-2xl leading-snug" style={{ ...HAND, color: V.acc }}>{w.fun}</p>
        <div className="mt-5 flex flex-wrap gap-2">{w.did.map((d) => <span key={d} className="rounded-full border px-3 py-1.5 text-xs" style={{ borderColor: V.line, color: V.text }}>{d}</span>)}</div>
        <p className="mt-4 text-xs" style={{ ...MONO, color: V.soft }}>{w.tools} · {w.real ? 'real event' : 'concept'}</p>
      </div>
    </In>
  )
}

function WorkModal({ w, close }) {
  const ref = useRef(null)
  useEffect(() => { const k = (e) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [close])
  return (
    <motion.div className="fixed inset-0 z-[95] flex items-center justify-center p-4 md:p-10" style={{ background: 'rgba(4,4,6,.95)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} role="dialog" aria-modal="true" aria-label={w.t}>
      <motion.div className="w-full max-w-[1100px]" initial={{ scale: 0.96 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
        <video ref={ref} src={SRC(w.id)} autoPlay muted loop playsInline controls className="aspect-video w-full rounded-xl bg-black" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div><div className="text-3xl uppercase" style={{ ...HEAD, color: V.text }}>{w.t}</div><div className="text-sm" style={{ ...SANS, color: V.soft }}>{w.type}</div></div>
          <button onClick={close} className="rounded-full px-5 py-2.5 text-sm font-bold text-black" style={{ ...SANS, background: V.text }}>Close</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------------- reels in phones ---------------- */
const REELS = [
  { id: 'paati_reel', t: 'Bakery reel', d: 'Fresh at 7. Gone by 11.', r: '9 / 16' },
  { id: 'ui_motion', t: 'UI motion · Sandarbh', d: 'Ask, answer, open the proof.', r: '9 / 16' },
  { id: 'margazhi_reel', t: 'Festival promo', d: 'A kolam that draws itself.', r: '9 / 16' },
  { id: 'mann_promo', t: 'Skincare promo', d: 'Slow on purpose. Very calm.', r: '1 / 1' },
]
function Reels() {
  return (
    <section className="py-24" style={{ background: V.panel }}>
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Label>02 · VERTICAL</Label><h2 className="mt-3 text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.86]" style={{ ...HEAD, color: V.text }}>Made for thumbs.</h2></div>
          <p className="max-w-sm text-lg" style={{ ...HAND, color: V.acc, fontSize: 24 }}>You have 1.7 seconds before they scroll. I use all of them.</p>
        </div>
      </div>
      <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:px-12 [&>*]:snap-center">
        {REELS.map((r, i) => (
          <In key={r.id} delay={i * 0.08} className="shrink-0">
            <div className="w-[250px] rounded-[38px] border-[7px] p-0 md:w-[280px]" style={{ borderColor: '#24242c', background: '#000' }}>
              <AutoVideo src={SRC(r.id)} poster={`vid/${r.id}_poster.jpg`} className="block w-full rounded-[31px] object-cover" style={{ aspectRatio: '9 / 16', objectFit: r.r === '1 / 1' ? 'contain' : 'cover', background: '#000' }} />
            </div>
            <div className="mt-4 px-1" style={SANS}><div className="font-bold" style={{ color: V.text }}>{r.t}</div><div className="text-sm" style={{ color: V.soft }}>{r.d}</div></div>
          </In>
        ))}
      </div>
    </section>
  )
}

/* ---------------- before / after ---------------- */
function BeforeAfter() {
  const box = useRef(null)
  const [p, setP] = useState(50)
  const drag = (e) => { const r = box.current.getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; setP(Math.max(0, Math.min(100, (x / r.width) * 100))) }
  return (
    <section className="px-5 py-24 md:px-12" style={{ background: V.bg }}>
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div style={SANS}>
          <Label>03 · THE EDIT</Label>
          <h2 className="mt-3 text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.88]" style={{ ...HEAD, color: V.text }}>Raw vs<br /><span style={{ color: V.acc }}>edited.</span></h2>
          <p className="mt-5 text-base leading-relaxed" style={{ color: V.soft }}>Drag the handle. Left is the real photo from the AI Impact Summit Expo, straight off the phone. Right is the same moment in my recap edit.</p>
          <ul className="mt-6 space-y-2 text-sm" style={{ color: V.text }}>{['Colour: lifted contrast, warmer skin', 'Framing: letterbox for a film feel', 'Story: a lower third tells you where you are', 'Motion: a slow push-in so the still breathes'].map((x) => <li key={x} className="flex gap-2"><span style={{ color: V.acc }}>▸</span>{x}</li>)}</ul>
        </div>
        <div ref={box} className="relative aspect-video select-none overflow-hidden rounded-2xl" onMouseMove={(e) => e.buttons === 1 && drag(e)} onMouseDown={drag} onTouchMove={drag} onTouchStart={drag} role="slider" aria-label="Compare raw and edited" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p)} tabIndex={0} onKeyDown={(e) => { if (e.key === 'ArrowLeft') setP((v) => Math.max(0, v - 5)); if (e.key === 'ArrowRight') setP((v) => Math.min(100, v + 5)) }}>
          <img src="vid/edit_after.jpg" alt="Edited frame" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}><img src="vid/edit_before.jpg" alt="Raw photo" className="h-full w-full object-cover" draggable={false} /></div>
          <div className="absolute bottom-0 top-0 w-[3px] cursor-ew-resize" style={{ left: `${p}%`, background: V.acc }}><span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm font-bold text-black" style={{ background: V.acc }}>⇆</span></div>
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white" style={MONO}>RAW</span><span className="absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-black" style={{ ...MONO, background: V.acc }}>EDITED</span>
        </div>
      </div>
    </section>
  )
}

/* ---------------- editor timeline (NLE) synced to the showreel ---------------- */
function Editor() {
  const vref = useRef(null)
  const [t, setT] = useState(0)
  useEffect(() => { let raf; const f = () => { if (vref.current) setT(vref.current.currentTime || 0); raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf) }, [])
  const seek = (s) => { if (vref.current) { vref.current.currentTime = s; vref.current.play().catch(() => {}) } }
  const titles = [[0, 2.5, 'TITLE'], [8.6, 15.5, 'LOGO REVEALS'], [25.6, 32.7, 'LOWER THIRD'], [51.1, 55.2, 'CTA']]
  return (
    <section className="px-5 py-24 md:px-12" style={{ background: V.panel }}>
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><Label>04 · INSIDE THE EDIT</Label><h2 className="mt-3 text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.88]" style={{ ...HEAD, color: V.text }}>How the reel is cut.</h2></div>
          <p className="max-w-sm text-sm" style={{ ...SANS, color: V.soft }}>This is the real timeline of my showreel. The playhead follows the video. Click any clip to jump to it.</p>
        </div>
        <div className="overflow-hidden rounded-2xl border" style={{ borderColor: V.line, background: '#0d0d11' }}>
          <div className="grid lg:grid-cols-[1.4fr_1fr]">
            <AutoVideo vref={vref} src={SRC('showreel')} poster="vid/showreel_poster.jpg" className="block aspect-video w-full bg-black" />
            <div className="hidden flex-col justify-between border-l p-6 lg:flex" style={{ borderColor: V.line }}>
              <div style={MONO}><div className="text-xs" style={{ color: V.soft }}>PROGRAM</div><div className="mt-1 text-4xl" style={{ color: V.acc }}>{tc(t)}</div></div>
              <div style={SANS}><div className="text-xs" style={{ ...MONO, color: V.soft }}>NOW PLAYING</div><div className="mt-1 text-3xl uppercase" style={{ ...HEAD, color: V.text }}>{([...CH].reverse().find((c) => t >= c.s) || CH[0]).l}</div></div>
              <div className="text-xs leading-relaxed" style={{ ...MONO, color: V.soft }}>1280 × 720 · 30 fps · H.264<br />12 chapters · 32 cuts</div>
            </div>
          </div>
          <div className="relative border-t p-4" style={{ borderColor: V.line }}>
            <div className="mb-2 ml-12 flex justify-between text-[10px]" style={{ ...MONO, color: V.soft }}>{[0, 10, 20, 30, 40, 50].map((s) => <span key={s}>{tc(s).slice(0, 5)}</span>)}</div>
            {[['V2', 'titles'], ['V1', 'clips'], ['A1', 'audio']].map(([k, kind]) => (
              <div key={k} className="mb-1.5 flex items-center gap-2">
                <span className="w-10 shrink-0 text-[11px]" style={{ ...MONO, color: V.soft }}>{k}</span>
                <div className="relative h-9 flex-1 overflow-hidden rounded" style={{ background: '#17171d' }}>
                  {kind === 'clips' && CH.map((c, i) => { const e = CH[i + 1]?.s ?? REEL_LEN; return <button key={c.l} onClick={() => seek(c.s)} className="absolute top-0 h-full overflow-hidden border-r-2 border-black/60 px-1.5 text-left text-[10px] font-bold text-white" style={{ ...SANS, left: `${(c.s / REEL_LEN) * 100}%`, width: `${((e - c.s) / REEL_LEN) * 100}%`, background: c.c }} aria-label={`Jump to ${c.l}`}><span className="block truncate pt-2">{c.l}</span></button> })}
                  {kind === 'titles' && titles.map(([a, b, l]) => <button key={l} onClick={() => seek(a)} className="absolute top-1 h-7 overflow-hidden rounded px-1.5 text-left text-[10px] font-bold" style={{ ...SANS, left: `${(a / REEL_LEN) * 100}%`, width: `${((b - a) / REEL_LEN) * 100}%`, background: '#3a3a48', color: V.text }}><span className="block truncate">{l}</span></button>)}
                  {kind === 'audio' && <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 200 36">{Array.from({ length: 200 }).map((_, x) => { const h = 4 + Math.abs(Math.sin(x * 0.7) * Math.cos(x * 0.13)) * 26; return <rect key={x} x={x} y={18 - h / 2} width="0.6" height={h} fill="#2E8B57" /> })}</svg>}
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute bottom-3 top-10 w-[2px]" style={{ left: `calc(3.75rem + (100% - 4.75rem) * ${t / REEL_LEN})`, background: V.rec }}><span className="absolute -left-[5px] -top-1 h-3 w-3 rotate-45" style={{ background: V.rec }} /></div>
          </div>
        </div>
        <p className="mt-3 text-xs" style={{ ...MONO, color: V.soft }}>A1 is a placeholder waveform: the reel is silent on the web so it can autoplay.</p>
      </div>
    </section>
  )
}

/* ---------------- quotes over video ---------------- */
const QUOTES = [['Keyframes are just opinions with timestamps.', 'me, at 2 am'], ['Ease in. Ease out. Never ease up.', 'motion designer’s oath'], ['“Can it be more dynamic?”', 'every client, every project'], ['Render time: 2 minutes. Actual: 2 hours.', 'After Effects, lying'], ['Good motion is invisible. Bad motion is a PowerPoint.', 'my rule'], ['Cut on the beat. Then cut it again.', 'every editor ever']]
function Quotes() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI((k) => (k + 1) % QUOTES.length), 3400); return () => clearInterval(id) }, [])
  return (
    <section className="relative overflow-hidden py-28">
      <AutoVideo src={SRC('kinetic_quotes')} className="absolute inset-0 h-full w-full object-cover opacity-25 blur-sm" />
      <div className="absolute inset-0" style={{ background: 'rgba(8,8,10,.6)' }} />
      <div className="relative mx-auto max-w-[1100px] px-5 text-center">
        <Label>MOTION THOUGHTS</Label>
        <div className="relative mt-6 h-[180px] md:h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="absolute inset-0 flex flex-col items-center justify-center" initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }} transition={{ duration: 0.45 }}>
              <p className="text-[clamp(2rem,4.6vw,3.8rem)] uppercase leading-[0.98]" style={{ ...HEAD, color: V.text }}>{QUOTES[i][0]}</p>
              <p className="mt-3 text-2xl" style={{ ...HAND, color: V.acc }}>— {QUOTES[i][1]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------------- AI workflow ---------------- */
const STEPS = [['Script & storyboard', 6, 3, 'ChatGPT for first drafts of the script. I rewrite every line.'], ['Style frames', 8, 3, 'Firefly / Midjourney for look tests. Final frames by hand.'], ['Animatic', 4, 3, 'Rough timing to music. Still very human.'], ['Animation', 16, 12, 'After Effects. AI helps with expressions and rotoscoping.'], ['Edit & grade', 8, 5, 'Premiere / DaVinci. Auto-reframe and scene detection save hours.'], ['Captions & versions', 5, 1, 'AI captions and resizing to 9:16 / 1:1. Checked by eye.']]
function AIFlow() {
  const [ai, setAI] = useState(true)
  const total = STEPS.reduce((s, x) => s + (ai ? x[2] : x[1]), 0)
  return (
    <section className="px-5 py-24 md:px-12" style={{ background: V.bg }}>
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div style={SANS}>
          <Label>05 · AI IN MY WORKFLOW</Label>
          <h2 className="mt-3 text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.88]" style={{ ...HEAD, color: V.text }}>AI renders fast.<br /><span style={{ color: V.acc }}>Taste doesn’t.</span></h2>
          <p className="mt-5 text-2xl leading-snug" style={{ ...HAND, color: V.pink }}>AI can make a video in a minute. It can’t tell you which second to cut. That’s still my job.</p>
          <ul className="mt-6 space-y-2 text-sm" style={{ color: V.text }}>{['AI for drafts, captions, resizing and roto', 'Timing, easing and story are always mine', 'No raw AI footage in client work', 'I say clearly where AI helped'].map((x) => <li key={x} className="flex gap-2"><span style={{ color: V.acc }}>▸</span>{x}</li>)}</ul>
        </div>
        <div className="rounded-2xl border p-5 md:p-7" style={{ borderColor: V.line, background: V.panel }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-full p-1" style={{ background: '#1d1d24' }} role="tablist" aria-label="Compare workflows">
              {[['Old way', false], ['With AI', true]].map(([l, v]) => (
                <button key={l} role="tab" aria-selected={ai === v} onClick={() => setAI(v)} className="relative rounded-full px-4 py-2 text-sm font-bold" style={{ ...SANS, color: ai === v ? '#000' : V.soft }}>
                  {ai === v && <motion.span layoutId="mai" className="absolute inset-0 rounded-full" style={{ background: V.acc }} />}<span className="relative">{l}</span>
                </button>
              ))}
            </div>
            <div className="text-right"><div className="text-4xl" style={{ ...HEAD, color: V.text }}>{total} hrs</div><div className="text-xs" style={{ ...SANS, color: V.soft }}>for a 30-second explainer (rough)</div></div>
          </div>
          <div className="mt-6 space-y-4">
            {STEPS.map(([n, a, b, note]) => (
              <div key={n}>
                <div className="flex justify-between text-sm font-semibold" style={{ ...SANS, color: V.text }}><span>{n}</span><span style={{ color: V.soft }}>{ai ? b : a} h</span></div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full" style={{ background: '#222' }}><motion.div className="h-full rounded-full" style={{ background: ai ? V.acc : V.pink }} animate={{ width: `${((ai ? b : a) / 16) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
                <div className="mt-1 text-xs" style={{ ...SANS, color: V.soft }}>{note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const TOOLS = [['After Effects', 'where keyframes go to party'], ['Premiere Pro', 'my cutting board'], ['DaVinci Resolve', 'for colour that makes people go “ooh”'], ['Figma', 'storyboards and style frames'], ['CapCut', 'reels at 11 pm, no shame'], ['Firefly', 'style frames on fast-forward']]
function Tools() {
  return (
    <section className="px-5 py-24 md:px-12" style={{ background: V.panel }}>
      <div className="mx-auto max-w-[1400px]">
        <Label>06 · TOOLS</Label>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {TOOLS.map(([t, d], i) => (
            <motion.div key={t} className="rounded-2xl border p-6" style={{ borderColor: V.line, background: V.card }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.07 }} whileHover={{ y: -5, borderColor: V.acc }}>
              <div className="text-2xl uppercase" style={{ ...HEAD, color: V.text }}>{t}</div>
              <div className="mt-1 text-xl" style={{ ...HAND, color: V.soft }}>{d}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const STRIP = ['logos', 'kaveri_explainer', 'expo_recap', 'kinetic_quotes', 'paati_reel', 'transitions', 'margazhi_reel', 'ui_motion', 'mann_promo', 'title_pack']
function Clapper() {
  const [k, setK] = useState(0)
  return (
    <motion.button onClick={() => setK((x) => x + 1)} onMouseEnter={() => setK((x) => x + 1)} className="relative mx-auto block w-[300px] md:w-[380px]" aria-label="Clap the clapperboard" initial="open" whileInView="shut" viewport={{ once: true, amount: 0.6 }}>
      <motion.div key={k} className="relative z-10 h-12 origin-bottom-left rounded-t-md md:h-14" style={{ background: 'repeating-linear-gradient(-55deg,#f2efe8 0 26px,#111 26px 52px)', border: '3px solid #111' }}
        variants={{ open: { rotate: -28 }, shut: { rotate: 0 } }} initial={k ? { rotate: -28 } : undefined} animate={k ? { rotate: [-28, 0, -6, 0] } : undefined} transition={{ duration: 0.45, ease: 'easeIn' }} />
      <div className="h-3 md:h-4" style={{ background: 'repeating-linear-gradient(-55deg,#f2efe8 0 26px,#111 26px 52px)', border: '3px solid #111', borderTop: 0 }} />
      <div className="rounded-b-md border-[3px] p-4 text-left md:p-5" style={{ background: '#111', borderColor: '#111', ...MONO }}>
        {[['PROD.', 'Your next project'], ['SCENE', '01'], ['TAKE', '1 (always 1, I prepare)'], ['DIRECTOR', 'Karthickraja V'], ['DATE', 'Whenever you’re ready']].map(([a, b]) => (
          <div key={a} className="flex gap-3 border-b border-white/15 py-1.5 text-[11px] md:text-xs"><span className="w-20 shrink-0" style={{ color: V.soft }}>{a}</span><span style={{ color: '#fff' }}>{b}</span></div>
        ))}
      </div>
    </motion.button>
  )
}
function FilmStrip() {
  const frames = [...STRIP, ...STRIP]
  return (
    <div className="relative -rotate-2 overflow-hidden py-3" style={{ background: '#111' }}>
      <div className="absolute inset-x-0 top-1 h-3" style={{ background: 'repeating-linear-gradient(90deg, transparent 0 10px, #f2efe8 10px 22px, transparent 22px 34px)', opacity: 0.85 }} />
      <div className="absolute inset-x-0 bottom-1 h-3" style={{ background: 'repeating-linear-gradient(90deg, transparent 0 10px, #f2efe8 10px 22px, transparent 22px 34px)', opacity: 0.85 }} />
      <motion.div className="flex w-max gap-2 px-2 py-4" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
        {frames.map((n, i) => <img key={i} src={`vid/${n}_poster.jpg`} alt="" className="h-28 w-48 rounded-sm object-cover md:h-36 md:w-64" style={{ filter: 'sepia(.25) contrast(1.05)' }} />)}
      </motion.div>
    </div>
  )
}
function Contact() {
  const P = data.person
  return (
    <section className="relative overflow-hidden pb-40 pt-24" style={{ background: V.acc, color: '#111' }}>
      <FilmStrip />
      <div className="mx-auto mt-20 grid max-w-[1300px] items-center gap-14 px-5 md:px-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="text-xs tracking-[0.28em]" style={MONO}>07 · CUT TO: CONTACT</span>
          <h2 className="mt-4 uppercase leading-[0.84]" style={{ ...HEAD, fontSize: 'clamp(3.4rem, 9vw, 8.5rem)' }}>Cut. Print.<br />That’s a wrap.</h2>
          <p className="mt-4 text-2xl" style={HAND}>Now let’s make your thing move. Reply rendered in under 24 hours.</p>
          <div className="mt-8 flex flex-wrap gap-3" style={SANS}>
            <a href={`mailto:${P.email}`} className="rounded-full px-7 py-4 text-sm font-bold text-white" style={{ background: '#111' }}>{P.email}</a>
            <a href={P.linkedin} target="_blank" rel="noreferrer" className="rounded-full border-2 border-black px-7 py-4 text-sm font-bold">LinkedIn ↗</a>
            <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="rounded-full border-2 border-black px-7 py-4 text-sm font-bold">Résumé</a>
          </div>
        </div>
        <div><Clapper /><p className="mt-4 text-center text-lg" style={HAND}>hover or tap to clap ↑</p></div>
      </div>
      <p className="mx-auto mt-16 max-w-xl px-5 text-center text-xs" style={SANS}>The expo recap and before/after use real photos from the AI Impact Summit Expo 2026. Other pieces are self-initiated concepts. Videos are silent so they can autoplay.</p>
    </section>
  )
}

export default function MotionProfile() {
  const P = data.person
  const [reel, setReel] = useState(false)
  const [sel, setSel] = useState(null)
  return (
    <div style={{ background: V.bg, color: V.text }}>
      <header className="fixed inset-x-0 top-0 z-[60] backdrop-blur-md" style={{ background: 'rgba(8,8,10,.55)' }}>
        <div className="mx-auto flex max-w-[1400px] items-center gap-5 px-5 py-3.5 md:px-12" style={SANS}>
          <a href="?profile=motion" className="flex items-center gap-2 text-lg uppercase" style={HEAD}><span className="h-2.5 w-2.5 rounded-full" style={{ background: V.rec }} />Karthick</a>
          <nav className="hidden gap-5 text-sm font-semibold md:flex" style={{ color: V.soft }}><a href="#m-work" className="hover:text-white">Work</a><button onClick={() => setReel(true)} className="hover:text-white">Showreel</button></nav>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="ml-auto text-sm font-semibold" style={{ color: V.soft }}>Résumé</a>
          <a href={`mailto:${P.email}`} className="rounded-full px-4 py-1.5 text-sm font-bold text-black" style={{ background: V.acc }}>Hire me</a>
        </div>
      </header>
      <main>
        <Hero onReel={() => setReel(true)} />
        <div className="overflow-hidden border-y py-4" style={{ borderColor: V.line, background: V.bg }}>
          <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
            {[0, 1].map((k) => <span key={k} className="flex gap-10 text-2xl uppercase md:text-3xl" style={{ ...HEAD, color: V.text }}>{['Logo animation', 'Explainers', 'Reels', 'Event recaps', 'Kinetic type', 'UI motion', 'Transitions', 'Title packs'].map((t) => <span key={t} className="flex items-center gap-10">{t}<span style={{ color: V.acc }}>✦</span></span>)}</span>)}
          </motion.div>
        </div>
        <section id="m-work" className="px-5 py-24 md:px-12" style={{ background: V.bg }}>
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <div><Label>01 · SELECTED WORK</Label><h2 className="mt-3 text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.86]" style={{ ...HEAD, color: V.text }}>Things I made move.</h2></div>
              <p className="max-w-sm text-sm" style={{ ...SANS, color: V.soft }}>Every video plays as you scroll. Click one to watch it big.</p>
            </div>
            <div className="space-y-24">{WORK.map((w, i) => <Featured key={w.id} w={w} i={i} open={setSel} />)}</div>
          </div>
        </section>
        <Reels />
        <BeforeAfter />
        <Editor />
        <Quotes />
        <AIFlow />
        <Tools />
        <Contact />
      </main>
      <AnimatePresence>
        {reel && <Theatre key="reel" close={() => setReel(false)} />}
        {sel && <WorkModal key={sel.id} w={sel} close={() => setSel(null)} />}
      </AnimatePresence>
    </div>
  )
}
