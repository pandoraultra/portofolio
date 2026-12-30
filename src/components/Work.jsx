import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, process, profile, disciplines } from '../data'
import { Title, Button } from './ui'

const num = i => String(i + 1).padStart(2, '0')

export function Intro() {
  return (
    <section id="portfolio" className="grid-lines relative overflow-hidden pb-12">
      <div className="wrap">
        <div className="mb-12 flex items-center justify-between text-xs uppercase tracking-[.2em] text-mute">
          <span>01 / Creative archive</span>
          <span>Selected explorations</span>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <h1
            data-words
            aria-label="Selected Works"
            className="text-[clamp(4rem,12vw,11rem)] font-bold leading-[.98] tracking-[-.03em] md:col-span-8"
          >
            {['Selected', 'Works'].map(w => (
              <span key={w} aria-hidden className="block overflow-hidden pb-2">
                <span data-word className="block">{w}</span>
              </span>
            ))}
          </h1>

          <div className="md:col-span-4 md:pb-6">
            <p className="text-mute">
              <span className="mr-3 text-7xl font-light text-ice">
                {String(projects.length).padStart(2, '0')}
              </span>
              works
            </p>
            <p data-reveal className="mt-4 max-w-sm text-lg text-paper/80">
              Kumpulan eksplorasi visual, eksperimen, dan karya yang menjadi
              bagian dari perjalanan kreatifku.
            </p>
          </div>
        </div>
      </div>


    </section>
  )
}

