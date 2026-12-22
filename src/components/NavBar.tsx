import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { meta, nav } from '../content/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../hooks/useTheme'

interface NavBarProps {
  theme: Theme
  onToggleTheme: () => void
}

// Map anchor-style hrefs (#work) to real routes (/work).
const toPath = (href: string) => href.replace(/^#/, '/')

export function NavBar({ theme, onToggleTheme }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  // Active-section highlighting only makes sense on the home page (single scroll).
  const SECTION_IDS = nav.map((link) => link.href.slice(1))
  const activeId = useActiveSection(isHome ? SECTION_IDS : [])
  const activePath = location.pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-xl' : ''
      }`}
      style={{
        backgroundColor: scrolled ? 'rgb(var(--surface) / 0.72)' : 'transparent',
        borderBottom: `1px solid ${scrolled ? 'rgb(var(--hairline) / 0.1)' : 'transparent'}`,
      }}
    >
      <nav aria-label="Primary" className="flex h-16 w-full items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        {/* Brand — far left (screen edge) */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-sf transition-opacity hover:opacity-70"
          aria-label={`${meta.brand} — back to top`}
        >
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-xl border font-sf text-sm font-semibold transition-colors duration-500"
            style={{
              borderColor: 'rgb(var(--glow-a) / 0.5)',
              color: 'rgb(var(--glow-a))',
              background: 'rgb(var(--glow-a) / 0.08)',
            }}
          >
            {meta.shortName[0]}
          </span>
          <span className="font-sf text-xl font-semibold tracking-tightest">
            {meta.brand}
            <span className="text-[rgb(var(--glow-a))]">.</span>
          </span>
        </Link>

        {/* Push the nav links to the right, with a gap before the toggle. */}
        <div className="ml-auto flex items-center gap-8">
          <ul className="hidden items-center gap-10 md:flex">
            {nav.map((link) => {
              const isActive = isHome
                ? activeId === link.href.slice(1)
                : activePath === toPath(link.href)
              return (
                <li key={link.href}>
                  <NavLink
                    to={toPath(link.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className="font-sf relative block px-2 py-2 text-[1.012rem] font-medium transition-colors duration-300"
                    style={{ color: isActive ? 'rgb(var(--text-primary))' : 'rgb(var(--text-muted))' }}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ backgroundColor: 'rgb(var(--glow-a) / 0.12)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border font-sf md:hidden"
              style={{ borderColor: 'rgb(var(--hairline) / 0.16)' }}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden"
        style={{ backgroundColor: 'rgb(var(--surface) / 0.98)' }}
      >
        <ul className="shell flex flex-col gap-1 py-6">
          {nav.map((link) => (
            <li key={link.href}>
              <Link
                to={toPath(link.href)}
                onClick={() => setMenuOpen(false)}
                className="font-sf block border-b py-4 font-display text-[1.65rem] tracking-tightest text-white"
                style={{ borderColor: 'rgb(var(--hairline) / 0.08)' }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default NavBar
