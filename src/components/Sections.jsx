import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ArrowUpRight, Code2, Mail } from 'lucide-react'
import { about, skills, projects, journey, profile } from '../data'
import { Title, Button, Socials } from './ui'

export function About() {
  return <section id="about" className="wrap py-28 md:py-44">
    <Title className="max-w-5xl">{about.lead}</Title>
    <div className="mt-16 grid gap-12 md:grid-cols-12">
      <p data-reveal className="text-xl text-paper/75 md:col-span-4">{about.story}</p>
      <blockquote data-clip className="bg-ice p-8 font-display text-3xl font-semibold leading-tight text-ink md:col-span-7 md:col-start-6 md:p-14 md:text-5xl">{about.philosophy}</blockquote>
    </div>
    <ul className="mt-20 md:ml-[25%]">{about.principles.map(([t, d]) => <li data-reveal key={t} className="grid gap-2 border-t border-paper/15 py-7 sm:grid-cols-2"><h3 className="text-2xl font-semibold">{t}</h3><p className="text-mute">{d}</p></li>)}</ul>
  </section>
}

export function Expertise() {
  const [open, setOpen] = useState(0)
  return <section id="expertise" className="bg-paper py-28 text-ink"><div className="wrap">
    <Title>Yang saya kerjakan</Title>
    <ul className="mt-14 border-b border-ink/25">{skills.map(([name, desc, tools], i) => <li data-reveal key={name} className="border-t border-ink/25">
      <h3><button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-6 text-left text-[clamp(1.6rem,4.5vw,3.75rem)] font-semibold leading-none hover:pl-4 transition-[padding]">{name}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0"><Plus size={32}/></motion.span></button></h3>
      <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} onAnimationComplete={() => window.dispatchEvent(new Event('resize'))} className="overflow-hidden">
        <div className="flex flex-col gap-4 pb-7 md:flex-row md:justify-between"><p className="text-lg">{desc}</p><ul className="flex flex-wrap gap-2">{tools.map((t, k) => <motion.li initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * .06 }} key={t} className="rounded-full bg-ink px-4 py-2 text-sm text-paper">{t}</motion.li>)}</ul></div>
      </motion.div>}</AnimatePresence></li>)}</ul>
  </div></section>
}

export function Projects() {
  return <section id="projects"><div data-pin className="flex min-h-svh flex-col justify-center overflow-hidden py-24">
    <div className="wrap w-full"><Title>Proyek pilihan</Title></div>
    <div className="wrap mt-10 w-full"><div><div data-track className="flex flex-col gap-14 lg:motion-safe:flex-row lg:motion-safe:gap-8">
      {projects.map(p => <motion.article key={p.name} whileHover="hover" className="min-w-0 shrink-0 lg:motion-safe:w-[min(44rem,60vw,80svh)]">
        <div data-clip className="overflow-hidden rounded-2xl"><motion.img variants={{ hover: { scale: 1.06 } }} transition={{ duration: .6 }} src={p.img} alt={`Tampilan ${p.name}`} loading="lazy" width="800" height="560" className="aspect-[16/9] w-full object-cover"/></div>
        <div className="mt-5 flex justify-between gap-4"><h3 className="text-3xl font-semibold">{p.name}</h3><p className="text-right text-mute">{p.cat}<br/>{p.year}</p></div>
        <p className="text-paper/75">{p.desc}</p><p className="mt-1 text-sm text-ice">{p.tech.join(', ')}</p>
        <div className="mt-4 flex flex-wrap gap-3"><Button href={p.live} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={17}/></Button><Button ghost href={p.code} target="_blank" rel="noreferrer">Source code <Code2 size={17}/></Button></div>
      </motion.article>)}
    </div></div></div>
  </div></section>
}

export function Experience() {
  return <section id="experience" className="wrap grid gap-14 py-28 md:grid-cols-[1fr_1.3fr] md:py-44">
    <div className="self-start md:sticky md:top-28"><Title>Perjalanan sejauh ini</Title></div>
    <ol className="relative pl-8"><span aria-hidden data-line className="absolute inset-y-0 left-0 w-0.5 bg-ice"/>
      {journey.map((j, i) => <li data-reveal key={i} className="relative pb-20 last:pb-0"><span aria-hidden className="absolute -left-[2.35rem] top-3 size-3.5 rounded-full bg-ice"/>
        <p className="font-display text-5xl text-mute">{j.year}</p><h3 className="mt-3 text-3xl font-semibold">{j.role}</h3><p className="text-ice">{j.org}</p><p className="mt-2 max-w-md text-paper/75">{j.desc}</p></li>)}
    </ol>
  </section>
}

export function Contact() {
  return <section id="contact" className="border-t border-paper/15 pt-28"><div className="wrap">
    <Title className="!text-[clamp(3rem,11vw,10rem)]">Punya ide? Mari wujudkan.</Title>
    <div data-reveal className="mt-12 grid gap-8 md:ml-[40%]">
      <p className="text-xl text-paper/75">Ceritakan apa yang ingin Anda bangun, kapan dibutuhkan, dan untuk siapa.</p>
      <p className="flex items-center gap-2"><span className="size-2 rounded-full bg-ice"/>{profile.status}</p>
      <a href={`mailto:${profile.email}`} className="break-all font-display text-3xl underline decoration-ice underline-offset-8 hover:text-ice md:text-5xl">{profile.email}</a>
      <div className="flex flex-wrap items-center gap-4"><Button href={`mailto:${profile.email}?subject=Halo`}><Mail size={18}/> Kirim email</Button><Socials/></div>
    </div>
    <footer className="mt-28 flex flex-wrap items-end justify-between gap-4 border-t border-paper/15 py-10 pr-16"><p className="font-display text-4xl font-semibold">{profile.name}</p><p className="text-sm text-mute">© {new Date().getFullYear()} {profile.name}</p></footer>
  </div></section>
}
