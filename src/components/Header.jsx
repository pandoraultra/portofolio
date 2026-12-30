import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { nav } from '../data'
import { ExpandLink } from '../Expand'

export function Header({ page, ready, theme, onToggleTheme }) {
  const [active, setActive] = useState('home')
  const location = useLocation()

  useEffect(() => {
    const item = nav.find(n => n[1] === location.pathname + location.hash)
    setActive(item ? item[2] : location.pathname === '/work' ? 'portfolio' : 'home')
  }, [location.key])

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    nav.forEach(n => {
      const el = document.getElementById(n[2])
      el && io.observe(el)
    })
    return () => io.disconnect()
  }, [page, ready])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <div className="control-panel flex w-full max-w-3xl items-center gap-1 rounded-full border p-1.5">
        <nav aria-label="Navigasi utama" className="flex min-w-0 flex-1 items-center justify-around gap-0.5">
          {nav.map(([label, to, id, expand]) => {
            const Tag = expand ? ExpandLink : Link
            return (
              <Tag
                key={id}
                to={to}
                aria-current={active === id ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors sm:px-4 sm:text-xs ${
                  active === id ? 'control-active' : 'control-link'
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="control-active"
                    className="control-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Tag>
            )
          })}
        </nav>

        <span aria-hidden className="mx-1 h-6 w-px control-divider"/>

        <button
          type="button"
          onClick={e => onToggleTheme(e)}
          aria-label={theme === 'dark' ? 'Aktifkan light mode' : 'Aktifkan dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          className="grid size-9 shrink-0 place-items-center rounded-full control-toggle transition-colors"
        >
          {theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}
        </button>
      </div>
    </header>
  )
}
