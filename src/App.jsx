import { useCallback, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader, Cursor, Progress } from './components/Chrome'
import { Header } from './components/Header'
import BotSpace from './BotSpace'
import { Expand } from './Expand'
import { Home, Work } from './Pages'
import { useWorlds, Peek, Portal } from './Transition'
import { useBoundary } from './useBoundary'

// Rute dengan gestur gulir, dan transisi khusus per tujuan (selain itu: Portal).
const WORLDS = ['/', '/work']
const OVERLAYS = { '/bots': Expand }

export default function App() {
  const [ready, setReady] = useState(false)
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  )

  const themeLock = useRef(false)

  const toggleTheme = useCallback(() => {
    if (themeLock.current) return

    themeLock.current = true

    const next = theme === 'dark' ? 'light' : 'dark'
    const targetColor = next === 'light' ? '#ffffff' : '#050505'

    const applyTheme = () => {
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', targetColor)

      try {
        localStorage.setItem('portfolio-theme', next)
      } catch {}

      setTheme(next)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme()
      themeLock.current = false
      return
    }

    const x = window.innerWidth
    const y = 0
    const diameter = Math.hypot(window.innerWidth, window.innerHeight) * 2

    const reveal = document.createElement('div')
    reveal.setAttribute('aria-hidden', 'true')

    Object.assign(reveal.style, {
      position: 'fixed',
      zIndex: '99999',
      pointerEvents: 'none',
      width: diameter + 'px',
      height: diameter + 'px',
      left: x + 'px',
      top: y + 'px',
      borderRadius: '50%',
      background: targetColor,
      transform: 'translate3d(-50%, -50%, 0) scale3d(0, 0, 1)',
      transformOrigin: 'center',
      willChange: 'transform',
      backfaceVisibility: 'hidden'
    })

    document.body.appendChild(reveal)

    try {
      const animation = reveal.animate(
        [
          { transform: 'translate3d(-50%, -50%, 0) scale3d(0, 0, 1)' },
          { transform: 'translate3d(-50%, -50%, 0) scale3d(1, 1, 1)' }
        ],
        {
          duration: 1400,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        }
      )

      animation.onfinish = () => {
        applyTheme()
        reveal.remove()
        themeLock.current = false
      }

      animation.oncancel = () => {
        reveal.remove()
        applyTheme()
        themeLock.current = false
      }
    } catch {
      reveal.remove()
      applyTheme()
      themeLock.current = false
    }
  }, [theme])
  const done = useCallback(() => setReady(true), [])
  const { location, shown, covering, swap } = useWorlds(ready)
  const { charge, near, dir, go, gesture } = useBoundary(shown.pathname, ready && !covering && WORLDS.includes(shown.pathname))
  const Overlay = OVERLAYS[location.pathname] ?? Portal
  return (<>
    <AnimatePresence>{!ready && <Loader onDone={done}/>}</AnimatePresence>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-ice focus:text-ink focus:p-3">Lewati ke konten</a>
    <Progress/><Header page={shown.pathname} ready={ready} theme={theme} onToggleTheme={toggleTheme}/><Cursor/>
    <Peek charge={charge} dir={dir}/>
    <AnimatePresence>{covering && <Overlay key={location.pathname} location={location} path={location.pathname} gesture={gesture} onCovered={() => { charge.set(0); swap(false) }}/>}</AnimatePresence>
      <motion.main id="main" tabIndex={-1} key={shown.pathname} initial={shown.pathname === '/bots' ? false : { opacity: 0, top: dir * 40 }} animate={{ opacity: 1, top: 0 }} transition={{ delay: .25, duration: .7 }} className="relative outline-none">
        <Routes location={shown}>
          <Route path="/work" element={<Work ready={ready}/>}/>
          <Route path="/bots" element={<BotSpace ready={ready}/>}/>
          <Route path="*" element={<Home ready={ready}/>}/>
        </Routes>
      </motion.main>
    {ready && near && !covering && WORLDS.includes(shown.pathname) && <button onClick={go} className={`fixed left-1/2 z-40 min-h-11 w-60 -translate-x-1/2 overflow-hidden rounded-full border border-paper/25 bg-ink/90 px-4 text-sm ${dir === 1 ? 'bottom-5' : 'top-20'}`}>
      {dir === 1 ? 'Gulir lagi ke Creative Space' : 'Gulir ke atas: Personal Space'}
      <motion.span aria-hidden style={{ scaleX: charge }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ice"/>
    </button>}
  </>)
}
