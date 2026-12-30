import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMotionValue } from 'framer-motion'

const clamp = v => Math.max(0, Math.min(1, v))

// Input hanya mengubah `target`; satu loop rAF mengejarnya. Tidak ada tween yang saling membatalkan.
export function useBoundary(path, enabled) {
  const navigate = useNavigate()
  const dir = path === '/work' ? -1 : 1
  const charge = useMotionValue(0)
  const [near, setNear] = useState(false)
  const gesture = useRef(false)
  const go = () => dir === 1 ? navigate('/work') : navigate('/', { state: { bottom: true } })
  useEffect(() => {
    if (!enabled) return
    const root = document.scrollingElement
    const atEdge = () => dir === 1 ? scrollY >= root.scrollHeight - innerHeight - 8 : scrollY <= 4
    let target = 0, raf = 0, prev = 0, idle = 0, done = false, touch = null
    let armed = false, lastAt = performance.now(), lastAbs = Infinity, edgeSince = 0
    const tick = now => {
      const dt = Math.max(0, Math.min(48, now - prev)); prev = now
      if (target < 1 && !touch && now - idle > 420) target = clamp(target - dt / 900)
      let c = charge.get() + (target - charge.get()) * (1 - Math.exp(-dt / 70))
      if (Math.abs(target - c) < .002) c = target
      charge.set(c)
      if (target === 1 && c > .985) { done = true; gesture.current = true; charge.set(1); go(); return }
      raf = target || c ? requestAnimationFrame(tick) : 0
    }
    const push = v => { target = clamp(v); idle = performance.now(); if (!raf) { prev = idle; raf = requestAnimationFrame(tick) } }
    const check = () => {
      const at = atEdge(); setNear(at)
      edgeSince = at ? edgeSince || performance.now() : 0
      if (!at && target && target < 1) push(0)
    }
    const blocked = e => done || target === 1 || e.target.closest?.('header,dialog')
    const wheel = e => {
      if (e.ctrlKey || blocked(e)) return
      const d = e.deltaY * (e.deltaMode ? 33 : 1) * dir, abs = Math.abs(d), now = performance.now()
      const fresh = now - lastAt > 180 || abs > lastAbs * 1.5 + 8 // jeda atau dorongan baru, bukan ekor momentum
      lastAt = now; lastAbs = abs
      if (!atEdge()) { armed = false; return }
      if (fresh || (edgeSince && now - edgeSince > 700 && abs >= 40)) armed = true
      if (armed) push(target + Math.max(-100, Math.min(100, d)) / 450)
    }
    const from = y => push(touch.base + (touch.y - y) * dir / 150)
    const start = e => { touch = !blocked(e) && e.touches.length === 1 && atEdge() ? { y: e.touches[0].clientY, base: charge.get() } : null }
    const move = e => { if (touch && target < 1) from(e.touches[0].clientY) }
    const end = e => {
      if (!touch) return
      if (e.type === 'touchend' && target < 1) from(e.changedTouches[0].clientY)
      touch = null
      if (e.type === 'touchend' && target >= .75) push(1); else idle = 0
    }
    const events = { wheel, touchstart: start, touchmove: move, touchend: end, touchcancel: end, scroll: check }
    Object.entries(events).forEach(([k, f]) => addEventListener(k, f, { passive: true }))
    const ro = new ResizeObserver(check); ro.observe(document.body)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); Object.entries(events).forEach(([k, f]) => removeEventListener(k, f)); if (!done) charge.set(0) }
  }, [path, enabled])
  return { charge, near, dir, go, gesture }
}
