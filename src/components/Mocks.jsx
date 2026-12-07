import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/* Recreated, animated mock screens for the confidential Navy products.
   They show how each product works without using any real screens or data. */

function useTick(ms, n, run = true) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!run || reduce) return
    const t = setInterval(() => setI((x) => (x + 1) % n), ms)
    return () => clearInterval(t)
  }, [ms, n, run, reduce])
  return i
}

function Shell({ title, children, dark = false }) {
  return (
    <div className={`overflow-hidden rounded-2xl border-[3px] border-ink ${dark ? 'bg-[#0E1424] text-snow' : 'bg-snow text-ink'} shadow-2xl`}>
      <div className="flex h-8 items-center gap-1.5 border-b-2 border-ink bg-[#161C2A] px-3">
        <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-widest text-snow/60">{title}</span>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-lime/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-lime">
          <i className="h-1.5 w-1.5 rounded-full bg-lime" /> offline · secure
        </span>
      </div>
      <div className="relative h-[330px] p-4 md:h-[360px] md:p-5">{children}</div>
    </div>
  )
}

/* ---------- Sandarbh: ask → answer with sources ---------- */
const qa = [
  {
    q: 'What is the inspection cycle for fire-fighting equipment?',
    a: 'Portable equipment is checked every month and serviced every year. Records go to the safety officer.',
    src: ['Safety Manual · p.42', 'Fire Order 2023 · §3.1'],
  },
  {
    q: 'Make 3 questions on this chapter at "Apply" level',
    a: '3 questions ready · Bloom level: Apply · 0 duplicates found in the question bank.',
    src: ['Training Notes Ch.4', 'Question Bank check'],
  },
]
export function SandarbhMock() {
  const i = useTick(5200, qa.length)
  const x = qa[i]
  return (
    <Shell title="Sandarbh.AI · ask the archive">
      <div className="flex h-full flex-col">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="flex-1 space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-cobalt px-4 py-2.5 text-sm text-snow">
              {x.q}
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex gap-2">
              <span className="display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-xs">AI</span>
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm border-2 border-ink bg-white px-4 py-2.5 text-sm">
                <Typed text={x.a} delay={0.9} />
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {x.src.map((s, k) => (
                    <motion.span
                      key={s}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 2.4 + k * 0.25 }}
                      className="rounded-md border-2 border-cobalt bg-cobalt/5 px-2 py-0.5 font-mono text-[10px] text-cobalt"
                    >
                      📄 {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-3 flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-2 text-xs text-ink/50">
          <span>Ask in text, voice or image…</span>
          <span className="ml-auto flex gap-1.5">
            {['T', '🎙', '🖼'].map((t) => (
              <span key={t} className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/5 text-[11px] text-ink">{t}</span>
            ))}
          </span>
        </div>
      </div>
    </Shell>
  )
}

function Typed({ text, delay = 0 }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? text.length : 0)
  useEffect(() => {
    if (reduce) return setN(text.length)
    setN(0)
    let t
    const start = setTimeout(() => {
      t = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(t), v) : v + 2)), 22)
    }, delay * 1000)
    return () => { clearTimeout(start); clearInterval(t) }
  }, [text, delay, reduce])
  return <span>{text.slice(0, n)}{n < text.length && <span className="animate-pulse">▍</span>}</span>
}

