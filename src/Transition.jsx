import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ease = [.76, 0, .24, 1]
const PEEK = 24 // % layar yang mengintip saat gestur penuh

// Halaman tampil (shown) baru diganti setelah panel menutup, termasuk saat back/forward.
export function useWorlds(ready) {
  const location = useLocation(), type = useNavigationType(), reduce = useReducedMotion()
  const [shown, setShown] = useState(location)
  const latest = useRef(location), saved = useRef({}), move = useRef({ type: 'POP', smooth: false })
  latest.current = location
  const covering = location.pathname !== shown.pathname
  const swap = smooth => { saved.current[shown.key] = scrollY; move.current = { type, smooth }; setShown(latest.current) }
  useLayoutEffect(() => { if (!covering && location.key !== shown.key) swap(true) }, [location.key])
  useLayoutEffect(() => {
    if (!ready) return
    const { type, smooth } = move.current
    if (!smooth) ScrollTrigger.refresh()
    const behavior = smooth && !reduce ? 'smooth' : 'instant'
    const y = type === 'POP' ? saved.current[shown.key] : undefined
    const el = document.getElementById(shown.hash.slice(1))
    if (y !== undefined) scrollTo({ top: y, behavior })
    else if (el) el.scrollIntoView({ behavior })
    else scrollTo({ top: shown.state?.bottom ? document.documentElement.scrollHeight : 0, behavior })
    if (!smooth) document.getElementById('main')?.focus({ preventScroll: true })
  }, [shown.key, ready])
  return { location, shown, covering, swap }
}

function Face({ path }) {
  const [no, name] = path === '/work' ? ['02', 'Creative Space'] : ['01', 'Personal Space']
  return <><p className="font-display text-ice text-2xl">{no}</p>
    <p className="font-display text-[clamp(3rem,11vw,10rem)] font-bold leading-[.95] tracking-[-.025em]">{name}</p>
    <div aria-hidden className="grid-lines h-24"/></>
}
const panel = 'fixed inset-0 flex flex-col justify-between border-y border-ice bg-[#0a0c16] p-6 md:p-12'

export function Peek({ charge, dir }) {
  const y = useTransform(charge, c => `${dir * (100 - c * PEEK)}%`)
  const dim = useTransform(charge, [0, 1], [0, .75])
  return useReducedMotion() ? null : <><motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none fixed inset-0 z-[63] bg-ink"/><motion.div id="peek" aria-hidden style={{ y }} className={`${panel} pointer-events-none z-[64]`}><Face path={dir === 1 ? '/work' : '/'}/></motion.div></>
}

export function Portal({ path, gesture, onCovered }) {
  const reduce = useReducedMotion()
  const [from] = useState(() => ({ d: path === '/work' ? 1 : -1, start: gesture.current ? 100 - PEEK : 100 }))
  useEffect(() => { gesture.current = false }, [])
  return <motion.div aria-hidden initial={reduce ? { opacity: 0 } : { y: `${from.d * from.start}%` }} animate={reduce ? { opacity: 1 } : { y: '0%' }} exit={reduce ? { opacity: 0 } : { y: `${-from.d * 100}%` }}
    transition={{ duration: reduce ? .15 : .7, ease }} onAnimationComplete={d => (d.y === '0%' || d.opacity === 1) && setTimeout(onCovered, reduce ? 0 : 120)} className={`${panel} z-[65]`}><Face path={path}/></motion.div>
}
