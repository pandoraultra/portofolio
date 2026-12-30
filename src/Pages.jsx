import { useEffect, useRef } from 'react'
import { Chapter } from './components/Chapter'
import Hidden from './components/Hidden'
import Hero from './components/Hero'
import { About, Expertise, Experience } from './components/Sections'
import { Intro, Showcase, Process, Contact } from './components/Work'
import { profile } from './data'
import { useReveal } from './useReveal'

function Page({ title, ready, children }) {
  const root = useRef(null)
  useReveal(root, ready)
  useEffect(() => { document.title = `${profile.name} — ${title}` }, [title])
  return <div ref={root}>{children}</div>
}
export const Home = ({ ready }) => <Page title="Personal space" ready={ready}>
  <Hero ready={ready}/>
  <div id="about"><Chapter no="02" label="Cara berpikir" tone="raised"><About/></Chapter><Chapter no="03" label="Keahlian" tone="paper"><Expertise/></Chapter><Chapter no="04" label="Rekam jejak"><Experience/></Chapter></div>
  <Chapter no="05" label="Ruang berikutnya" tone="raised">
  <section aria-label="Menuju Creative Space" className="overflow-hidden border-t border-paper/15 pt-24 pb-28"><div className="wrap"><p className="max-w-sm text-lg text-mute">Ruang berikutnya berisi karya, proses, dan kontak.</p>
    <p data-grow className="mt-10 origin-left font-display text-[clamp(3rem,11vw,10rem)] font-bold leading-[.95] tracking-[-.025em]">Creative Space</p></div></section></Chapter>
</Page>
export const Work = ({ ready }) => <Page title="Creative space" ready={ready}><Chapter first no="01" label="Creative space"><Intro/></Chapter><Chapter no="02" label="Kreasi digital" tone="raised"><Showcase/></Chapter><Chapter no="03" label="Cara kerja" tone="paper"><Process/></Chapter><Chapter no="04" label="Ruang lain" tone="raised"><Hidden/></Chapter><Chapter no="05" label="Kolaborasi"><Contact/></Chapter></Page>
