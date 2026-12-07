import { useEffect, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'

/* "Show my thinking": researcher's notes pinned onto every profile.
   Each note explains WHY a design choice was made — reasoning, not invented data. */

const STRIP = 'nav[aria-label="Portfolio roles"]'
export const NOTES = {
  home: [
    { sel: '#top h1', t: 'Name first, and huge. Someone deciding in seconds should know who this is before anything else.' },
    { sel: '#work h2', t: 'Work comes before my life story. Proof first, “about me” later.' },
    { sel: '#process h2', t: 'Short process on purpose. Nobody hires a 14-step diagram.' },
    { sel: '#contact h2', t: 'One clear ask at the end. Five buttons = nobody clicks any.' },
  ],
  ai: [
    { sel: 'h1', t: 'I lead with trust, not tech. People don’t want “RAG”, they want an answer they can rely on.' },
    { sel: '#ai-pipeline h2', t: 'Showing the steps = showing my working. In a Navy setting a wrong answer costs more than a slow one.' },
    { sel: '#ai-chat h2', t: 'A chat you can try beats a paragraph about chat design.' },
  ],
  research: [
    { sel: 'h1', t: 'It opens with a question, not an answer. That’s the whole job.' },
    { sel: '#rs-comic h2', t: 'Client and user are both right, just about different things. My job is the third panel.' },
    { sel: '#rs-cases h2', t: 'Case files, not a gallery. Research is a story of what I found, not how it looked.' },
    { sel: '#rs-test h2', t: 'Tick-box checklist so you can try my process, not just read it.' },
  ],
  engineer: [
    { sel: 'h1', t: 'The question for this role is “can he build it?”. So the x-ray shows design and code at once.' },
    { sel: '#lab h2', t: 'Live components, not screenshots. Developers trust what they can click.' },
    { sel: '#built h2', t: 'Exploded layers answer the real question: which parts did HE do? Screen, parts, code.' },
  ],
  graphic: [
    { sel: 'h1', t: 'Loud on purpose. A graphic portfolio that whispers loses the scroll.' },
    { sel: '#g-work h2', t: 'The filter sticks while you scroll, so 30+ pieces never feel like a maze.' },
    { sel: '#g-ai h2', t: 'Honest about AI. Hiding it would break trust the day someone asks.' },
    { sel: '#g-play h2', t: 'A game in a portfolio? People remember what they played, not what they read.' },
  ],
  motion: [
    { sel: 'h1', t: 'Video moves before you read. In motion, the first 3 seconds are the pitch.' },
    { sel: '#m-work h2', t: 'Videos play only while you can see them: less data on phones, no five clips shouting at once.' },
  ],
}

const NOTE_W = 232
function measure(list) {
  const vw = window.innerWidth
  const w = Math.min(NOTE_W, vw - 24)
  return list.map((n, i) => {
    const el = document.querySelector(n.sel)
    if (!el) return null
    const r = el.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) return null
    const sy = n.fixed ? 0 : window.scrollY
    const box = { x: r.left, y: r.top + sy, w: r.width, h: r.height }
    let nx, ny
    if (n.fixed) { nx = Math.max(12, vw - w - 16); ny = r.bottom + 10 }
    else if (vw - r.right > w + 28) { nx = r.right + 16; ny = box.y }
    else { nx = Math.min(Math.max(12, r.left + Math.min(r.width, vw) - w - 8), vw - w - 12); ny = box.y - 104 }
    if (!n.fixed) ny = Math.max(ny, 124)
    return { ...n, i, box, nx, ny, w }
  }).filter(Boolean)
}

