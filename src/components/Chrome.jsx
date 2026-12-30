import { useEffect, useState } from 'react'
import { animate, motion, AnimatePresence, useScroll, useSpring, useMotionValue, useMotionValueEvent } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { profile } from '../data'

export function Loader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let alive = true, controls, current = 0
    document.body.style.overflow = 'hidden'
    const to = (v, duration) => { controls?.stop(); controls = animate(current, v, { duration, onUpdate: x => { current = x; if (alive) setN(Math.round(x)) } }); return controls }
    to(85, .7)
    const image = new Image(); image.src = profile.portrait
    // Menunggu font dan potret, maksimal 2 detik.
    Promise.race([Promise.all([document.fonts.ready, image.decode().catch(() => {})]), new Promise(r => setTimeout(r, 2000))])
      .then(() => alive && to(100, .45).then(() => alive && onDone()))
    return () => { alive = false; controls?.stop(); document.body.style.overflow = '' }
  }, [onDone])
  return <motion.div role="status" aria-label="Memuat" exit={{ y: '-100%' }} transition={{ duration: .8, ease: [.76, 0, .24, 1] }} className="fixed inset-0 z-[80] flex flex-col justify-end bg-ice p-6 text-ink md:p-12">
    <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-3xl font-semibold md:text-5xl">{profile.name}</motion.p>
    <p className="font-display text-[28vw] font-bold leading-none tabular-nums">{n}<span className="text-[8vw]">%</span></p>
    <div className="h-1 bg-ink/20"><div className="h-full origin-left bg-ink" style={{ transform: `scaleX(${n / 100})` }}/></div>
  </motion.div>
}

export function Progress() {
  const { scrollYProgress, scrollY } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  const [top, setTop] = useState(false)
  useMotionValueEvent(scrollY, 'change', v => setTop(v > 700))
  return <>
    <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ice"/>
    <AnimatePresence>{top && <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })} aria-label="Kembali ke atas" className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-ice text-ink"><ArrowUp/></motion.button>}</AnimatePresence>
  </>
}

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100), sx = useSpring(x, { stiffness: 400, damping: 35 }), sy = useSpring(y, { stiffness: 400, damping: 35 })
  const [hot, setHot] = useState(false), [label, setLabel] = useState('')
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const move = e => { x.set(e.clientX - 16); y.set(e.clientY - 16); setHot(!!e.target.closest?.('a,button')); setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor || '') }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [x, y])
  return <motion.div aria-hidden style={{ x: sx, y: sy }} animate={{ scale: label ? 2.8 : hot ? 1.7 : 1 }} className={`pointer-events-none fixed left-0 top-0 z-[75] grid size-8 place-items-center rounded-full border border-ice text-[5px] font-semibold ${label ? 'bg-ice text-ink' : ''}`}>{label}</motion.div>
}
