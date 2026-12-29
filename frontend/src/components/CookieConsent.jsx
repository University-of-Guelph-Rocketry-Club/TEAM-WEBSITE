import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { initGA } from '../utils/analytics'

function readSavedConsent() {
  try {
    return JSON.parse(localStorage.getItem('cookieConsent') || 'null')
  } catch {
    return null
  }
}

export default function CookieConsent() {
  const [saved, setSaved] = useState(readSavedConsent)
  const [visible, setVisible] = useState(() => !readSavedConsent())
  const primaryRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    const onOpen = () => {
      triggerRef.current = document.activeElement
      setVisible(true)
      requestAnimationFrame(() => primaryRef.current?.focus())
    }
    window.addEventListener('openCookiePreferences', onOpen)
    return () => window.removeEventListener('openCookiePreferences', onOpen)
  }, [])

  useEffect(() => {
    if (!visible) return
    const onKeyDown = event => {
      if (event.key === 'Escape' && saved) {
        setVisible(false)
        if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [visible, saved])

  const save = analytics => {
    const next = { necessary: true, analytics, functional: false }
    localStorage.setItem('cookieConsent', JSON.stringify(next))
    localStorage.setItem('cookieConsentDate', new Date().toISOString())
    setSaved(next)
    if (analytics) {
      const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
      if (gaId) initGA(gaId)
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    } else {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    }
    setVisible(false)
    if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus()
  }

  if (!visible) return null

  return (
    <aside className="gr-cookie gr-dark" aria-label="Cookie preferences">
      <div className="gr-wrap gr-cookie-inner">
        <p>
          Allow optional analytics cookies so we can measure general site visits?{' '}
          {saved ? (
            <>Current setting: {saved.analytics ? 'analytics allowed' : 'essential only'}. </>
          ) : null}
          <Link to="/privacy">Privacy policy</Link>
        </p>
        <div className="gr-cookie-actions">
          <button
            ref={primaryRef}
            type="button"
            className="gr-cookie-secondary"
            onClick={() => save(false)}
          >
            Essential only
          </button>
          <button type="button" className="gr-cookie-primary" onClick={() => save(true)}>
            Allow analytics
          </button>
        </div>
      </div>
    </aside>
  )
}
