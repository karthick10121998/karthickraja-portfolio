import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { data } from '../data'

/* ============================================================
   GRAPHIC DESIGNER — "CMYK". Paper, black ink and the three
   print inks. Glitch = the inks slipping out of register.
   ============================================================ */

const K = { paper: '#F5F2EA', ink: '#121212', soft: '#6B675F', line: '#DCD7CC', c: '#00AEEF', m: '#EC008C', y: '#FFE500' }
const HEAD = { fontFamily: 'Anton, Impact, sans-serif', letterSpacing: '0.005em' }
const SANS = { fontFamily: '"Inter Tight", system-ui, sans-serif' }
const HAND = { fontFamily: 'Caveat, cursive', fontWeight: 600 }
const MONO = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' }
const g2 = (n) => `img/gfx2/${n}.webp`, g3 = (n) => `img/gfx3/${n}.webp`, g4 = (n) => `img/gfx4/${n}.webp`
const navy = (n) => `img/gfx/navy-poster-${n}.webp`
const EASE = [0.2, 0.8, 0.2, 1]

const CSS = `
.gl{position:relative;display:inline-block}
.gl::before,.gl::after{content:attr(data-t);position:absolute;inset:0;pointer-events:none;opacity:0}
.gl::before{color:${K.c}}
.gl::after{color:${K.m}}
.gl.on::before,.gl.on::after{opacity:.9}
.gl.reg{text-shadow:-0.03em 0.015em 0 ${K.c},0.03em -0.015em 0 ${K.m}}
.gl.on::before{animation:glA .45s steps(2) infinite}
.gl.on::after{animation:glB .45s steps(2) infinite}
@keyframes glA{0%{clip-path:inset(10% 0 60% 0);transform:translate(-0.08em,0)}25%{clip-path:inset(55% 0 20% 0);transform:translate(0.06em,0.02em)}50%{clip-path:inset(30% 0 40% 0);transform:translate(-0.05em,-0.02em)}75%{clip-path:inset(75% 0 5% 0);transform:translate(0.04em,0)}100%{clip-path:inset(0 0 85% 0);transform:translate(-0.06em,0.01em)}}
@keyframes glB{0%{clip-path:inset(60% 0 15% 0);transform:translate(0.08em,0)}25%{clip-path:inset(5% 0 70% 0);transform:translate(-0.06em,-0.02em)}50%{clip-path:inset(40% 0 35% 0);transform:translate(0.05em,0.02em)}75%{clip-path:inset(15% 0 60% 0);transform:translate(-0.04em,0)}100%{clip-path:inset(80% 0 0 0);transform:translate(0.06em,-0.01em)}}
@media (prefers-reduced-motion: reduce){.gl.on::before,.gl.on::after{animation:none}}
`

function Glitch({ text, className = '', style, auto = true }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!auto) return
    let a, b
    const loop = () => { a = setTimeout(() => { setOn(true); b = setTimeout(() => { setOn(false); loop() }, 420) }, 2400 + Math.random() * 2600) }
    loop()
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [auto])
  return <span className={`gl ${on ? 'on' : ''} ${className}`} data-t={text} style={style} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>{text}</span>
}