function Note({ n, k, fixed }) {
  const [fold, setFold] = useState(false)
  const rot = k % 2 ? 1.6 : -1.8
  const pos = fixed ? 'fixed' : 'absolute'
  return (
    <>
      {!fixed && n.box.w < window.innerWidth * 0.98 && (
        <motion.div className="pointer-events-none rounded-lg" style={{ position: pos, left: n.box.x - 8, top: n.box.y - 6, width: n.box.w + 16, height: n.box.h + 12, border: '2px dashed #E5372B' }}
          initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 0.9, scale: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.08 * k }} />
      )}
      {!fixed && (
        <motion.span className="pointer-events-none grid h-6 w-6 place-items-center rounded-full text-[12px] font-bold text-white shadow-md" style={{ position: pos, left: n.box.x - 18, top: n.box.y - 16, background: '#E5372B', fontFamily: 'Inter Tight' }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ delay: 0.08 * k, type: 'spring', stiffness: 400, damping: 18 }}>{k + 1}</motion.span>
      )}
      <motion.button type="button" onClick={() => setFold((f) => !f)} aria-label={fold ? 'Show note' : 'Fold note'}
        className="pointer-events-auto text-left" style={{ position: pos, left: n.nx, top: n.ny, width: fold ? 'auto' : n.w, zIndex: 2 }}
        initial={{ opacity: 0, y: -14, rotate: rot - 6 }} animate={{ opacity: 1, y: 0, rotate: fold ? 0 : rot }} exit={{ opacity: 0, y: -8 }}
        transition={{ delay: 0.1 + 0.08 * k, type: 'spring', stiffness: 260, damping: 18 }} whileHover={{ y: -3, rotate: 0 }}>
        {fold ? (
          <span className="flex items-center gap-1.5 rounded-full bg-[#FFE66D] px-2.5 py-1 text-[12px] font-bold text-[#1F2A44] shadow-lg" style={{ fontFamily: 'Inter Tight' }}>✎ {fixed ? '' : k + 1}</span>
        ) : (
          <span className="relative block bg-[#FFE66D] px-3.5 pb-3 pt-3 text-[#1F2A44]" style={{ boxShadow: '2px 10px 18px -6px rgba(0,0,0,.45)' }}>
            <span className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[-3deg]" style={{ background: 'rgba(255,255,255,.55)' }} />
            <span className="mb-1 flex items-center justify-between text-[9.5px] uppercase tracking-[0.18em] text-[#B3261E]" style={{ fontFamily: '"Special Elite", monospace' }}>
              <span>{fixed ? 'Why · this bar' : `Why · note ${k + 1}`}</span><span className="text-[#1F2A44]/40">fold ×</span>
            </span>
            <span className="block text-[19px] leading-[1.08]" style={{ fontFamily: 'Caveat, cursive', fontWeight: 600 }}>{n.t}</span>
          </span>
        )}
      </motion.button>
    </>
  )
}

export function ThinkingLayer({ on, profile }) {
  const [items, setItems] = useState([])
  useLayoutEffect(() => {
    if (!on) { setItems([]); return }
    const list = NOTES[profile] || []
    const run = () => setItems(measure(list))
    const t1 = setTimeout(run, 60)
    const t2 = setTimeout(run, 1100)
    const iv = setInterval(run, 1500)
    window.addEventListener('resize', run)
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(iv); window.removeEventListener('resize', run) }
  }, [on, profile])
  if (typeof document === 'undefined') return null
  const flow = items.filter((n) => !n.fixed)
  const fixed = items.filter((n) => n.fixed)
  return createPortal(
    <>
      <div className="pointer-events-none absolute left-0 top-0 z-[65] w-full" style={{ height: 0 }}>
        <AnimatePresence>{flow.map((n, k) => <Note key={profile + n.sel} n={n} k={k} />)}</AnimatePresence>
      </div>
      <div className="pointer-events-none fixed left-0 top-0 z-[78] w-full" style={{ height: 0 }}>
        <AnimatePresence>{fixed.map((n, k) => <Note key={profile + n.sel} n={n} k={k} fixed />)}</AnimatePresence>
      </div>
    </>,
    document.body,
  )
}

/* Toast shown the first time notes are switched on */
export function ThinkingToast({ show }) {
  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div className="fixed bottom-4 left-4 right-4 z-[85] mx-auto max-w-sm rounded-2xl bg-[#1F2A44] p-4 text-[#FBF8EF] shadow-2xl sm:right-auto"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#FFE66D]" style={{ fontFamily: '"Special Elite", monospace' }}>Researcher’s notes · on</div>
          <div className="mt-1 text-[22px] leading-tight" style={{ fontFamily: 'Caveat, cursive', fontWeight: 600 }}>Recruiters scan, so every yellow note says <u>why</u> in one line. Switch roles, the notes follow.</div>
          <div className="mt-1 text-[11px] text-white/55">Click a note to fold it · press T to toggle</div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
