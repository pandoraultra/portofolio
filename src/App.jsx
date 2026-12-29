import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Loader, Header, Cursor, Progress } from './components/Chrome'
import Hero from './components/Hero'
import { About, Expertise, Projects, Experience, Contact } from './components/Sections'
gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function App() {
  const [ready, setReady] = useState(false)
  const root = useRef(null)
  const done = useCallback(() => setReady(true), [])
  // GSAP hanya menyentuh elemen [data-*]; Framer Motion memakai elemen lain agar transform tidak bentrok.
  useGSAP(() => {
    if (!ready) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const on = (el, start = 'top 85%') => ({ trigger: el, start, once: true })
      gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 40, autoAlpha: 0, duration: .9, ease: 'power3.out', scrollTrigger: on(el) }))
      gsap.utils.toArray('[data-words]').forEach(el => gsap.from(el.querySelectorAll('[data-word]'), { yPercent: 110, stagger: .06, duration: .9, ease: 'power4.out', scrollTrigger: on(el) }))
      gsap.utils.toArray('[data-clip]').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: on(el) }))
      gsap.utils.toArray('[data-parallax]').forEach(el => gsap.to(el, { yPercent: +el.dataset.parallax, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.from('[data-line]', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '#experience ol', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    })
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const pin = root.current.querySelector('[data-pin]'), track = pin.querySelector('[data-track]')
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pin, pin: true, scrub: .6, end: () => '+=' + dist(), invalidateOnRefresh: true, refreshPriority: 1 } })
      // fokus keyboard menggulir ke kartu yang tersembunyi
      const focus = e => { const card = e.target.closest('article'); if (!card || !e.target.matches(':focus-visible')) return
        track.parentElement.scrollLeft = 0; const st = tween.scrollTrigger
        window.scrollTo(0, st.start + Math.min(card.offsetLeft - track.firstElementChild.offsetLeft, dist())) }
      track.addEventListener('focusin', focus)
      return () => track.removeEventListener('focusin', focus)
    })
    ScrollTrigger.refresh()
  }, { scope: root, dependencies: [ready] })

  return (<>
    <AnimatePresence>{!ready && <Loader onDone={done}/>}</AnimatePresence>
    <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-ice focus:text-ink focus:p-3">Lewati ke konten</a>
    <Progress/><Header/><Cursor/>
    <div ref={root}>
      <main><Hero ready={ready}/><About/><Expertise/><Projects/><Experience/><Contact/></main>
    </div>
  </>)
}