const In = ({ children, delay = 0, className = '', y = 36 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.75, delay, ease: EASE }}>{children}</motion.div>
)
function Tag({ children, color = K.ink, bg = 'transparent' }) {
  return <span className="inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ ...SANS, color, background: bg, borderColor: color }}>{children}</span>
}
function Dots() { return <span className="inline-flex gap-1.5" aria-hidden>{[K.c, K.m, K.y, K.ink].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</span> }

/* ---------------- HERO ---------------- */
const FLOAT = [
  { src: g2('logo'), w: 190, r: -8, s: { left: '3%', top: '18%' } },
  { src: g4('flat-inv_wedding'), w: 130, r: 7, s: { right: '5%', top: '14%' } },
  { src: g2('flat-mz2'), w: 130, r: -5, s: { right: '12%', bottom: '18%' } },
  { src: g3('flat-rg_c2'), w: 140, r: 6, s: { left: '7%', bottom: '14%' } },
  { src: g2('mb_products'), w: 200, r: 4, s: { left: '38%', bottom: '4%' } },
]
function Hero() {
  const area = useRef(null)
  return (
    <section ref={area} className="relative overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-32" style={{ background: K.paper }}>
      <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: `radial-gradient(${K.line} 1.2px, transparent 1.4px)`, backgroundSize: '18px 18px' }} />
      <div className="absolute inset-0 hidden lg:block">
        {FLOAT.map((f, i) => (
          <motion.div key={i} drag dragConstraints={area} dragElastic={0.2} whileDrag={{ scale: 1.08, zIndex: 40, rotate: 0 }} whileHover={{ scale: 1.05 }} className="absolute z-10 cursor-grab overflow-hidden rounded-lg shadow-xl active:cursor-grabbing" style={{ ...f.s, width: f.w, rotate: f.r }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.7 }}>
            <img src={f.src} alt="" draggable={false} className="pointer-events-none block w-full" />
          </motion.div>
        ))}
      </div>
      <div className="relative z-20 mx-auto max-w-[1300px] text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-3"><Dots /><span className="text-xs font-bold tracking-[0.25em]" style={{ ...SANS, color: K.soft }}>KARTHICKRAJA · PORTFOLIO 2026</span></motion.div>
        <h1 className="mt-6 uppercase leading-[0.84]" style={{ ...HEAD, color: K.ink, fontSize: 'clamp(4rem, 15vw, 15rem)' }}>
          <motion.span className="block" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}><Glitch text="Graphic" className="reg" /></motion.span>
          <motion.span className="block" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1, duration: 0.8, ease: EASE }}><Glitch text="Designer" className="reg" /></motion.span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mx-auto mt-6 max-w-xl text-lg md:text-xl" style={{ ...SANS, color: K.ink }}>
          I make brands look like they <span className="px-1" style={{ background: K.y }}>mean it.</span>
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-2 text-2xl" style={{ ...HAND, color: K.m }}>part-time kerning police, full-time pixel perfectionist</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap justify-center gap-3" style={SANS}>
          <a href="#g-work" className="rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5" style={{ background: K.ink, boxShadow: `4px 4px 0 ${K.m}` }}>See the work ↓</a>
          <a href="#g-play" className="rounded-full border-2 px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5" style={{ borderColor: K.ink, boxShadow: `4px 4px 0 ${K.c}` }}>Play the kerning game</a>
        </motion.div>
        <p className="mt-10 hidden text-sm lg:block" style={{ ...HAND, color: K.soft, fontSize: 20 }}>psst… the floating pieces are draggable</p>
      </div>
      <div className="relative z-20 mt-10 -mx-5 overflow-hidden border-y-2 py-3 md:-mx-10" style={{ borderColor: K.ink, background: K.y }}>
        <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
          {[0, 1].map((k) => <span key={k} className="flex gap-10 text-2xl uppercase md:text-3xl" style={HEAD}>{['Logos', 'Brand identity', 'Packaging', 'Posters', 'Invitations', 'Social media', 'Print', 'Thumbnails', 'Decks'].map((t) => <span key={t} className="flex items-center gap-10">{t}<span style={{ color: K.m }}>●</span></span>)}</span>)}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- QUOTES ---------------- */
