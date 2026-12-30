import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { nav, profile } from '../data'
import { ExpandLink } from '../Expand'

export function Header({ page, ready }) {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false), [small, setSmall] = useState(false)
  const location = useLocation(), drawer = useRef(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', v => setSmall(v > 40))
  const close = () => drawer.current.close()
  useEffect(() => {
    close()
    const item = nav.find(n => n[1] === location.pathname + location.hash)
    setActive(item ? item[2] : location.pathname === '/work' ? 'portfolio' : 'home')
  }, [location.key])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach(n => { const el = document.getElementById(n[2]); el && io.observe(el) })
    return () => io.disconnect()
  }, [page, ready])
  const link = ([label, to, id, expand], cls, line) => {
    const Tag = expand ? ExpandLink : Link
    return <Tag key={id} to={to} aria-current={active === id ? 'page' : undefined} onClick={close} className={cls}>{label}{line && active === id && <motion.span layoutId="nav-line" className="absolute inset-x-3 bottom-1 h-0.5 bg-ice"/>}</Tag>
  }
  return <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${page === '/bots' ? 'bg-ink' : small ? 'border-b border-paper/10 bg-ink/85 backdrop-blur-xl' : ''}`}>
      <div className={`wrap flex items-center justify-between gap-4 transition-[height] duration-300 ${small ? 'h-16' : 'h-20'}`}>
        <div className="flex items-center gap-2">
          <button onClick={() => { drawer.current.showModal(); setOpen(true) }} aria-expanded={open} aria-controls="drawer" aria-label="Buka menu" className="-ml-2 grid size-11 place-items-center rounded-full hover:bg-paper/10"><Menu/></button>
          <Link to="/" className="text-xl font-bold">{profile.short}<span className="text-ice">_</span></Link>
        </div>
        <nav aria-label="Utama" className="hidden md:flex">{nav.map(n => link(n, 'relative px-3 py-3 text-sm text-paper/80 hover:text-paper', true))}</nav>
      </div>
    </header>
    <dialog id="drawer" ref={drawer} aria-label="Menu navigasi" onClose={() => setOpen(false)} onClick={e => e.target === drawer.current && close()} className="drawer">
      <div className="p-3">
        <div className="flex items-center justify-between pl-3"><p className="text-sm text-mute">Menu</p><button onClick={close} aria-label="Tutup menu" className="grid size-11 place-items-center rounded-full border border-paper/20"><X size={20}/></button></div>
        <nav aria-label="Menu samping" className="mt-2 grid gap-1">{nav.map(n => link(n, `flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold hover:bg-paper/10 ${active === n[2] ? 'bg-paper/10 text-ice' : ''}`))}</nav>
      </div>
    </dialog>
  </>
}
