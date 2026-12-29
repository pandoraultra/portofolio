import { useEffect, useState } from 'react'
import { animate, motion, AnimatePresence, useScroll, useSpring, useMotionValue, useMotionValueEvent } from 'framer-motion'
import { Menu, X, ArrowUp } from 'lucide-react'
import { nav, profile } from '../data'
import { go } from './ui'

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

export function Header() {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false), [small, setSmall] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', v => setSmall(v > 40))
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach(n => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el) })
    const esc = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { io.disconnect(); removeEventListener('keydown', esc) }
  }, [])
  const link = (n, cls) => { const id = n.toLowerCase(); return <a key={n} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={e => { setOpen(false); go(e, id) }} className={cls}>{n}{active === id && <motion.span layoutId={open ? 'm' : 'd'} className="absolute inset-x-3 bottom-1 h-0.5 bg-ice"/>}</a> }
  return <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${small || open ? 'border-b border-paper/10 bg-ink/85 backdrop-blur-xl' : ''}`}>
    <div className={`wrap flex items-center justify-between transition-[height] duration-300 ${small ? 'h-16' : 'h-20'}`}>
      <a href="#home" onClick={e => go(e, 'home')} className="font-display text-xl font-bold">{profile.short}<span className="text-ice">_</span></a>
      <nav aria-label="Utama" className="hidden md:flex">{nav.map(n => link(n, 'relative px-3 py-3 text-sm text-paper/80 hover:text-paper'))}</nav>
      <button className="grid size-11 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>{open && <motion.nav aria-label="Seluler" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="max-h-[75svh] overflow-y-auto md:hidden"><div className="wrap flex flex-col pb-6">{nav.map(n => link(n, 'relative py-3 px-3 font-display text-3xl'))}</div></motion.nav>}</AnimatePresence>
  </header>
}

export function Progress() {
  const { scrollYProgress, scrollY } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  const [top, setTop] = useState(false)
  useMotionValueEvent(scrollY, 'change', v => setTop(v > 700))
  return <>
    <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ice"/>
    <AnimatePresence>{top && <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={e => go(e, 'home')} aria-label="Kembali ke atas" className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-ice text-ink"><ArrowUp/></motion.button>}</AnimatePresence>
  </>
}

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100), sx = useSpring(x, { stiffness: 400, damping: 35 }), sy = useSpring(y, { stiffness: 400, damping: 35 })
  const [hot, setHot] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const move = e => { x.set(e.clientX - 16); y.set(e.clientY - 16); setHot(!!e.target.closest?.('a,button')) }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [x, y])
  return <motion.div aria-hidden style={{ x: sx, y: sy }} animate={{ scale: hot ? 1.7 : 1 }} className="pointer-events-none fixed left-0 top-0 z-[75] size-8 rounded-full border border-ice mix-blend-difference"/>
}