const QUOTES = [
  ['“Can you make the logo bigger?”', 'every client, ever'],
  ['Comic Sans walked in. I walked out.', 'me, at a wedding banner'],
  ['If it’s not aligned, it’s not designed.', 'my grid, judging you'],
  ['Design is thinking made visual.', 'Saul Bass'],
  ['Ctrl + Z is my love language.', 'also me'],
  ['Kerning: the art of fighting with empty space.', 'and losing sometimes'],
  ['Good design is obvious. Great design is transparent.', 'Joe Sparano'],
  ['“Just make it pop.” Okay. Pop.', 'designer survival guide'],
]
function Quotes() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI((k) => (k + 1) % QUOTES.length), 3200); return () => clearInterval(id) }, [])
  return (
    <section className="px-5 py-20 md:px-10" style={{ background: K.ink, color: K.paper }}>
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <span className="text-xs font-bold tracking-[0.3em]" style={{ ...SANS, color: K.y }}>DESIGN THOUGHTS · AUTO-PLAYING</span>
        <div className="relative mt-6 h-[170px] w-full md:h-[150px]">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="absolute inset-0 flex flex-col items-center justify-center" initial={{ opacity: 0, filter: 'blur(8px)', x: -10 }} animate={{ opacity: 1, filter: 'blur(0px)', x: 0 }} exit={{ opacity: 0, filter: 'blur(8px)', x: 10 }} transition={{ duration: 0.4 }}>
              <p className="text-[clamp(1.8rem,4.4vw,3.4rem)] uppercase leading-[1]" style={HEAD}><Glitch text={QUOTES[i][0]} auto={false} /></p>
              <p className="mt-3 text-xl" style={{ ...HAND, color: K.c }}>— {QUOTES[i][1]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex gap-1.5">{QUOTES.map((_, k) => <button key={k} onClick={() => setI(k)} className="h-1.5 rounded-full transition-all" style={{ width: k === i ? 22 : 8, background: k === i ? K.m : '#444' }} aria-label={`Quote ${k + 1}`} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- ABOUT ---------------- */
function About() {
  const facts = [['Fonts installed', 'too many'], ['Filter coffees per logo', '2.5'], ['Times I said “one more tweak”', '∞'], ['Real expo posters shipped', '4']]
  return (
    <section className="px-5 py-24 md:px-10" style={{ background: K.paper }}>
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <In>
          <Tag color={K.m}>Hi, I’m Karthick</Tag>
          <p className="mt-6 text-[clamp(1.6rem,3vw,2.5rem)] leading-tight" style={{ ...SANS, fontWeight: 500, color: K.ink }}>
            I started my career writing .NET code. Somewhere between two bugs, I fell in love with fonts, and never looked back. Lately I designed AI products for the Indian Navy, and I still can’t walk past a badly kerned signboard.
          </p>
          <p className="mt-5 text-2xl" style={{ ...HAND, color: K.soft }}>(yes, I notice your wedding card font too. it’s fine. mostly.)</p>
        </In>
        <In delay={0.1} className="grid grid-cols-2 gap-3">
          {facts.map(([a, b], i) => (
            <motion.div key={a} whileHover={{ rotate: i % 2 ? 2 : -2, y: -4 }} className="rounded-2xl border-2 p-5" style={{ borderColor: K.ink, background: [K.c, K.y, K.m, '#fff'][i], color: i === 2 ? '#fff' : K.ink, boxShadow: `5px 5px 0 ${K.ink}` }}>
              <div className="text-4xl md:text-5xl" style={HEAD}>{b}</div>
              <div className="mt-2 text-sm font-semibold" style={SANS}>{a}</div>
            </motion.div>
          ))}
        </In>
      </div>
    </section>
  )
}

/* ---------------- WORK ---------------- */
const WORK = [
  { cat: 'Logos', src: g2('logo'), t: 'Paati’s Bakehouse', why: 'A loaf, three lines of steam, one stamp. Works even on a ₹30 bun bag.' },
  { cat: 'Logos', src: g2('kf_logo'), t: 'Kaveri Freight', why: 'A K that is also an arrow. Trucks only move forward.' },
  { cat: 'Logos', src: g2('ts_logo'), t: 'Tiny Sprouts', why: 'A seed with a face. Kids draw it back. That’s the test.' },
  { cat: 'Logos', src: g2('mb_logo'), t: 'Mann Botanicals', why: 'One line weight, so it survives gold foil stamping.' },
  { cat: 'Brand identity', src: g2('cards'), t: 'Paati’s · business cards', why: 'Cocoa and cream, straight from the bakery counter.' },
  { cat: 'Brand identity', src: g2('kf_stationery'), t: 'Kaveri · stationery', why: 'Navy for trust, one orange for the thing you should read.' },
  { cat: 'Brand identity', src: g2('kf_van'), t: 'Kaveri · truck livery', why: 'Readable at 60 km/h. I checked with squinting.' },
  { cat: 'Brand identity', src: g2('ts_tee'), t: 'Tiny Sprouts · uniform tee', why: 'Survives paint, juice and 200 washes. Probably.' },
  { cat: 'Packaging', src: g2('box'), t: 'Paati’s · cake box', why: 'A bun pattern you can spot from across the street.' },
  { cat: 'Packaging', src: g2('bag'), t: 'Paati’s · paper bag', why: 'The bag is the ad. People carry it home for free.' },
  { cat: 'Packaging', src: g2('mb_products'), t: 'Mann · product range', why: 'Calm on a shelf full of shouting bottles.' },
  { cat: 'Packaging', src: g2('mb_labels'), t: 'Mann · label system', why: 'Same grid, three products. Swap colour, done.' },
  { cat: 'Posters', src: navy(1), t: 'Sandarbh · AI Summit Expo', why: 'Real poster, real expo. A complex AI system in ten seconds.', real: true },
  { cat: 'Posters', src: navy(2), t: 'Echonote · AI Summit Expo', why: 'Real. One grid for all four products.', real: true },
  { cat: 'Posters', src: navy(3), t: 'Prashikshan · AI Summit Expo', why: 'Real. Block diagram first, buzzwords never.', real: true },
  { cat: 'Posters', src: navy(4), t: 'Third Eye · AI Summit Expo', why: 'Real. Read from three metres away.', real: true },
  { cat: 'Posters', src: g3('rg_poster'), t: 'Rusticgram · “they fade”', why: 'Each photo more faded than the last. The poster is the problem.' },
  { cat: 'Posters', src: g2('mz_series'), t: 'Margazhi Season · series', why: 'One kolam, three colours, one per instrument.' },
  { cat: 'Invitations', src: g4('inv_wedding'), t: 'Wedding invitation', why: 'Maroon and gold, with Tamil first. Amma approved.' },
  { cat: 'Invitations', src: g4('inv_pair'), t: 'Birthday + housewarming', why: 'One for a 5-year-old, one for a new home. Both happy.' },
  { cat: 'Social media', src: g3('rg_carousel'), t: 'Rusticgram · carousel', why: 'Four slides, one idea each. Thumb-stopping on slide one.' },
  { cat: 'Social media', src: g3('rg_story'), t: 'Rusticgram · story', why: 'One screen, one button. No confusion.' },
  { cat: 'Social media', src: g2('ts_social'), t: 'Tiny Sprouts · posts', why: 'Parents share these in WhatsApp groups. That’s the KPI.' },
  { cat: 'Social media', src: g2('kf_social'), t: 'Kaveri · LinkedIn', why: 'B2B doesn’t have to be boring.' },
  { cat: 'Print', src: g2('menu'), t: 'Paati’s · menu card', why: 'Prices you can read without your glasses.' },
  { cat: 'Print', src: g2('kf_brochure'), t: 'Kaveri · tri-fold brochure', why: 'Folds like a map, reads like one too.' },
  { cat: 'Print', src: g2('kf_rollup'), t: 'Kaveri · roll-up banner', why: 'Seven words. Expo visitors give you three seconds.' },
  { cat: 'Print', src: g3('rg_flyer'), t: 'Rusticgram · pickup flyer', why: 'Left at security desks. Scan, book, done.' },
  { cat: 'Print', src: g2('ts_stickers'), t: 'Tiny Sprouts · reward stickers', why: 'The most-wanted design in the whole school.' },
  { cat: 'Thumbnails & decks', src: g2('yt_grid'), t: 'YouTube thumbnails', why: 'Big words, one face of colour, no clutter.' },
  { cat: 'Thumbnails & decks', src: g2('flat-kf_s1'), t: 'Company profile deck', why: 'One slide, one point. Nobody reads slide 14 anyway.' },
  { cat: 'Thumbnails & decks', src: g2('flat-kf_s3'), t: 'Deck · network slide', why: 'A map that explains itself.' },
]
const CATS = ['All', ...Array.from(new Set(WORK.map((w) => w.cat)))]
const CAT_COL = { Logos: K.c, 'Brand identity': K.m, Packaging: K.y, Posters: K.c, Invitations: K.m, 'Social media': K.y, Print: K.c, 'Thumbnails & decks': K.m }

function Tile({ w, onOpen, i }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const [hov, setHov] = useState(false)
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 10); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10) }
  return (
    <motion.button layout onClick={onOpen} onMouseMove={move} onMouseEnter={() => setHov(true)} onMouseLeave={() => { setHov(false); rx.set(0); ry.set(0) }}
      className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border-2 text-left" style={{ borderColor: K.ink, rotateX: rx, rotateY: ry, transformPerspective: 900, background: '#fff' }}
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.03 }} aria-label={`Open ${w.t}`}>
      <div className="relative">
        <img src={w.src} alt={w.t} loading="lazy" className="block w-full" />
        {/* CMYK slip on hover */}
        <AnimatePresence>{hov && (<>
          <motion.img src={w.src} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full mix-blend-multiply" style={{ filter: 'grayscale(1) sepia(1) hue-rotate(150deg) saturate(6)', opacity: 0.35 }} initial={{ x: 0 }} animate={{ x: [-6, 4, -3, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
          <motion.img src={w.src} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full mix-blend-multiply" style={{ filter: 'grayscale(1) sepia(1) hue-rotate(280deg) saturate(6)', opacity: 0.35 }} initial={{ x: 0 }} animate={{ x: [6, -4, 3, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
        </>)}</AnimatePresence>
        {w.real && <span className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider" style={{ ...SANS, background: K.y, color: K.ink, border: `2px solid ${K.ink}` }}>Real · shipped</span>}
      </div>
      <div className="flex items-center justify-between gap-2 border-t-2 px-3 py-2.5" style={{ borderColor: K.ink }}>
        <span className="truncate text-sm font-bold" style={SANS}>{w.t}</span>
        <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: CAT_COL[w.cat] }} />
      </div>
    </motion.button>
  )
}

