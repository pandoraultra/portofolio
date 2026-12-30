import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile, disciplines } from '../data'
import { Button, Socials } from './ui'

function IdCard() {
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const tilt = e => { if (reduce || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.x) / r.width - .5) * 12); rx.set(((e.clientY - r.y) / r.height - .5) * -12) }
  return <div style={{ perspective: 1000 }} className="relative mx-auto w-full max-w-sm">
    <div aria-hidden data-parallax="-25" className="absolute -left-6 top-10 size-24 rounded-full border border-ice/60 md:-left-12"/>
    <motion.article aria-label="Kartu identitas" onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry }} className="card relative rounded-3xl p-5">
      <div aria-hidden className="mx-auto mb-4 h-2 w-16 rounded-full bg-ink shadow-inner"/>
      <>{<img src={profile.portrait} alt={`Potret ${profile.name}`} width="400" height="440" className="portrait-dark aspect-[3/2] w-full rounded-xl object-cover"/>}<img src="/portrait-light.svg" alt={`Potret ${profile.name}`} width="400" height="440" className="portrait-light aspect-[3/2] w-full rounded-xl object-cover"/></>
      <h2 className="mt-4 text-2xl font-semibold break-words">{profile.name}</h2>
      <p className="text-ice">{profile.title}</p>
      <p className="mt-3 flex items-center gap-2 text-sm text-mute"><MapPin size={15}/>{profile.location}</p>
      <p className="mt-1 flex items-center gap-2 text-sm">{profile.status}</p>
      <p className="my-4 border-y border-paper/15 py-3 font-display text-lg leading-snug">{profile.statement}</p>
      <div className="flex items-end justify-between gap-3"><Socials/><div className="text-right text-xs text-mute">{profile.id}</div></div>
    </motion.article>
  </div>
}

export default function Hero({ ready }) {
  const ease = [.22, 1, .36, 1]
  const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease } } }
  const word = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } }
  const mx = useMotionValue(-999), my = useMotionValue(-999), x = useSpring(mx, { stiffness: 60, damping: 20 }), y = useSpring(my, { stiffness: 60, damping: 20 })
  const light = e => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.x - 300); my.set(e.clientY - r.y - 300) }
  return <section id="home" onPointerMove={light} className="relative flex flex-col overflow-hidden pt-24 md:min-h-[min(100svh,56rem)]">
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 size-[600px] rounded-full bg-[radial-gradient(circle,#D4A0171f,transparent_65%)]"/>
    <div aria-hidden data-parallax="18" className="pointer-events-none absolute -right-48 top-10 size-[44rem] max-md:opacity-40"><div className="orbit size-full rounded-full border border-dashed border-ice/25"/><div className="orbit absolute inset-24 rounded-full border border-paper/10 border-t-ice/70 [animation-direction:reverse]"/></div>
    <div className="wrap relative grid w-full flex-1 content-center items-center gap-12 py-6 md:grid-cols-12 md:gap-8">
      <motion.div initial="hidden" animate={ready ? 'show' : 'hidden'} transition={{ staggerChildren: .1, delayChildren: .25 }} className="min-w-0 md:col-span-7">
        <motion.p variants={item} className="mb-6 text-xs font-semibold uppercase tracking-[.16em] text-ice">01 / Perkenalan</motion.p>
        <motion.p variants={item} className="mb-4 text-lg text-mute">Halo, selamat datang. Saya</motion.p>
        <h1 aria-label={profile.name} className="text-[clamp(3.25rem,8vw,7.5rem)] font-bold leading-[.98] tracking-[-.03em]">{profile.name.split(' ').map((w, i) => <span key={i} aria-hidden className="block overflow-hidden pb-[.18em] -mb-[.1em] break-words"><motion.span variants={word} className="block">{w}</motion.span></span>)}</h1>
        <motion.p variants={item} className="mt-6 text-2xl font-semibold text-ice">{profile.title}</motion.p>
        <motion.p variants={item} className="mt-3 max-w-md text-lg text-paper/75">{profile.intro}</motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3"><Button to="/work">Explore my work <ArrowUpRight size={18}/></Button><Button to="/#about" ghost>About me</Button></motion.div>
      </motion.div>
      <motion.div className="md:col-span-5 lg:col-span-4 lg:col-start-9" initial={{ opacity: 0, y: 50, rotate: 3 }} animate={ready ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ delay: .45, duration: 1, ease }}><IdCard/></motion.div>
    </div>
    <div className="relative border-y border-paper/15"><div className="wrap flex items-center gap-6 py-4">
      <Link to="/#about" aria-label="Ke bagian About" className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/25"><ArrowDown size={18}/></Link>
      <div className="overflow-hidden"><div aria-hidden className="marquee flex w-max text-mute">{[0, 1].map(k => <span key={k} className="flex shrink-0">{disciplines.map(d => <span key={d} className="flex items-center gap-6 pr-6 whitespace-nowrap">{d}<span className="size-1.5 rotate-45 bg-ice"/></span>)}</span>)}</div></div>
    </div></div>
  </section>
}
