import { motion } from 'framer-motion'

// Penanda bab: satu permukaan, satu nomor, satu gagasan.
export function Chapter({ no, label, tone = 'base', first, children }) {
  return <div className={`chapter tone-${tone} ${first ? 'first' : ''}`}>
    <motion.p initial="off" whileInView="on" viewport={{ once: true }} className="chapter-mark wrap">
      <span>{no}</span><span aria-hidden>/</span><span>{label}</span>
      <motion.i aria-hidden variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }} transition={{ duration: 1.1, ease: [.22, 1, .36, 1] }}/>
    </motion.p>
    {children}
  </div>
}

// Ritme reveal: rise (naik), line (mengikuti garis), shift (dari sisi), calm (tenang).
export function Reveal({ as = 'div', kind = 'rise', i = 0, ...rest }) {
  const Tag = motion[as]
  const from = { rise: { y: 36 }, line: { x: -48 }, shift: { x: i % 2 ? 40 : -40 }, calm: {} }[kind]
  const transition = kind === 'calm' ? { duration: 1.3, ease: 'easeOut' } : { type: 'spring', duration: .85, bounce: .16, delay: (i % 4) * .09 }
  return <Tag initial={{ opacity: 0, ...from }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={transition} {...rest}/>
}