function tilt(e) {
  if (
    e.pointerType !== 'mouse' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.x) / r.width
  const y = (e.clientY - r.y) / r.height

  el.style.setProperty('--rx', `${(.5 - y) * 5}deg`)
  el.style.setProperty('--ry', `${(x - .5) * 5}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

const flat = e => {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export function Showcase() {
  const [p, setP] = useState(null)
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(0)

  const categories = [
    'All',
    ...new Set(projects.map(x => x.cat).filter(Boolean)),
  ]

  const filtered = projects
    .filter(x => filter === 'All' || x.cat === filter)
    .slice()
    .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0))

  const d = p === null ? null : projects.find(x => x.id === p)

  const open = x => setP(x.id)
  const close = () => setP(null)

  const move = direction => {
    setActive(current =>
      Math.max(0, Math.min(filtered.length - 1, current + direction))
    )
  }

  return (
    <section aria-label="Creative works" className="wrap py-16">
      <div className="mb-12 flex flex-col gap-6 border-b border-paper/15 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-mute">
            Browse by discipline
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold">
            The collection
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => {
                setFilter(c)
                setActive(0)
              }}
              aria-pressed={filter === c}
              className={`work-filter rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === c
                  ? 'border-ice bg-ice text-ink'
                  : 'border-paper/20 text-paper/70 hover:border-paper/60'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length ? (
        <>
          <div className="relative overflow-hidden rounded-[2rem] border border-paper/15 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-28px_rgba(0,0,0,0.55)]">
            
            

            <div className="relative flex h-[clamp(22rem,65vw,38rem)] items-center justify-center">
              {filtered.map((x, i) => {
                const offset = i - active
                const distance = Math.abs(offset)
                const visible = distance <= 2

                return (
                  <motion.div
                    key={x.id}
                    className="absolute left-1/2 top-1/2 w-[78%] max-w-3xl"
                    initial={false}
                    animate={{
                      x: `calc(-50% + ${offset * 74}%)`,
                      y: '-50%',
                      scale: distance === 0 ? 1 : distance === 1 ? 0.78 : 0.58,
                      opacity: visible ? (distance === 0 ? 1 : distance === 1 ? 0.55 : 0.22) : 0,
                      filter: distance === 0 ? 'brightness(1)' : `brightness(${distance === 1 ? 0.65 : 0.4})`,
                      zIndex: 10 - distance,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 170,
                      damping: 26,
                      mass: 0.8,
                    }}
                    style={{ pointerEvents: visible ? 'auto' : 'none' }}
                  >
                    <button
                      type="button"
                      onClick={() => distance === 0 ? open(x) : setActive(i)}
                      data-cursor="Explore"
                      aria-label={distance === 0 ? `Open ${x.name} details` : `Focus ${x.name}`}
                      className="group block w-full text-left"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-paper/15 shadow-2xl md:aspect-[16/10]">
                        <img
                          src={x.img}
                          alt={x.alt || x.name}
                          loading={distance <= 1 ? 'eager' : 'lazy'}
                          draggable="false"
                          className="size-full select-none object-cover"
                        />
                        <span aria-hidden className="shine absolute inset-0" />
                        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-sm font-semibold text-ice">
                          {num(i)}
                        </span>
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-sm text-mute">{x.cat} {x.year ? `/ ${x.year}` : ''}</p>
                          <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-4xl">
                            {x.name}
                          </h3>
                        </div>
                        <ArrowUpRight className="mb-1 shrink-0 text-ice" />
                      </div>
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-paper/15 pt-6">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={active === 0}
              className="rounded-full border border-paper/20 px-5 py-3 text-sm transition-colors hover:border-ice disabled:opacity-30"
            >
              Previous
            </button>

            <p className="text-sm tabular-nums text-mute">
              {String(active + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
            </p>

            <button
              type="button"
              onClick={() => move(1)}
              disabled={active === filtered.length - 1}
              className="rounded-full border border-paper/20 px-5 py-3 text-sm transition-colors hover:border-ice disabled:opacity-30"
            >
              Next
            </button>
          </div>

          <p className="mt-4 text-center text-xs tracking-wide text-mute">
            Select an artwork to explore · Use the arrows to navigate
          </p>
        </>
      ) : (
        <div className="relative overflow-hidden border-y border-paper/15 py-24 md:py-36">
          <span aria-hidden className="absolute right-0 top-0 font-display text-[12rem] font-bold leading-none text-paper/[.025]">
            00
          </span>
          <p className="text-xs uppercase tracking-[.25em] text-ice">
            Archive / In progress
          </p>
          <h3 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Every work has a story waiting to be seen.
          </h3>
          <p className="mt-6 max-w-md text-lg text-mute">
            Arsip ini sedang dipersiapkan. Karya dan eksplorasi visual akan
            hadir di sini seiring perjalanan kreatif yang terus berkembang.
          </p>
          <div className="mt-10 font-display text-7xl font-bold tracking-tight text-paper/10 md:text-9xl">
            COMING INTO FORM.
          </div>
        </div>
      )}

      {d && (
        <dialog
          open
          aria-labelledby="detail"
          onClick={e => e.target === e.currentTarget && close()}
          onKeyDown={e => e.key === 'Escape' && close()}
          className="sheet fixed inset-0 z-[80] m-0 ml-auto h-dvh max-h-none w-full max-w-3xl overflow-y-auto overscroll-contain bg-paper text-ink"
        >
          <div className="p-6 md:p-12">
            <button
              autoFocus
              onClick={close}
              aria-label="Close detail"
              className="ml-auto grid size-12 place-items-center rounded-full border border-ink/30"
            >
              <X />
            </button>
            <p className="font-display text-2xl">{d.year}</p>
            <h2 id="detail" className="break-words text-5xl font-semibold md:text-7xl">
              {d.name}
            </h2>
            <p className="mt-2">{d.cat}</p>
            <img src={d.img} alt={d.alt || d.name} className="my-8 w-full" />
            {[
              ['Overview', d.desc],
              ['Role', d.role],
              ['Challenge', d.challenge],
              ['Approach', d.solution],
              ['Tools', (d.tech || []).join(', ')],
            ]
              .filter(([, value]) => value)
              .map(([k, v]) => (
                <div
                  key={k}
                  className="grid gap-1 border-t border-ink/20 py-4 sm:grid-cols-[10rem_1fr]"
                >
                  <h3 className="font-semibold">{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            {d.live && (
              <div className="mt-6">
                <Button href={d.live} target="_blank" rel="noreferrer">
                  View project <ArrowUpRight size={17} />
                </Button>
              </div>
            )}
          </div>
        </dialog>
      )}
    </section>
  )
}
export function Process() {
  return (
    <section aria-labelledby="process" className="bg-paper py-28 text-ink">
      <div className="wrap">
        <div className="mb-6 text-xs uppercase tracking-[.2em] text-ink/50">
          02 / Behind the work
        </div>

        <h2 id="process" className="h2">Creative process</h2>

        <ol className="mt-14 md:-ml-4">
          {process.map(([t, desc, out], i) => (
            <li
              key={t}
              style={{ top: `${5 + i * 3.5}rem` }}
              className={`sticky grid min-h-56 content-start gap-4 border-t border-ink px-4 py-5 md:px-0 md:grid-cols-[4rem_2fr_2fr] ${
                i % 2 ? 'bg-ice' : 'bg-paper'
              }`}
            >
              <span className="font-display text-4xl">{num(i)}</span>
              <h3 className="text-4xl font-semibold md:text-6xl">{t}</h3>
              <p className="text-lg">
                {desc}
                <span className="mt-3 block font-semibold">
                  Outcome: {out}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Contact() {
  const contacts = [
    {
      name: 'Gmail',
      value: 'theomadrazo24@gmail.com',
      href: 'mailto:theomadrazo24@gmail.com',
      icon: 'gmail',
    },
    {
      name: 'GitHub',
      value: 'pandoraultra',
      href: 'https://github.com/pandoraultra',
      icon: 'github',
    },
    {
      name: 'Instagram',
      value: '@theohighh',
      href: 'https://instagram.com/theohighh',
      icon: 'instagram',
    },
    {
      name: 'WhatsApp',
      value: '+62 823-2071-9881',
      href: 'https://wa.me/6282320719881',
      icon: 'whatsapp',
    },
    {
      name: 'Telegram',
      value: '@theohighh',
      href: 'https://t.me/theohighh',
      icon: 'telegram',
    },
    {
      name: 'TikTok',
      value: '@theohighh',
      href: 'https://tiktok.com/@theohighh',
      icon: 'tiktok',
    },
  ]

  return (
    <section id="contact" className="pt-32">
      <div className="wrap">
        <div className="mb-6 text-xs uppercase tracking-[.2em] text-mute">
          03 / Get in touch
        </div>

        <Title className="max-w-5xl !text-[clamp(3rem,9vw,8rem)]">
          Have an idea? Let's create.
        </Title>

        <p data-reveal className="mt-10 max-w-lg text-xl text-paper/80">
          Punya gagasan atau proyek kreatif yang ingin diwujudkan? Aku terbuka
          untuk mengenal ide dan kemungkinan kolaborasi baru.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {contacts.map((contact, index) => (
            <a
              key={contact.name}
              href={contact.href}
              target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={contact.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="group flex min-w-0 items-center gap-5 border border-paper/15 p-5 transition-all duration-300 hover:border-ice hover:bg-ice hover:text-ink"
            >
              <img
                src={`https://cdn.simpleicons.org/${contact.icon}/D4A017`}
                alt=""
                className="size-7 shrink-0 transition-all group-hover:brightness-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[.18em] text-mute transition-colors group-hover:text-ink/60">
                  {contact.name}
                </p>
                <p className="mt-1 break-all font-display text-lg font-semibold">
                  {contact.value}
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
          ))}
        </div>

        <footer className="mt-24 flex flex-wrap items-end justify-between gap-4 border-t border-paper/15 py-10 pr-16">
          <p className="font-display text-4xl font-semibold">{profile.name}</p>
          <p className="text-sm text-mute">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </footer>
      </div>
    </section>
  )
}
