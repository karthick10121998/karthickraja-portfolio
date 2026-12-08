import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { data } from '../data'
import { mocks } from './Mocks'
import { Label, Reveal, SplitHeading } from './ui'

/* ---------------- Indian Navy AI suite: interactive product switcher ---------------- */
export function AISuite({ onOpen }) {
  const suite = data.projects.filter((p) => p.suite)
  const [i, setI] = useState(0)
  const p = suite[i]
  const Mock = mocks[p.mock]
  return (
    <Reveal className="mt-16">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Inside the Navy AI suite · 4 products shown nationally</div>
          <h3 className="display mt-2 text-4xl text-snow md:text-6xl">Pick a product. Watch it work.</h3>
        </div>
        <p className="max-w-sm text-sm text-snow/75">
          Real screens are confidential, so I recreated how each product behaves as a live mock, with dummy data.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <div className="no-scrollbar flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible" role="tablist">
          {suite.map((s, k) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              data-cursor="View"
              className={`relative min-w-[220px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-ink p-4 text-left transition lg:min-w-0 ${
                k === i ? 'bg-lime text-ink shadow-[6px_6px_0_0_#0B1020]' : 'bg-cobalt-deep text-snow hover:bg-snow/10'
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs opacity-70">0{k + 1}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">{s.short}</span>
              </div>
              <div className="display mt-1 text-3xl">{s.title}</div>
              {k === i && <motion.span layoutId="suite-bar" className="absolute bottom-0 left-0 h-1.5 w-full bg-cobalt" />}
            </button>
          ))}
        </div>

        <div className="rounded-[28px] border-[3px] border-ink bg-cobalt-night p-4 md:p-6">
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <Mock />
              <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="text-lg leading-relaxed text-snow">{p.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.numbers.slice(0, 3).map((n) => (
                      <span key={n.label} className="rounded-full border-2 border-snow/25 px-3 py-1 text-xs text-snow">
                        <b className="text-lime">{n.n}</b> {n.label}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={() => onOpen(p)} className="btn-pop shrink-0 rounded-full border-[3px] border-ink bg-lime px-6 py-3 font-extrabold text-ink">
                  Read case study →
                </button>
              </div>
            </motion.div>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------------- Client work at TTG: names only ---------------- */
export function BriefWork() {
  const list = data.projects.filter((p) => p.brief)
  return (
    <Reveal className="mt-14">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Earlier client work · Technology Transformation Group · 2021–2023</div>
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((p) => (
          <div key={p.id} className="rounded-2xl border-2 border-dashed border-snow/40 p-5 text-snow transition hover:border-lime">
            <div className="font-mono text-[10px] uppercase tracking-widest text-snow/60">{p.tag}</div>
            <div className="display mt-2 text-2xl">{p.title}</div>
            <p className="mt-1 text-sm text-snow/75">{p.id === 'norwood' ? p.summary : 'UI/UX design and .NET development on a client web application.'}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-snow/55">Client projects under NDA, so I list them without screens or details.</p>
    </Reveal>
  )
}

/* ---------------- How I see design: noise → decision slider ---------------- */
function Noisy() {
  const cells = Array.from({ length: 12 })
  return (
    <div className="h-full w-full bg-[#EDEFF5] p-4">
      <div className="mb-2 flex gap-1">
        {['Overview', 'Data', 'Logs', 'Reports', 'Export', 'Settings', 'More', 'Help'].map((t) => (
          <span key={t} className="rounded bg-[#C9CEDC] px-1.5 py-0.5 text-[9px]">{t}</span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {cells.map((_, k) => (
          <div key={k} className="rounded bg-white p-1.5">
            <div className="text-[8px] text-ink/50">Metric {k + 1}</div>
            <div className="text-[13px] font-bold" style={{ color: ['#E53935', '#1E88E5', '#43A047', '#FB8C00', '#8E24AA'][k % 5] }}>
              {(k * 137) % 999}
            </div>
            <div className="mt-1 h-1 rounded" style={{ width: `${30 + ((k * 29) % 70)}%`, background: ['#E53935', '#1E88E5', '#43A047', '#FB8C00'][k % 4] }} />
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1">
        {Array.from({ length: 5 }).map((_, k) => (
          <div key={k} className="flex gap-1">
            {Array.from({ length: 6 }).map((__, j) => (
              <span key={j} className="h-3 flex-1 rounded-sm bg-white" />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1">
        {['Apply', 'Reset', 'Save', 'Share', 'Print', 'Refresh'].map((t) => (
          <span key={t} className="rounded border border-ink/30 px-1.5 py-0.5 text-[9px]">{t}</span>
        ))}
      </div>
    </div>
  )
}

function Clear() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-snow py-6 pl-[26%] pr-6 md:py-8 md:pr-10">
      <div className="font-mono text-[10px] uppercase tracking-widest text-cobalt">Today · needs your attention</div>
      <div>
        <div className="display text-6xl text-ink md:text-7xl">3 tasks</div>
        <p className="mt-1 text-ink/70">are blocking this week’s release. Everything else is on track.</p>
      </div>
      <div className="space-y-2">
        {['Approve design review', 'Fix login error on Android', 'Confirm launch date'].map((t, k) => (
          <div key={t} className="flex items-center gap-3 rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime text-xs">{k + 1}</span>
            {t}
          </div>
        ))}
      </div>
      <span className="w-fit rounded-full bg-cobalt px-5 py-2 text-sm font-bold text-snow">Start with #1 →</span>
    </div>
  )
}

export function HowISee() {
  const box = useRef(null)
  const [x, setX] = useState(96)
  const seen = useInView(box, { once: true, margin: '-30%' })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!seen) return
    if (reduce) return setX(22)
    const c = animate(96, 22, { duration: 2.2, delay: 0.4, ease: [0.6, 0, 0.2, 1], onUpdate: setX })
    return () => c.stop()
  }, [seen, reduce])
  const move = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setX(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <section id="lens" className="relative overflow-hidden bg-snow px-5 py-24 text-ink md:px-8 md:py-32">
      <div className="halftone-ink absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <Label n="✦" className="text-cobalt">How I see design</Label>
        <div className="mb-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <SplitHeading text="SAME DATA. ONE DECISION." className="display text-5xl md:text-8xl" />
          <Reveal className="text-lg text-ink/75">
            Most screens show everything they know. I ask: <b>what does this person need to decide right now?</b> Then I remove the noise until only that is left.
            <span className="mt-2 block font-hand text-3xl text-cobalt">Drag the handle →</span>
          </Reveal>
        </div>

        <Reveal>
          <div
            ref={box}
            className="relative h-[420px] select-none overflow-hidden rounded-[28px] border-[3px] border-ink shadow-[8px_8px_0_0_#0B1020] md:h-[460px]"
            onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
            onPointerDown={(e) => move(e.clientX)}
            data-cursor="Drag"
          >
            <div className="absolute inset-0"><Clear /></div>
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}><Noisy /></div>
            <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-snow">Before · everything</span>
            <span className="absolute right-4 top-4 rounded-full bg-lime px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">After · the decision</span>
            <div className="absolute inset-y-0 w-[3px] bg-ink" style={{ left: `${x}%` }}>
              <button
                aria-label="Compare before and after"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setX((v) => Math.max(4, v - 5))
                  if (e.key === 'ArrowRight') setX((v) => Math.min(96, v + 5))
                }}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-ink bg-lime text-lg font-bold"
              >
                ⇆
              </button>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

/* ---------------- What I bring + how I use AI ---------------- */
const bring = [
  { t: 'I make AI usable', d: 'I turn working AI models into tools people trust on day one: answers with sources, clear limits, and a human in control.', tag: '7 AI apps' },
  { t: 'I design for real constraints', d: 'Offline networks, strict security, 20 languages, tired operators. Constraints shape my best work, not block it.', tag: 'Offline · secure' },
  { t: 'I speak developer', d: 'Design systems, clean handoff and React.js. I stay in the build, so what ships matches what was designed.', tag: '3 design systems' },
  { t: 'I own it end to end', d: 'From user interviews and flows to high-fidelity UI, design reviews and design QA. You don’t need to manage me screen by screen.', tag: '150+ screens' },
]
const aiFlow = [
  ['Research', 'Summarise interview notes and find patterns faster, then check them against the raw notes myself.'],
  ['Ideas', 'Explore more layout and copy options in less time, then pick and refine by hand in Figma.'],
  ['Prototype', 'Turn key flows into quick React prototypes so the team can click a real thing early.'],
  ['Quality', 'Run accessibility and content checklists before handoff, so fewer issues reach the developers.'],
]
export function Value() {
  return (
    <section id="value" className="relative overflow-hidden bg-ink px-5 py-24 text-snow md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <Label n="★" className="text-lime">For hiring teams</Label>
        <SplitHeading text="WHAT I BRING TO YOUR TEAM." className="display mb-12 text-5xl md:text-8xl" />
        <div className="grid gap-5 md:grid-cols-2">
          {bring.map((b, k) => (
            <Reveal key={b.t} delay={k * 0.06}>
              <motion.div whileHover={{ y: -6, rotate: k % 2 ? 0.6 : -0.6 }} className="h-full rounded-3xl border-[3px] border-snow/80 p-6 md:p-8">
                <div className="flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:gap-4">
                  <h3 className="display text-3xl md:text-4xl">{b.t}</h3>
                  <span className="shrink-0 rounded-full bg-lime px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">{b.tag}</span>
                </div>
                <p className="mt-3 text-lg text-snow/75">{b.d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 rounded-[28px] border-[3px] border-ink bg-lime p-6 text-ink md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest">AI in my own workflow</div>
              <h3 className="display mt-2 text-4xl md:text-5xl">I design AI products, and I use AI to work faster.</h3>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {aiFlow.map(([t, d], k) => (
                <li key={t} className="rounded-2xl border-[3px] border-ink bg-snow p-4">
                  <div className="flex items-center gap-2">
                    <span className="display flex h-8 w-8 items-center justify-center rounded-full bg-cobalt text-sm text-lime">{k + 1}</span>
                    <b className="text-lg">{t}</b>
                  </div>
                  <p className="mt-2 text-sm text-ink/75">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
