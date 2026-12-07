import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ThinkingLayer, ThinkingToast } from './Thinking'

/* All six profiles. Only "ready" ones show in the dock. */
export const profiles = [
  { id: 'home', label: 'UI/UX & Product', short: 'UI/UX', color: '#D6FF3D', bg: '#1F45FF', ready: true },
  { id: 'ai', label: 'AI & Conversational UX', short: 'AI', color: '#E9C46A', bg: '#070D22', ready: true },
  { id: 'research', label: 'UX Research', short: 'Research', color: '#FFE66D', bg: '#3B2A1A', ready: true },
  { id: 'engineer', label: 'Design Engineer', short: 'Engineer', color: '#FF6A3D', bg: '#09090B', ready: true },
  { id: 'graphic', label: 'Graphic & Visual', short: 'Graphic', color: '#EC008C', bg: '#141414', ready: true, light: true },
  { id: 'motion', label: 'Motion & Video', short: 'Motion', color: '#F5B841', bg: '#000', ready: true },
]

const valid = (id) => profiles.some((p) => p.id === id && p.ready)

export function useProfile() {
  const read = () => {
    let id = 'home'
    try { id = new URLSearchParams(window.location.search).get('profile') || 'home' } catch (e) { /* ignore */ }
    return valid(id) ? id : 'home'
  }
  const [profile, setProfile] = useState(read)
  useEffect(() => {
    const onPop = () => setProfile(read())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = (id) => {
    if (id === profile || !valid(id)) return
    const url = new URL(window.location.href)
    if (id === 'home') url.searchParams.delete('profile')
    else url.searchParams.set('profile', id)
    try { window.history.pushState({}, '', url) } catch (e) { /* preview frames may block this */ }
    setProfile(id)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  return [profile, go]
}

/* Role switcher: a small launcher bottom-left that never covers content,
   showing all six roles as colour dots; opens a clear panel of role cards. */
const META = {
  home: { hire: 'Hiring a UI/UX or Product Designer', icon: 'M3 5h18v14H3z M3 9h18 M8 9v10' },
  ai: { hire: 'Hiring for AI or conversational products', icon: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z' },
  research: { hire: 'Hiring a UX Researcher or Analyst', icon: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13z M15.5 15.5L21 21' },
  engineer: { hire: 'Hiring a Design Engineer / UI Developer', icon: 'M8 7l-5 5l5 5 M16 7l5 5l-5 5 M14 4l-4 16' },
  graphic: { hire: 'Hiring a Graphic or Visual Designer', icon: 'M12 3l7 11l-7 7l-7-7z M12 3v9 M12 12a1.5 1.5 0 1 0 0.01 0' },
  motion: { hire: 'Hiring a Motion Designer or Video Editor', icon: 'M4 5h16v14H4z M10 9l5 3l-5 3z' },
}
function Icon({ id, className = 'h-5 w-5' }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={META[id].icon} /></svg>
}

const STRIP_H = 44
const SHIFT_CSS = `body{padding-top:${STRIP_H}px}
[class*="fixed"][class*="inset-x-0"][class*="top-0"]{top:${STRIP_H}px !important}
[class*="sticky"][class*="top-0"]{top:${STRIP_H}px !important}`

export function ProfileDock({ profile, go }) {
  const list = profiles.filter((p) => p.ready)
  const idx = Math.max(0, list.findIndex((p) => p.id === profile))
  const cur = list[idx]
  const [open, setOpen] = useState(false)
  const [think, setThink] = useState(false)
  const [toast, setToast] = useState(false)
  const [teaser, setTeaser] = useState(false)
  const used = () => { try { return sessionStorage.getItem('kv-think') === '1' } catch (e) { return false } }
  const toggleThink = () => {
    setTeaser(false)
    setThink((t) => {
      if (!t && !used()) { setToast(true); setTimeout(() => setToast(false), 5200) }
      try { sessionStorage.setItem('kv-think', '1') } catch (e) { /* ignore */ }
      return !t
    })
  }
  useEffect(() => {
    if (used()) return
    const a = setTimeout(() => { if (window.scrollY < 400) setTeaser(true) }, 2600)
    const b = setTimeout(() => setTeaser(false), 9500)
    const onScroll = () => { if (window.scrollY > 400) setTeaser(false) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(a); clearTimeout(b); window.removeEventListener('scroll', onScroll) }
  }, [profile])
  useEffect(() => {
    const k = (e) => {
      if (e.target.closest && e.target.closest('input,textarea')) return
      if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey) toggleThink()
      if (e.key === 'Escape') setOpen(false)
      if (open && /^[1-6]$/.test(e.key)) { const p = list[+e.key - 1]; if (p) { go(p.id); setOpen(false) } }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, list, go])
  const pick = (id) => { go(id); setOpen(false) }
  return (
    <>
      <style>{SHIFT_CSS}</style>
      <nav aria-label="Portfolio roles" className="fixed left-0 right-0 top-0 z-[80] border-b border-white/10 bg-[#0E0E11] text-white" style={{ height: STRIP_H }}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center gap-3 px-3 md:px-6">
          <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 min-[1700px]:block">Same designer · 6 portfolios</span>
          <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 lg:block min-[1700px]:hidden">Viewing as</span>
          {/* desktop: every role visible */}
          <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-hidden lg:flex" role="tablist">
            {list.map((p, i) => {
              const on = p.id === profile
              return (
                <button key={p.id} role="tab" aria-selected={on} onClick={() => pick(p.id)} title={META[p.id].hire}
                  className="group relative flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors"
                  style={{ color: on ? '#111' : 'rgba(255,255,255,.72)' }}>
                  {on && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full" style={{ background: p.color }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="relative grid h-5 w-5 place-items-center rounded-full" style={{ background: on ? 'transparent' : 'transparent', color: on ? '#111' : p.color }}><Icon id={p.id} className="h-4 w-4" /></span>
                  <span className="relative whitespace-nowrap"><span className="min-[1400px]:hidden">{p.short}</span><span className="hidden min-[1400px]:inline">{p.label}</span></span>
                  {!on && <span className="pointer-events-none absolute inset-x-3 -bottom-[5px] h-[2px] origin-left scale-x-0 rounded transition-transform duration-300 group-hover:scale-x-100" style={{ background: p.color }} />}
                </button>
              )
            })}
          </div>
          {/* mobile: current role + switch */}
          <button onClick={() => setOpen((o) => !o)} className="flex min-w-0 flex-1 items-center gap-2 lg:hidden" aria-expanded={open} aria-controls="role-panel">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#111]" style={{ background: cur.color }}><Icon id={cur.id} className="h-4 w-4" /></span>
            <span className="min-w-0 text-left"><span className="block text-[9px] uppercase tracking-[0.16em] text-white/50">Viewing as · {idx + 1}/{list.length}</span><span className="block truncate text-[13px] font-semibold">{cur.label}</span></span>
          </button>
          <div className="relative shrink-0">
            <button onClick={toggleThink} aria-pressed={think} title="Show why each design choice was made (T)"
              className="relative flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold transition-colors md:px-3"
              style={{ background: think ? '#FFE66D' : 'rgba(255,230,109,.12)', color: think ? '#1F2A44' : '#FFE66D', boxShadow: think ? 'none' : 'inset 0 0 0 1px rgba(255,230,109,.35)' }}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20l4-1 11-11-3-3L5 16z M14 7l3 3" /></svg>
              <span className="hidden sm:inline">{think ? 'Thinking: on' : 'My thinking'}</span>
              {!think && !used() && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-[#FFE66D]" />}
            </button>
            <AnimatePresence>
              {teaser && !think && (
                <motion.button onClick={toggleThink} className="absolute right-0 top-[calc(100%+70px)] w-[230px] bg-[#FFE66D] p-3 text-left text-[#1F2A44] shadow-2xl"
                  initial={{ opacity: 0, y: -10, rotate: -6 }} animate={{ opacity: 1, y: 0, rotate: -2 }} exit={{ opacity: 0, y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                  
                  <span className="block text-[9.5px] uppercase tracking-[0.18em] text-[#B3261E]" style={{ fontFamily: '"Special Elite", monospace' }}>Psst, recruiter</span>
                  <span className="block text-[20px] leading-[1.05]" style={{ fontFamily: 'Caveat, cursive', fontWeight: 600 }}>Want to see <u>why</u> I designed it this way? Tap for my notes.</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="role-panel" className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 text-[12px] font-semibold hover:bg-white/10">
            <span className="flex gap-[3px]" aria-hidden>{list.map((p) => <span key={p.id} className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />)}</span>
            <span className="sr-only sm:not-sr-only md:hidden">Switch</span><span className="hidden md:inline">Which role fits?</span>
            <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
          </button>
        </div>
      </nav>
      <ThinkingLayer on={think} profile={profile} />
      <ThinkingToast show={toast} />
      <AnimatePresence>
        {open && (<>
          <motion.div key="scrim" className="fixed inset-0 z-[79] bg-black/50 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.div key="panel" id="role-panel" role="dialog" aria-label="Choose a role" className="fixed left-2 right-2 z-[81] mx-auto max-w-[760px] overflow-hidden rounded-3xl border border-white/10 bg-[#111114] p-3 text-white shadow-2xl md:p-5" style={{ top: STRIP_H + 8 }}
            initial={{ opacity: 0, y: -16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }}>
            <div className="px-1 pb-3"><div className="text-base font-semibold">Which role are you hiring for?</div><div className="text-xs text-white/55">Each role has its own portfolio, built around that job. Press 1–6 to jump.</div></div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {list.map((p, i) => {
                const on = p.id === profile
                return (
                  <motion.button key={p.id} onClick={() => pick(p.id)} aria-current={on ? 'page' : undefined} className="flex items-center gap-3 rounded-2xl border p-3 text-left"
                    style={{ borderColor: on ? p.color : 'rgba(255,255,255,.08)', background: on ? `${p.color}1f` : 'rgba(255,255,255,.03)' }}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }} whileHover={{ y: -2 }}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[#111]" style={{ background: p.color }}><Icon id={p.id} /></span>
                    <span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-sm font-semibold">{p.label}{on && <span className="rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#111]" style={{ background: p.color }}>Viewing</span>}</span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-white/55">{META[p.id].hire}</span></span>
                    <kbd className="hidden rounded-md border border-white/15 px-1.5 text-[10px] text-white/50 sm:block">{i + 1}</kbd>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </>)}
      </AnimatePresence>
    </>
  )
}

/* Full-screen wipe when entering another world */
export function WorldWipe({ profile }) {
  const [first, setFirst] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setFirst(false), 50)
    return () => clearTimeout(t)
  }, [])
  const p = profiles.find((x) => x.id === profile)
  if (first) return null
  return (
    <AnimatePresence>
      <motion.div
        key={profile}
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center"
        style={{ background: p.color }}
        initial={{ clipPath: 'inset(0 0 0 0)' }}
        animate={{ clipPath: 'inset(0 0 100% 0)' }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.8, 0, 0.2, 1] }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="display text-[12vw] leading-none text-ink md:text-[8vw]"
        >
          {p.label}
        </motion.span>
      </motion.div>
    </AnimatePresence>
  )
}
