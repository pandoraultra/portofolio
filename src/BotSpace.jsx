import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCheck, ImagePlus, Mic, MoreVertical, Paperclip, Phone, Smile, UserRound, Video } from 'lucide-react'
import { timeline, pandora, evolution, activities, archive } from './botData'
import { profile } from './data'
import { Chapter, Reveal } from './components/Chapter'

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', duration: .7, bounce: .25 }
  }
}

const title = 'text-4xl font-semibold tracking-[-.025em] leading-[1.05] md:text-6xl'

const Slot = ({ src, caption, alt = caption, ratio = 'aspect-[4/3]' }) => (
  <figure>
    <div className={`frame relative overflow-hidden bg-white/60 ${ratio}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 size-full object-contain"
        />
      ) : (
        <div className="absolute inset-3 grid place-items-center rounded-xl border border-dashed border-ink/30 text-ink/60">
          <span className="flex flex-col items-center gap-2 text-sm">
            <ImagePlus aria-hidden />
            Documentation space
          </span>
        </div>
      )}
    </div>
    <figcaption className="mt-3 text-sm text-ink/70">{caption}</figcaption>
  </figure>
)

export default function BotSpace({ ready }) {
  useEffect(() => {
    document.title = `${profile.name} — Pandora Ultra`
  }, [])

  return (
    <div id="bots" className="bg-paper text-ink">

      {/* INTRODUCTION */}
      <Chapter first no="01" label="Pandora archive" tone="paper">
        <motion.section
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          transition={{ staggerChildren: .08 }}
          className="wrap grid items-end gap-10 pb-24 md:grid-cols-12"
        >
          <div className="md:col-span-8">
            <motion.p variants={rise} className="mb-5 text-sm font-semibold uppercase tracking-[.2em] text-ink/50">
              Digital project & personal journey
            </motion.p>

            <motion.h1
              variants={rise}
              className="text-balance text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold leading-[1.02] tracking-[-.03em]"
            >
              Beyond a bot. A journey in the digital space.
            </motion.h1>

            <motion.p variants={rise} className="mt-6 max-w-xl text-lg leading-relaxed">
              Catatan perjalanan dari rasa ingin tahu, eksperimen, hingga berkembangnya Pandora Ultra dan komunitas yang menjadi bagian darinya.
            </motion.p>
          </div>

          <div aria-hidden className="md:col-span-4">
            <div className="frame mx-auto md:ml-auto md:mr-0 flex aspect-[5/7] w-full max-w-[230px] flex-col overflow-hidden rounded-[1.35rem] border border-black/10 bg-[#e9e5da] p-0 shadow-[0_16px_30px_-20px_rgba(0,0,0,.55)]">

              <header className="flex items-center gap-2 wa-header bg-black px-3 py-3 text-white">
                <ArrowLeft size={13} />
                <div className="grid size-7 shrink-0 place-items-center rounded-full bg-white/20">
                  <UserRound size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-semibold leading-tight">Pandora Ultra</p>
                  <p className="mt-0.5 text-[8px] leading-tight text-white/70">online</p>
                </div>
                <Video size={13} />
                <Phone size={13} />
                <MoreVertical size={13} />
              </header>

              <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 bg-[#e9e5da] p-2.5">
                <span className="self-center rounded-full bg-white/70 px-2.5 py-1 text-[7px] uppercase tracking-wider text-[#777] shadow-sm">
                  Today
                </span>

                <motion.div variants={rise} className="flex max-w-[78%] flex-col self-end rounded-xl rounded-br-sm wa-outgoing bg-black text-white px-2.5 py-2 text-[#243329] shadow-sm">
                  <span className="text-[9px] font-medium">.menu</span>
                  <span className="mt-1 flex items-center justify-end gap-1 text-[7px] text-[#718078]">
                    03:11 <CheckCheck size={10} className="text-[#53a6c0}" />
                  </span>
                </motion.div>

                <motion.div variants={rise} className="flex max-w-[90%] flex-col self-start rounded-xl rounded-bl-sm bg-white px-2.5 py-2 text-[#252525] shadow-sm">
                  <span className="text-[9px] leading-relaxed">Pandora is here, what's up?</span>
                  <span className="mt-1 self-end text-[7px] text-[#999]">03:11</span>
                </motion.div>
              </div>

              <footer className="flex items-center gap-2 bg-[#f7f7f7] px-2 py-2">
                <Smile size={14} className="shrink-0 text-[#777]" />
                <div className="flex min-w-0 flex-1 items-center rounded-full bg-white px-3 py-2 text-[8px] text-[#aaa] shadow-inner">
                  Message
                </div>
                <Paperclip size={13} className="shrink-0 text-[#777]" />
                <Mic size={14} className="shrink-0 text-[#777]" />
              </footer>

            </div>
          </div></motion.section>
      </Chapter>

      {/* PANDORA IDENTITY */}
      <Chapter no="02" label="Pandora identity" tone="stone">
        <section aria-labelledby="pandora" className="wrap grid items-center gap-10 pb-24 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Slot {...pandora} ratio="aspect-square md:aspect-[5/4]" />
          </Reveal>

          <Reveal i={1} className="md:col-span-5">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-ink/50">
              The identity
            </p>
            <h2 id="pandora" className="text-[clamp(3.5rem,9vw,8rem)] font-bold leading-none tracking-[-.035em]">
              Pandora<br />Ultra.
            </h2>
            <p className="mt-6 text-xl leading-relaxed">{pandora.story}</p>
          </Reveal>
        </section>
      </Chapter>

      {/* ORIGIN STORY */}
      <Chapter no="03" label="Origin story" tone="white">
        <section aria-labelledby="journey" className="wrap pb-24">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.2em] text-[#D4A017]">
              Where it started
            </p>
            <h2 id="journey" className={title}>Curiosity became a journey.</h2>
          </Reveal>

          <ol className="mt-12">
            {timeline.map((item, i) => (
              <Reveal
                as="li"
                i={i}
                key={item.title}
                className="grid gap-3 border-t border-ink/20 py-9 md:grid-cols-12"
              >
                <p className="font-semibold text-[#D4A017] md:col-span-3">
                  {item.year}
                </p>
                <h3 className="text-2xl md:col-span-4 md:text-3xl">
                  {item.title}
                </h3>
                <p className="text-lg leading-relaxed md:col-span-5">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </section>
      </Chapter>

      {/* EVOLUTION */}
      <Chapter no="04" label="Project evolution" tone="paper">
        <section aria-labelledby="evolution" className="wrap pb-24">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.2em] text-[#D4A017]">
              From a simple script
            </p>
            <h2 id="evolution" className={title}>Four stages of evolution.</h2>
          </Reveal>

          <ol className="mt-14 grid gap-8 sm:grid-cols-2">
            {evolution.map((item, i) => (
              <Reveal
                as="li"
                i={i}
                key={item.title}
                className="border-t border-ink/30 pt-6"
              >
                <p className="text-sm font-semibold uppercase tracking-[.15em] text-[#D4A017]">
                  Stage {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-2xl font-semibold md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink/75">
                  {item.desc}
                </p>
                <div className="mt-6">
                  <Slot {...item} ratio="aspect-[16/9]" />
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      </Chapter>

      {/* DIGITAL ACTIVITIES */}
      <Chapter no="05" label="Digital activities" tone="white">
        <section aria-labelledby="activities" className="wrap grid gap-12 pb-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.2em] text-[#D4A017]">
              Beyond Pandora
            </p>
            <h2 id="activities" className={`${title} lg:sticky lg:top-28`}>
              Other things I have built around.
            </h2>
          </div>

          <ol className="lg:col-span-8">
            {activities.map((item, i) => (
              <Reveal
                as="li"
                kind="shift"
                i={i}
                key={item.title}
                className="grid gap-4 border-t border-ink/20 py-8 sm:grid-cols-12"
              >
                <p className="text-sm font-semibold text-[#D4A017] sm:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-2xl sm:col-span-4">{item.title}</h3>
                <p className="leading-relaxed text-ink/75 sm:col-span-7">
                  {item.note}
                </p>
              </Reveal>
            ))}
          </ol>
        </section>
      </Chapter>

      {/* COMMUNITY ARCHIVE */}
      <Chapter no="06" label="Community archive" tone="stone">
        <section aria-labelledby="community" className="wrap pb-24">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.2em] text-[#D4A017]">
              The people behind the journey
            </p>
            <h2 id="community" className={title}>More than just a project.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
              Di balik sebuah proyek digital, selalu ada orang-orang yang ikut menjadi bagian dari perjalanannya. Bagian ini menyimpan beberapa potongan dokumentasi komunitas yang pernah tumbuh di sekitarnya.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-8 md:grid-cols-12">
            {archive.map((item, i) => (
              <Reveal
                as="li"
                i={i}
                key={item.caption}
                className={i === 1 ? 'md:col-span-5 md:mt-16' : 'md:col-span-7'}
              >
                <Slot
                  {...item}
                  ratio={i === 1 ? 'aspect-square' : 'aspect-[4/3]'}
                />
              </Reveal>
            ))}
          </ul>
        </section>
      </Chapter>

      {/* REFLECTION */}
      <Chapter no="07" label="Still evolving" tone="paper">
        <Reveal as="section" kind="calm" className="wrap pt-20 pb-40">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[.2em] text-[#D4A017]">
            To be continued
          </p>

          <h2 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] tracking-[-.03em] md:ml-[16%]">
            This journey is far from over.
          </h2>

          <div className="md:ml-[16%]">
            <p className="mt-8 max-w-xl text-lg leading-relaxed">
              Tidak semua perjalanan dimulai dengan rencana besar. Ada yang berawal dari rasa penasaran sederhana, lalu tumbuh karena keberanian untuk mencoba, memperbaiki, dan mengambil kendali atas apa yang ingin dibangun.
            </p>

            <p className="mt-10 text-ink/70">{profile.short}</p>

            <Link
              to="/work"
              className="press mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper"
            >
              Explore my works
            </Link>
          </div>
        </Reveal>
      </Chapter>

    </div>
  )
}
