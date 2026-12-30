import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useTransform, useReducedMotion, animate } from 'framer-motion'

// Tautan yang mencatat posisi dan ukurannya sebagai titik awal ekspansi.
export function ExpandLink({ to, onClick, children, ...rest }) {
  const navigate = useNavigate()
  const go = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const el = e.currentTarget, b = el.getBoundingClientRect()
    const origin = { x: b.x, y: b.y, w: b.width, h: b.height, r: Math.min(parseFloat(getComputedStyle(el).borderRadius) || 0, b.height / 2) }
    onClick?.(e)
    navigate(to, { state: { origin } })
  }
  return <a href={to} onClick={go} {...rest}>{children}</a>
}

// clip-path, bukan scale, sehingga sudut tombol tidak pernah gepeng.
export function Expand({ location, onCovered }) {
  const reduce = useReducedMotion()
  const [o] = useState(() => location.state?.origin ?? { x: innerWidth / 2 - 60, y: 16, w: 120, h: 44, r: 22 })
  const p = useMotionValue(reduce ? 1 : 0)
  const clipPath = useTransform(p, v => { const k = Math.max(0, 1 - v); return `inset(${o.y * k}px ${(innerWidth - o.x - o.w) * k}px ${(innerHeight - o.y - o.h) * k}px ${o.x * k}px round ${o.r * k}px)` })
  useEffect(() => {
    if (reduce) { const t = setTimeout(onCovered, 160); return () => clearTimeout(t) }
    const run = animate(p, 1, { type: 'spring', duration: .6, bounce: .2, onComplete: onCovered })
    return () => run.stop()
  }, [])
  return <motion.div id="expand" aria-hidden style={{ clipPath }} initial={{ opacity: reduce ? 0 : 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }} className="fixed inset-0 z-[65] bg-paper"/>
}
