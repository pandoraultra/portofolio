import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { about, skills, journey, profile } from '../data'
import { Title } from './ui'

export function About() {
  return (
    <section className="wrap py-24 md:py-28">
      <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[.2em] text-mute">
        <span>01 / About me</span>
        <span>Personal perspective</span>
      </div>

      <h2
        data-light
        aria-label={about.lead}
        className="max-w-6xl text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-.025em]"
      >
        {about.lead.split(' ').map((w, i) => (
          <span key={i} aria-hidden className="mr-[.22em] inline-block">
            {w}
          </span>
        ))}
      </h2>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <div
          data-clip
          className="grid-lines border border-paper/20 p-6 md:col-span-4"
        >
          <>{<img
            src={profile.portrait}
            alt="Portrait of Theo"
            loading="lazy"
            width="400"
            height="440"
            className="portrait-dark w-full"
          />}<img
            src="/portrait-light.svg"
            alt="Portrait of Theo"
            loading="lazy"
            width="400"
            height="440"
            className="portrait-light w-full"
          /></>
          <p className="mt-4 font-display text-2xl">{profile.name}</p>
          <p className="text-mute">{profile.title}</p>
          <div className="mt-6 border-t border-paper/15 pt-4">
            <p className="text-xs uppercase tracking-[.2em] text-mute">
              Personal principle
            </p>
            <p className="mt-2 text-paper/80">
              Kendali atas arah yang kupilih.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <p data-reveal className="text-2xl text-paper/85">
            {about.story}
          </p>

          <blockquote
            data-reveal
            className="mt-12 border-l-2 border-ice pl-6 font-display text-3xl leading-tight md:text-5xl"
          >
            {about.philosophy}
          </blockquote>
        </div>
      </div>

      <ul className="mt-24 md:ml-[25%]">
        {about.principles.map(([t, d]) => (
          <li
            data-reveal
            key={t}
            className="grid gap-2 border-t border-paper/15 py-7 sm:grid-cols-2"
          >
            <h3 className="text-2xl font-semibold">{t}</h3>
            <p className="text-mute">{d}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Expertise() {
  const [open, setOpen] = useState(0)

  return (
    <section
      id="expertise"
      className="bg-paper py-24 text-ink md:py-32"
    >
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="mb-5 text-xs uppercase tracking-[.2em] text-ink/50">
            02 / Creative fields
          </div>
          <Title className="lg:!text-6xl lg:sticky lg:top-28">
            What I explore
          </Title>
          <p className="mt-6 max-w-xs text-ink/65">
            Berbagai pendekatan visual yang membentuk perjalanan kreatifku.
          </p>
        </div>

        <ul className="border-b border-ink/25 lg:col-span-8">
          {skills.map(([name, desc, tools], i) => (
            <li data-reveal key={name} className="border-t border-ink/25">
              <h3>
                <button
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-none transition-[padding] hover:pl-4"
                >
                  {name}
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    className="shrink-0"
                  >
                    <Plus size={32} />
                  </motion.span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    onAnimationComplete={() =>
                      window.dispatchEvent(new Event('resize'))
                    }
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-4 pb-7 md:flex-row md:justify-between">
                      <p className="text-lg">{desc}</p>

                      <ul className="flex flex-wrap gap-2">
                        {tools.map((t, k) => (
                          <motion.li
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: k * 0.06 }}
                            key={t}
                            className="rounded-full bg-ink px-4 py-2 text-sm text-paper"
                          >
                            {t}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section
      id="experience"
      className="wrap grid gap-14 py-28 md:grid-cols-[1fr_1.3fr] md:py-32"
    >
      <div className="self-start md:sticky md:top-28">
        <div className="mb-5 text-xs uppercase tracking-[.2em] text-mute">
          03 / The timeline
        </div>
        <Title>Creative journey</Title>
        <p className="mt-6 max-w-xs text-mute">
          Bukan perjalanan yang selalu lurus. Hanya kumpulan proses, percobaan,
          dan keputusan yang membawaku sampai di sini.
        </p>
      </div>

      <ol className="relative pl-8">
        <span
          aria-hidden
          data-line
          className="absolute inset-y-0 left-0 w-0.5 bg-ice"
        />

        {journey.map((j, i) => (
          <li
            data-reveal
            key={i}
            className="relative pb-20 last:pb-0"
          >
            <span
              aria-hidden
              className="absolute -left-[2.35rem] top-3 size-3.5 rounded-full bg-ice"
            />

            <p className="font-display text-5xl text-mute">{j.year}</p>
            <h3 className="mt-3 text-3xl font-semibold">{j.role}</h3>
            <p className="text-ice">{j.org}</p>
            <p className="mt-2 max-w-md text-paper/75">{j.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
