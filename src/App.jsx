import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { data } from './data'
import { Cursor, Loader, Nav, ScrollProgress } from './components/chrome'
import Hero from './components/Hero'
import { CaseModal, Gallery, Work } from './components/Work'
import { About, Contact, Experience, Footer, Process, Recognition, Skills, Stats, Testimonials } from './components/Sections'
import { Tape } from './components/ui'
import { HowISee, Value } from './components/Extra'
import { ProfileDock, WorldWipe, useProfile } from './components/Profiles'
import AIProfile from './components/AIProfile'
import ResearchProfile from './components/ResearchProfile'
import EngineerProfile from './components/EngineerProfile'
import GraphicProfile from './components/GraphicProfile'
import MotionProfile from './components/MotionProfile'

export default function App() {
  const [loading, setLoading] = useState(() => { try { return sessionStorage.getItem('kv-loaded') !== '1' } catch (e) { return true } })
  const [active, setActive] = useState(null)
  const [profile, go] = useProfile()
  const done = useCallback(() => { setLoading(false); try { sessionStorage.setItem('kv-loaded', '1') } catch (e) { /* ignore */ } }, [])
  const close = useCallback(() => setActive(null), [])

  const openById = (id) => setActive(data.projects.find((p) => p.id === id))
  const next = () => {
    const list = data.projects.filter((p) => !p.brief)
    const i = list.findIndex((p) => p.id === active.id)
    setActive(list[(i + 1) % list.length])
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="grain overflow-x-clip">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Cursor />
      <WorldWipe profile={profile} />
      {profile === 'ai' && <AIProfile onOpen={setActive} />}
      {profile === 'research' && <ResearchProfile onOpen={setActive} />}
      {profile === 'engineer' && <EngineerProfile onOpen={setActive} />}
      {profile === 'graphic' && <GraphicProfile />}
      {profile === 'motion' && <MotionProfile />}
      {profile === 'home' && (<>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <div className="relative z-20 -mt-16 mb-[-30px]">
          <Tape items={['UI/UX DESIGN', 'AI PRODUCTS', 'DESIGN SYSTEMS', 'PROTOTYPING', 'USER RESEARCH', 'REACT.JS']} rotate={-3} tone="lime" />
          <Tape items={['7 AI APPS', '150+ SCREENS', '3 DESIGN SYSTEMS', '50K+ DOCUMENTS', '20 LANGUAGES', 'OFFLINE-FIRST']} rotate={2} tone="ink" reverse className="-mt-4" />
        </div>
        <Stats />
        <About />
        <Work onOpen={setActive} />
        <HowISee />
        <Value />
        <Gallery />
        <Process />
        <Skills />
        <Experience onOpenCase={openById} />
        <Recognition />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      </>)}
      <ProfileDock profile={profile} go={go} />
      <CaseModal p={active} onClose={close} onNext={next} />
    </div>
    </MotionConfig>
  )
}
