import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../data'
import { Button, Socials, go } from './ui'

function IdCard() {
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const tilt = e => { if (reduce || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.x) / r.width - .5) * 12); rx.set(((e.clientY - r.y) / r.height - .5) * -12) }
  return <div style={{ perspective: 1000 }} className="relative mx-auto w-full max-w-sm">
    <div aria-hidden data-parallax="-25" className="absolute -left-6 top-10 size-24 rounded-full border border-ice/60 md:-left-12"/>
    <motion.article aria-label="Kartu identitas" onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry }} className="card relative rounded-3xl p-5">
      <div aria-hidden className="mx-auto mb-4 h-2 w-16 rounded-full bg-ink shadow-inner"/>
      <img src={profile.portrait} alt={`Potret ${profile.name}`} width="400" height="440" className="aspect-[5/4] w-full rounded-xl object-cover"/>
      <h2 className="mt-4 text-2xl font-semibold break-words">{profile.name}</h2>
      <p className="text-ice">{profile.title}</p>
      <p className="mt-3 flex items-center gap-2 text-sm text-mute"><MapPin size={15}/>{profile.location}</p>
      <p className="mt-1 flex items-center gap-2 text-sm"><span className="size-2 rounded-full bg-ice"/>{profile.status}</p>
      <p className="my-4 border-y border-paper/15 py-3 font-display text-lg leading-snug">{profile.statement}</p>
      <div className="flex items-end justify-between gap-3"><Socials/><div className="text-right text-xs text-mute"><div aria-hidden className="barcode mb-1 ml-auto h-6 w-20"/>{profile.id}</div></div>
    </motion.article>
  </div>
}

export default function Hero({ ready }) {
  const item = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [.22, 1, .36, 1] } } }
  return <section id="home" className="relative min-h-svh overflow-hidden pt-28 pb-16">
    <div aria-hidden data-parallax="30" className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(circle,#93a4ff26,transparent_65%)]"/>
    <div className="wrap relative grid items-center gap-14 md:grid-cols-[1.4fr_1fr] md:gap-10">
      <motion.div initial="hidden" animate={ready ? 'show' : 'hidden'} transition={{ staggerChildren: .1, delayChildren: .3 }} className="min-w-0">
        <motion.p variants={item} className="mb-4 text-lg text-mute">Halo, selamat datang. Saya</motion.p>
        <motion.h1 variants={item} className="text-[clamp(3.2rem,9vw,8.5rem)] font-bold leading-[.88] tracking-[-.045em] break-words">{profile.name}</motion.h1>
        <motion.p variants={item} className="mt-6 font-display text-2xl text-ice md:ml-[15%] md:text-3xl">{profile.title}</motion.p>
        <motion.p variants={item} className="mt-4 max-w-md text-lg text-paper/75 md:ml-[15%]">{profile.intro}</motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3 md:ml-[15%]"><Button to="projects">Explore my work <ArrowUpRight size={18}/></Button><Button to="contact" ghost>Contact me</Button></motion.div>
        <motion.a variants={item} href="#about" onClick={e => go(e, 'about')} className="mt-12 inline-flex items-center gap-3 text-sm text-mute"><motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}><ArrowDown size={18}/></motion.span>Gulir untuk melihat</motion.a>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 60, rotate: 4 }} animate={ready ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ delay: .5, duration: 1 }}><IdCard/></motion.div>
    </div>
  </section>
}
