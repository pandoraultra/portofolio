import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.clearScrollMemory('manual')

// GSAP hanya menyentuh elemen [data-*]; tiap halaman membersihkan trigger-nya sendiri.
export function useReveal(root, ready) {
  useGSAP(() => {
    if (!ready) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const on = (el, start = 'top 85%') => ({ trigger: el, start, once: true })
      gsap.utils.toArray('[data-light]').forEach(el => gsap.fromTo(el.children, { opacity: .18 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } }))
      gsap.utils.toArray('[data-slide]').forEach(el => gsap.to(el, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.utils.toArray('[data-grow]').forEach(el => gsap.from(el, { scale: .6, opacity: .2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 75%', scrub: true } }))
      gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 40, autoAlpha: 0, duration: .9, ease: 'power3.out', scrollTrigger: on(el) }))
      gsap.utils.toArray('[data-words]').forEach(el => gsap.from(el.querySelectorAll('[data-word]'), { yPercent: 110, stagger: .06, duration: .9, ease: 'power4.out', scrollTrigger: on(el) }))
      //gsap.utils.toArray('[data-clip]').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: on(el) }))
      gsap.utils.toArray('[data-parallax]').forEach(el => gsap.to(el, { yPercent: +el.dataset.parallax, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
      if (root.current.querySelector('[data-line]')) gsap.from('[data-line]', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '#experience ol', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    })
  }, { scope: root, dependencies: [ready] })
}