/* ---------- Echonote: audio → transcript → actions ---------- */
const lines = [
  ['Cdr. A', '00:02:14', 'Let’s move the drill to Thursday morning.'],
  ['Lt. B', '00:02:31', 'I’ll update the schedule and inform all teams.'],
  ['Cdr. A', '00:03:05', 'Share the final report by Friday.'],
]
export function EchonoteMock() {
  const i = useTick(1800, lines.length + 2)
  const bars = Array.from({ length: 38 })
  return (
    <Shell title="Echonote · meeting minutes">
      <div className="grid h-full gap-4 md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col">
          <div className="flex h-14 items-center gap-[3px] rounded-xl bg-ink px-3">
            {bars.map((_, k) => (
              <motion.i
                key={k}
                className={`w-[4px] rounded-full ${k / bars.length < (Math.min(i, lines.length) + 0.5) / lines.length ? 'bg-lime' : 'bg-snow/30'}`}
                animate={{ height: [8, 10 + ((k * 37) % 30), 8] }}
                transition={{ duration: 1 + (k % 5) * 0.15, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {lines.map(([who, t, s], k) => (
              <motion.div
                key={t}
                animate={{ opacity: k <= i ? 1 : 0.25, backgroundColor: k === i ? 'var(--mk-hl, rgba(214,255,61,0.45))' : 'rgba(0,0,0,0)' }}
                className="rounded-lg px-2 py-1.5 text-[13px] leading-snug"
              >
                <span className="font-mono text-[10px] text-cobalt">▶ {t}</span> <b>{who}:</b> {s}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border-2 border-ink bg-white p-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-cobalt">Decisions & actions</div>
          {[
            ['Decision', 'Drill moved to Thursday AM'],
            ['Action · Lt. B', 'Update schedule, inform teams'],
            ['Action · Cdr. A', 'Final report by Friday'],
          ].map(([k, v], n) => (
            <motion.div key={v} animate={{ opacity: n <= i - 1 ? 1 : 0.2, x: n <= i - 1 ? 0 : 8 }} className="mt-2 flex gap-2 text-[13px]">
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-[10px] ${n <= i - 1 ? 'bg-cobalt text-snow' : 'border-2 border-ink/30'}`}>✓</span>
              <span><b className="block text-[11px] uppercase tracking-wide text-ink/50">{k}</b>{v}</span>
            </motion.div>
          ))}
          <div className="mt-3 flex gap-1.5">
            {['DOCX', 'PDF'].map((f) => (
              <span key={f} className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] text-lime">↓ {f}</span>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------- Prashikshan: one lecture, many languages ---------- */
const langs = [
  ['English', 'Today we will learn about navigation safety.'],
  ['हिन्दी', 'आज हम नेविगेशन सुरक्षा के बारे में सीखेंगे।'],
  ['தமிழ்', 'இன்று நாம் வழிசெலுத்தல் பாதுகாப்பு பற்றி கற்போம்.'],
  ['తెలుగు', 'ఈ రోజు మనం నావిగేషన్ భద్రత గురించి నేర్చుకుందాం.'],
  ['മലയാളം', 'ഇന്ന് നമ്മൾ നാവിഗേഷൻ സുരക്ഷയെക്കുറിച്ച് പഠിക്കും.'],
  ['বাংলা', 'আজ আমরা নেভিগেশন নিরাপত্তা সম্পর্কে শিখব।'],
  ['ಕನ್ನಡ', 'ಇಂದು ನಾವು ನ್ಯಾವಿಗೇಷನ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ಕಲಿಯುತ್ತೇವೆ.'],
]
export function PrashikshanMock() {
  const [pick, setPick] = useState(null)
  const auto = useTick(2200, langs.length, pick === null)
  const i = pick ?? auto
  return (
    <Shell title="Prashikshan · live classroom">
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center gap-3 rounded-xl bg-ink p-3 text-snow">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5F57] opacity-75" />
            <span className="relative h-3 w-3 rounded-full bg-[#FF5F57]" />
          </span>
          <div className="text-xs">
            <b>Instructor · speaking Tamil</b>
            <div className="text-snow/60">Live to 20 languages</div>
          </div>
          <span className="ml-auto font-mono text-[10px] text-lime">● LIVE 24:16</span>
        </div>
        <div className="flex flex-1 items-center justify-center rounded-xl border-2 border-ink bg-white px-5 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ y: 14, opacity: 0, filter: 'blur(4px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -14, opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.4 }}
              className="text-xl font-semibold leading-snug md:text-2xl"
              lang="und"
            >
              {langs[i][1]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Student language">
          {langs.map(([l], k) => (
            <button
              key={l}
              onClick={(e) => { e.stopPropagation(); setPick(k) }}
              className={`relative rounded-full border-2 border-ink px-3 py-1 text-xs font-semibold transition ${k === i ? 'text-ink' : 'bg-white text-ink/70 hover:bg-lime/40'}`}
            >
              {k === i && <span className="absolute inset-0 rounded-full bg-lime" />}
              <span className="relative">{l}</span>
            </button>
          ))}
          <span className="rounded-full border-2 border-dashed border-ink/30 px-3 py-1 text-xs text-ink/50">+13 more</span>
        </div>
      </div>
    </Shell>
  )
}

/* ---------- Third Eye: floor plan + tracked path ---------- */
const pts = [[60, 210], [140, 210], [140, 120], [250, 120], [250, 60], [360, 60]]
const cams = [[55, 245, 'C1'], [150, 165, 'C2'], [255, 155, 'C3'], [365, 95, 'C4']]
export function ThirdEyeMock() {
  const i = useTick(1000, pts.length + 3)
  const step = Math.min(i, pts.length - 1)
  const times = ['10:42:05', '10:42:19', '10:42:40', '10:43:02', '10:43:15', '10:43:31']
  return (
    <Shell title="Third Eye · control room" dark>
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center gap-2 rounded-full border-2 border-snow/20 bg-snow/5 px-3 py-2 text-xs">
          <span className="text-lime">⌕</span>
          <span>Person in a red jacket near Gate 2, last 10 minutes</span>
        </div>
        <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-[1.6fr_1fr]">
          <svg viewBox="0 0 420 280" className="h-full min-h-0 w-full rounded-xl bg-[#0A1020]">
            {/* rooms */}
            <g fill="none" stroke="#3B4766" strokeWidth="2">
              <rect x="20" y="20" width="380" height="240" rx="6" />
              <path d="M20 160 H110 V260 M110 160 V90 H200 V20 M200 90 H300 V180 H400 M300 180 V260" />
            </g>
            <text x="40" y="250" fill="#56637F" fontSize="10" fontFamily="monospace">GATE 2</text>
            <text x="320" y="40" fill="#56637F" fontSize="10" fontFamily="monospace">STORE</text>
            {cams.map(([x, y, n]) => (
              <g key={n}>
                <circle cx={x} cy={y} r="22" style={{ fill: 'var(--mk-primary, #1F45FF)' }} opacity=".15" />
                <rect x={x - 7} y={y - 5} width="14" height="10" rx="2" fill="#7D8AA8" />
                <text x={x + 10} y={y - 8} fill="#7D8AA8" fontSize="9" fontFamily="monospace">{n}</text>
              </g>
            ))}
            <polyline
              points={pts.slice(0, step + 1).map((p) => p.join(',')).join(' ')}
              fill="none"
              style={{ stroke: 'var(--mk-accent, #D6FF3D)' }}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {pts.slice(0, step + 1).map((p, k) => (
              <circle key={k} cx={p[0]} cy={p[1]} r="4" style={{ fill: 'var(--mk-accent, #D6FF3D)' }} />
            ))}
            <motion.circle
              initial={{ cx: pts[0][0], cy: pts[0][1] }}
              r="8"
              fill="#FF5F57"
              stroke="#fff"
              strokeWidth="2"
              animate={{ cx: pts[step][0], cy: pts[step][1] }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </svg>
          <div className="hidden flex-col gap-1.5 overflow-hidden md:flex">
            <div className="font-mono text-[10px] uppercase tracking-widest text-lime">Movement path</div>
            {times.slice(0, step + 1).map((t, k) => (
              <motion.div key={t} initial={{ x: 10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-2 rounded-md bg-snow/5 px-2 py-1 text-[11px]">
                <span className="font-mono text-lime">{t}</span>
                <span className="text-snow/70">{['Gate 2', 'Corridor', 'Hall', 'Hall', 'Stairs', 'Store'][k]}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------- Rusticgram: phone app ---------- */
const tones = ['#C8A27A', '#9C8468', '#D9C3A0', '#7E6A55', '#B89B78', '#E3D2B4', '#8F7A62', '#CDB38E', '#A98F70']
export function RusticgramMock() {
  const i = useTick(1600, 4)
  return (
    <div className="mx-auto w-[250px] overflow-hidden rounded-[36px] border-[7px] border-ink bg-[#FBF6EE] text-ink shadow-2xl">
      <div className="flex items-center justify-between px-4 pt-4">
        <b className="font-hand text-2xl">Rusticgram</b>
        <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[9px] text-lime">128 photos</span>
      </div>
      <div className="mx-4 mt-3 rounded-2xl bg-ink p-3 text-snow">
        <div className="text-[11px] text-snow/60">Old prints at home?</div>
        <div className="text-sm font-bold">Free doorstep pickup</div>
        <div className="mt-1 text-[10px] text-lime">Originals always returned ✓</div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5 px-4">
        {tones.map((c, k) => (
          <motion.div
            key={k}
            animate={{ scale: k === i * 2 ? 1.06 : 1 }}
            className="relative aspect-square overflow-hidden rounded-lg"
            style={{ background: `linear-gradient(160deg, ${c}, #5B4A3A)`, filter: 'sepia(.35)' }}
          >
            <span className="absolute bottom-1 left-1 h-3 w-5 rounded-sm bg-white/30" />
            {k === i * 2 && (
              <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="absolute right-1 top-1 rounded-full bg-lime px-1.5 text-[9px] font-bold">
                Share
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex justify-around border-t-2 border-ink/10 px-4 py-3 text-[10px] font-semibold text-ink/60">
        <span className="text-ink">● Photos</span><span>Pickup</span><span>Family</span><span>Plan</span>
      </div>
    </div>
  )
}

export const mocks = {
  rusticgram: RusticgramMock, sandarbh: SandarbhMock, echonote: EchonoteMock, prashikshan: PrashikshanMock, thirdeye: ThirdEyeMock }
