import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Github, Linkedin, Instagram } from 'lucide-react'
const Icons = { Github, Linkedin, Instagram }
import { socials } from '../data'
export const go = (e, id) => {
  e.preventDefault()
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', '#' + id)
}
export function Button({ href, to, ghost, children, ...rest }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0))
  const move = e => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.x - r.width / 2) * .25); y.set((e.clientY - r.y - r.height / 2) * .35) }
  return <motion.a href={to ? '#' + to : href} onClick={to ? e => go(e, to) : undefined} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} whileTap={{ scale: .96 }}
    className={`inline-flex min-h-12 items-center gap-3 rounded-full px-6 font-semibold transition-colors ${ghost ? 'border border-paper/30 hover:border-ice hover:text-ice' : 'bg-paper text-ink hover:bg-ice'}`} {...rest}>{children}</motion.a>
}
export function Socials() {
  return <ul className="flex gap-2">{socials.map(([n, url]) => { const I = Icons[n]; return <li key={n}><motion.a whileHover={{ y: -4 }} href={url} target="_blank" rel="noreferrer" aria-label={n} className="grid size-11 place-items-center rounded-full border border-paper/20 hover:border-ice hover:text-ice"><I size={18}/></motion.a></li> })}</ul>
}
export const Title = ({ children, className = '' }) => <h2 data-words aria-label={children} className={`h2 ${className}`}>{children.split(' ').map((w, i) => <span key={i} aria-hidden className="mr-[.24em] inline-block overflow-hidden pb-[.1em] align-top"><span data-word className="inline-block">{w}</span></span>)}</h2>