function Lightbox({ list, i, set }) {
  useEffect(() => {
    if (i === null) return
    const k = (e) => { if (e.key === 'Escape') set(null); if (e.key === 'ArrowRight') set((x) => (x + 1) % list.length); if (e.key === 'ArrowLeft') set((x) => (x + list.length - 1) % list.length) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [i, list.length, set])
  return (
    <AnimatePresence>
      {i !== null && list[i] && (
        <motion.div className="fixed inset-0 z-[95] flex flex-col items-center justify-center gap-4 p-4 md:p-10" style={{ background: 'rgba(18,18,18,.94)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => set(null)} role="dialog" aria-modal="true" aria-label={list[i].t}>
          <motion.img key={list[i].src} src={list[i].src} alt={list[i].t} className="max-h-[72vh] max-w-full rounded-lg" initial={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()} />
          <div className="max-w-2xl text-center" onClick={(e) => e.stopPropagation()}>
            <div className="text-2xl uppercase text-white md:text-3xl" style={HEAD}>{list[i].t}</div>
            <div className="mt-1 text-xl" style={{ ...HAND, color: K.y }}>{list[i].why}</div>
          </div>
          <div className="flex gap-3" onClick={(e) => e.stopPropagation()} style={SANS}>
            <button onClick={() => set((x) => (x + list.length - 1) % list.length)} className="h-11 w-11 rounded-full border-2 border-white/40 text-white" aria-label="Previous">←</button>
            <button onClick={() => set(null)} className="rounded-full px-5 font-bold" style={{ background: K.m, color: '#fff' }}>Close</button>
            <button onClick={() => set((x) => (x + 1) % list.length)} className="h-11 w-11 rounded-full border-2 border-white/40 text-white" aria-label="Next">→</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Work() {
  const [cat, setCat] = useState('All')
  const [i, setI] = useState(null)
  const list = cat === 'All' ? WORK : WORK.filter((w) => w.cat === cat)
  return (
    <section id="g-work" className="px-5 py-24 md:px-10" style={{ background: K.paper }}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Tag color={K.c}>The work</Tag>
            <h2 className="mt-4 text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.86]" style={HEAD}>Everything <span style={{ color: K.m }}>printable</span><br />and scrollable.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed" style={{ ...SANS, color: K.soft }}>{WORK.length} pieces across 8 kinds of design. Hover for an ink slip, click for the story behind each one. Yellow tags are real, shipped work; the rest are self-initiated concepts.</p>
        </div>
        <div className="sticky top-[104px] z-30 -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 py-3 md:mx-0 md:flex-wrap md:px-0" style={{ background: K.paper }} role="tablist" aria-label="Filter work">
          {CATS.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className="relative shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold" style={{ ...SANS, borderColor: K.ink, color: cat === c ? (c === 'All' || CAT_COL[c] !== K.y ? '#fff' : K.ink) : K.ink }}>
              {cat === c && <motion.span layoutId="gcat" className="absolute inset-0 rounded-full" style={{ background: c === 'All' ? K.ink : CAT_COL[c] }} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{c} <span className="opacity-60">{c === 'All' ? WORK.length : WORK.filter((w) => w.cat === c).length}</span></span>
            </button>
          ))}
        </div>
        <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">{list.map((w, k) => <Tile key={w.t} w={w} i={k} onOpen={() => setI(k)} />)}</AnimatePresence>
        </motion.div>
      </div>
      <Lightbox list={list} i={i} set={setI} />
    </section>
  )
}

/* ---------------- BRAND BOOKS ---------------- */
const BOOKS = [
  { n: 'Paati’s Bakehouse', k: 'bakery', col: '#C65D3B', line: 'Warm like the shop smells. Works on a ₹30 bag and on Instagram.', imgs: [g2('logo'), g2('cards'), g2('box'), g2('social')] },
  { n: 'Kaveri Freight', k: 'logistics', col: '#0F2340', line: 'Reliable first, modern second. Factory owners don’t buy “quirky”.', imgs: [g2('kf_logo'), g2('kf_stationery'), g2('kf_van'), g2('kf_brochure')] },
  { n: 'Tiny Sprouts', k: 'play school', col: '#2E9E5B', line: 'Happy, safe and very shareable on the parents’ WhatsApp group.', imgs: [g2('ts_logo'), g2('ts_flyer'), g2('ts_tee'), g2('ts_stickers')] },
  { n: 'Mann Botanicals', k: 'skincare', col: '#B86F52', line: 'Calm and premium on a shelf full of loud bottles.', imgs: [g2('mb_logo'), g2('mb_products'), g2('mb_labels'), g2('flat-mb_box')] },
]
function Books() {
  const [b, setB] = useState(0)
  const cur = BOOKS[b]
  return (
    <section className="px-5 py-24 md:px-10" style={{ background: cur.col, transition: 'background .6s' }}>
      <div className="mx-auto max-w-[1300px] text-white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Tag color="#fff">Brand visualisation</Tag>
            <h2 className="mt-4 text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.86]" style={HEAD}>One brand,<br />every surface.</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a brand">
            {BOOKS.map((x, k) => (
              <button key={x.n} role="tab" aria-selected={b === k} onClick={() => setB(k)} className="rounded-full border-2 border-white px-4 py-2 text-sm font-bold" style={{ ...SANS, background: b === k ? '#fff' : 'transparent', color: b === k ? x.col : '#fff' }}>{x.n}</button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={b} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <p className="mt-6 max-w-xl text-2xl" style={HAND}>{cur.line}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {cur.imgs.map((s, k) => (
                <motion.div key={s} className={`overflow-hidden rounded-xl border-2 border-white/80 ${k === 0 ? 'md:col-span-2 md:row-span-2' : k === 3 ? 'md:col-span-1' : ''}`} initial={{ opacity: 0, y: 40, rotate: k % 2 ? 2 : -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: k * 0.08, duration: 0.6, ease: EASE }}>
                  <img src={s} alt={`${cur.n} ${k + 1}`} className="h-full w-full object-cover" style={{ aspectRatio: k === 0 ? '1 / 1' : '16 / 11' }} />
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] opacity-80" style={SANS}>Concept brand · {cur.k}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ---------------- INVITATIONS (envelopes) ---------------- */
const INV = [
  { src: g4('flat-inv_wedding'), env: '#7A1A2C', t: 'Wedding', line: 'For Priya & Arjun. Maroon, gold and a little temple.' },
  { src: g4('flat-inv_bday'), env: '#1A8FD8', t: 'Birthday', line: 'Aadhya turned 5. The fish got the most compliments.' },
  { src: g4('flat-inv_house'), env: '#3E7C4F', t: 'Housewarming', line: 'Mango leaves on top, as tradition demands.' },
]
function Envelope({ x, i }) {
  const [open, setOpen] = useState(false)
  return (
    <In delay={i * 0.1}>
      <button onClick={() => setOpen((o) => !o)} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} className="relative mx-auto block w-full max-w-[300px]" style={{ perspective: 1000 }} aria-label={`Open the ${x.t} invitation`}>
        <div className="relative h-[420px]">
          <motion.img src={x.src} alt={`${x.t} invitation`} className="absolute left-[8%] w-[84%] rounded-md shadow-xl" style={{ zIndex: 2 }} animate={{ y: open ? -10 : 170 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} />
          <div className="absolute bottom-0 left-0 right-0 h-[210px] rounded-b-lg" style={{ background: x.env, zIndex: 3, clipPath: 'polygon(0 0, 50% 45%, 100% 0, 100% 100%, 0 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-[210px] rounded-lg" style={{ background: x.env, filter: 'brightness(.8)', zIndex: 1 }} />
          <motion.div className="absolute left-0 right-0 h-[120px] origin-top" style={{ bottom: 90, background: x.env, filter: 'brightness(1.1)', clipPath: 'polygon(0 0, 100% 0, 50% 100%)', zIndex: open ? 0 : 4 }} animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: 0.4 }} />
        </div>
        <div className="mt-4 text-center">
          <div className="text-2xl uppercase" style={HEAD}>{x.t}</div>
          <div className="text-lg" style={{ ...HAND, color: K.soft }}>{x.line}</div>
        </div>
      </button>
    </In>
  )
}
function Invitations() {
  return (
    <section className="px-5 py-24 md:px-10" style={{ background: '#FFF8EE' }}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-14 text-center">
          <Tag color={K.m}>Invitations</Tag>
          <h2 className="mt-4 text-[clamp(2.6rem,6vw,5.4rem)] uppercase leading-[0.9]" style={HEAD}>Some designs get printed once<br /><span style={{ color: K.m }}>and kept forever.</span></h2>
          <p className="mt-4 text-lg" style={{ ...SANS, color: K.soft }}>Hover (or tap) an envelope to open it.</p>
        </div>
        <div className="grid gap-12 md:grid-cols-3">{INV.map((x, i) => <Envelope key={x.t} x={x} i={i} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- AI ---------------- */
const STEPS = [
  ['Brief & research', 6, 4, 'ChatGPT summarises competitors. I still talk to the client.'],
  ['Moodboard', 5, 1, 'Midjourney / Firefly give 40 directions in minutes.'],
  ['Sketch & idea', 4, 4, 'Pencil. AI can’t have my ideas for me.'],
  ['Logo & layout', 8, 6, 'Illustrator, by hand. Type and spacing are never generated.'],
  ['Variations & mockups', 6, 1, 'Generative fill and AI mockups. Huge time saver.'],
  ['Final check', 2, 2, 'My eyes. Every pixel, every kern.'],
]
function AISection() {
  const [ai, setAI] = useState(true)
  const total = STEPS.reduce((s, x) => s + (ai ? x[2] : x[1]), 0)
  return (
    <section id="g-ai" className="px-5 py-24 md:px-10" style={{ background: K.ink, color: K.paper }}>
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Tag color={K.y}>AI in my workflow</Tag>
          <h2 className="mt-4 text-[clamp(2.8rem,6vw,5.6rem)] uppercase leading-[0.88]" style={HEAD}>AI changed my<br />workflow. <span style={{ color: K.c }}>Not my taste.</span></h2>
          <p className="mt-6 text-2xl leading-snug" style={{ ...HAND, color: K.y }}>AI gives me 50 logos in a minute. 49 are crimes. Picking the 1 and fixing it, that’s the job.</p>
          <ul className="mt-8 space-y-3 text-[15px]" style={SANS}>
            {['I never ship raw AI output.', 'Type, grid and spacing: always by hand.', 'AI for moodboards, variations and mockups.', 'I’m transparent about where AI helped.'].map((x, k) => <li key={x} className="flex gap-3"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: [K.c, K.m, K.y, '#fff'][k] }} />{x}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border-2 p-5 md:p-7" style={{ borderColor: '#333' }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-full p-1" style={{ background: '#222' }} role="tablist" aria-label="Compare workflows">
              {[['Old way', false], ['With AI', true]].map(([l, v]) => (
                <button key={l} role="tab" aria-selected={ai === v} onClick={() => setAI(v)} className="relative rounded-full px-4 py-2 text-sm font-bold" style={{ ...SANS, color: ai === v ? K.ink : '#aaa' }}>
                  {ai === v && <motion.span layoutId="aitog" className="absolute inset-0 rounded-full" style={{ background: K.y }} />}<span className="relative">{l}</span>
                </button>
              ))}
            </div>
            <div className="text-right" style={SANS}><div className="text-4xl" style={HEAD}>{total} hrs</div><div className="text-xs" style={{ color: '#aaa' }}>for one brand identity (rough)</div></div>
          </div>
          <div className="mt-6 space-y-4">
            {STEPS.map(([n, a, b, note]) => (
              <div key={n}>
                <div className="flex justify-between text-sm font-semibold" style={SANS}><span>{n}</span><span style={{ color: '#aaa' }}>{ai ? b : a} h</span></div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full" style={{ background: '#2a2a2a' }}><motion.div className="h-full rounded-full" style={{ background: ai && b < a ? K.c : K.m }} animate={{ width: `${((ai ? b : a) / 8) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
                <div className="mt-1 text-xs" style={{ ...SANS, color: '#999' }}>{note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- PLAY: kerning game ---------------- */
const WORD = ['W', 'A', 'V', 'E', 'S']
const TARGET = [0, 0.78, 1.5, 2.28, 2.98] // em positions that look right
const START = [0, 1.15, 1.75, 2.85, 3.3]
function Kerning() {
  const [pos, setPos] = useState(START)
  const [done, setDone] = useState(false)
  const box = useRef(null)
  const err = pos.reduce((s, p, i) => s + Math.abs((p - pos[0]) - TARGET[i]), 0)
  const score = Math.max(0, Math.round(100 - err * 45))
  const verdict = score > 92 ? 'Kerning police salutes you. 🫡' : score > 75 ? 'Not bad! Your eye is getting trained.' : score > 50 ? 'Hmm. The V and the A are not friends yet.' : 'This looks like a wedding banner from 2005.'
  return (
    <section id="g-play" className="px-5 py-24 md:px-10" style={{ background: K.y }}>
      <div className="mx-auto max-w-[1100px] text-center">
        <Tag>Play</Tag>
        <h2 className="mt-4 text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]" style={HEAD}>Can you kern better than me?</h2>
        <p className="mt-3 text-lg" style={SANS}>Drag the letters left or right until the spacing <b>feels</b> even. That’s literally my job.</p>
        <div ref={box} className="relative mx-auto mt-12 h-[180px] w-full max-w-[760px] rounded-2xl border-2 bg-white md:h-[220px]" style={{ borderColor: K.ink, boxShadow: `8px 8px 0 ${K.ink}` }}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ ...HEAD, fontSize: 'clamp(4rem, 12vw, 8.5rem)', width: '3.9em', height: '1.1em' }}>
            {WORD.map((ch, i) => (
              <motion.span key={i} drag={i === 0 ? false : 'x'} dragMomentum={false} dragElastic={0} className={`absolute top-0 select-none ${i === 0 ? '' : 'cursor-ew-resize'}`} style={{ left: `${pos[i]}em`, color: done ? K.ink : i === 0 ? K.ink : [K.ink, K.m, K.c, K.ink, K.m][i] }}
                onDragEnd={(e, info) => { const fs = parseFloat(getComputedStyle(e.target).fontSize) || 100; setPos((p) => p.map((v, k) => (k === i ? Math.max(p[k - 1] + 0.3, v + info.offset.x / fs) : v))); setDone(false) }}
                whileDrag={{ scale: 1.08 }} aria-label={`Letter ${ch}`}>{ch}</motion.span>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4" style={SANS}>
          <div className="rounded-full border-2 bg-white px-5 py-2 text-lg font-bold" style={{ borderColor: K.ink }}>Score: {score}%</div>
          <button onClick={() => { setPos(TARGET.map((t) => t)); setDone(true) }} className="rounded-full px-5 py-2 text-sm font-bold text-white" style={{ background: K.ink }}>Show my answer</button>
          <button onClick={() => { setPos(START); setDone(false) }} className="rounded-full border-2 px-5 py-2 text-sm font-bold" style={{ borderColor: K.ink }}>Reset</button>
        </div>
        <p className="mt-4 text-2xl" style={HAND}>{verdict}</p>
      </div>
    </section>
  )
}

/* ---------------- TOOLS ---------------- */
const TOOLS = [
  ['Illustrator', 'my main squeeze'], ['Photoshop', 'for when reality needs editing'], ['Figma', 'where everything starts'], ['InDesign', 'for things that get printed and kept'],
  ['Canva', 'quick wins, zero shame'], ['Firefly', 'the intern who never sleeps'], ['Midjourney', 'moodboard machine'], ['ChatGPT', 'my brainstorm buddy'],
]
function Tools() {
  return (
    <section className="px-5 py-24 md:px-10" style={{ background: K.paper }}>
      <div className="mx-auto max-w-[1300px]">
        <Tag color={K.c}>Toolbox</Tag>
        <h2 className="mt-4 text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]" style={HEAD}>The tools <span style={{ color: K.c }}>(and our relationship)</span></h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {TOOLS.map(([t, d], i) => (
            <motion.div key={t} className="rounded-2xl border-2 p-5" style={{ borderColor: K.ink, background: '#fff' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }} whileHover={{ y: -6, boxShadow: `6px 6px 0 ${[K.c, K.m, K.y, K.ink][i % 4]}` }}>
              <div className="text-2xl uppercase" style={HEAD}>{t}</div>
              <div className="mt-1 text-xl" style={{ ...HAND, color: K.soft }}>{d}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const P = data.person
  return (
    <section className="relative overflow-hidden px-5 pb-36 pt-28 md:px-10" style={{ background: K.m, color: '#fff' }}>
      <div className="mx-auto max-w-[1300px] text-center">
        <Dots />
        <h2 className="mt-6 uppercase leading-[0.84]" style={{ ...HEAD, fontSize: 'clamp(3.6rem, 12vw, 11rem)' }}><Glitch text="Let’s make" /><br /><Glitch text="it pop." /></h2>
        <p className="mt-4 text-2xl" style={{ ...HAND, color: K.y }}>(properly kerned, I promise)</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" style={SANS}>
          <a href={`mailto:${P.email}`} className="rounded-full px-7 py-4 text-sm font-bold" style={{ background: K.ink, color: '#fff', boxShadow: `5px 5px 0 ${K.y}` }}>{P.email}</a>
          <a href={P.behance} target="_blank" rel="noreferrer" className="rounded-full border-2 border-white px-7 py-4 text-sm font-bold">Behance ↗</a>
          <a href={P.linkedin} target="_blank" rel="noreferrer" className="rounded-full border-2 border-white px-7 py-4 text-sm font-bold">LinkedIn ↗</a>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="rounded-full px-7 py-4 text-sm font-bold" style={{ background: K.y, color: K.ink }}>Résumé</a>
        </div>
        <p className="mx-auto mt-12 max-w-xl text-xs opacity-80" style={SANS}>Bad kerning reports welcome. The Navy expo posters are real, shipped work. Other brands are self-initiated concepts, made with an AI-assisted workflow and finished by hand.</p>
      </div>
    </section>
  )
}

export default function GraphicProfile() {
  const P = data.person
  return (
    <div style={{ background: K.paper, color: K.ink }}>
      <style>{CSS}</style>
      <header className="fixed inset-x-0 top-0 z-[60] border-b-2 backdrop-blur-md" style={{ background: 'rgba(245,242,234,.88)', borderColor: K.ink }}>
        <div className="mx-auto flex max-w-[1300px] items-center gap-5 px-5 py-3 md:px-10" style={SANS}>
          <a href="?profile=graphic" className="flex items-center gap-2 text-lg uppercase" style={HEAD}><Dots />Karthick</a>
          <nav className="hidden gap-5 text-sm font-semibold md:flex">
            <a href="#g-work" className="hover:underline">Work</a><a href="#g-ai" className="hover:underline">AI</a><a href="#g-play" className="hover:underline">Play</a>
          </nav>
          <a href="Karthickraja_Velmurugan_UIUX_Product_Designer_Visual_Resume.pdf" target="_blank" rel="noreferrer" className="ml-auto text-sm font-semibold">Résumé</a>
          <a href={`mailto:${P.email}`} className="rounded-full px-4 py-1.5 text-sm font-bold text-white" style={{ background: K.ink, boxShadow: `3px 3px 0 ${K.m}` }}>Hire me</a>
        </div>
      </header>
      <main>
        <Hero />
        <Quotes />
        <About />
        <Work />
        <Books />
        <Invitations />
        <AISection />
        <Kerning />
        <Tools />
        <Contact />
      </main>
    </div>
  )
}
