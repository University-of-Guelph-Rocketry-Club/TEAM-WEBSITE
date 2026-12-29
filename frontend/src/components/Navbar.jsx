import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site } from '../content/site'

const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Our team' },
  { to: '/sponsors', label: 'Sponsors' },
  { to: '/gallery', label: 'Photos' },
  { to: '/join', label: 'Join the club' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const headerRef = useRef(null)
  const navRef = useRef(null)
  const menuBtnRef = useRef(null)

  const isCurrent = item =>
    item.exact ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
      }
    }

    const onPointerDown = event => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 64.01rem)')
    const onMediaChange = event => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktopQuery.addEventListener?.('change', onMediaChange)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktopQuery.removeEventListener?.('change', onMediaChange)
    }
  }, [open])

  const handleToggle = () => {
    setOpen(prev => {
      const next = !prev
      if (next) {
        requestAnimationFrame(() => {
          navRef.current?.querySelector('a')?.focus()
        })
      }
      return next
    })
  }

  return (
    <>
      <a className="gr-skip" href="#main-content">
        Skip to content
      </a>
      <header ref={headerRef} className="gr-header-sticky gr-dark">
        <div className="gr-bar gr-wrap">
          <Link className="gr-brand" to="/" onClick={() => setOpen(false)}>
            <img src="/Images/rocketrylogo.webp" width="220" height="258" alt="" decoding="async" />
            <span>
              <span className="gr-brand-text">{site.shortName}</span>
              <span className="gr-brand-sub">{site.institution}</span>
            </span>
          </Link>

          <button
            ref={menuBtnRef}
            className="gr-menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="gr-nav-drawer"
            onClick={handleToggle}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? <path d="M5 5L19 19M19 5L5 19" /> : <path d="M2 8H22M2 16H22" />}
            </svg>
          </button>

          <nav
            id="gr-nav-drawer"
            ref={navRef}
            aria-label="Main navigation"
            className="gr-nav-wrap"
            data-open={open ? 'true' : undefined}
          >
            <div className="gr-nav-links">
              {NAV_LINKS.map(item => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isCurrent(item) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <a
              className="gr-nav-discord"
              href={site.discord}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Discord <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
