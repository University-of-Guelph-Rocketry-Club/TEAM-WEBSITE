import { useState } from 'react'
import { Link } from 'react-router-dom'
import { initGA } from '../utils/analytics'

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !localStorage.getItem('cookieConsent'))
  const save = analytics => {
    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({ necessary: true, analytics, functional: false })
    )
    localStorage.setItem('cookieConsentDate', new Date().toISOString())
    if (analytics) {
      const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
      if (gaId) initGA(gaId)
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    } else {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    }
    setVisible(false)
  }
  if (!visible) return null
  return (
    <aside className="cookie-notice" aria-label="Cookie preferences">
      <p>
        Allow analytics cookies to help us understand how the site is used?{' '}
        <Link to="/privacy">Privacy policy</Link>
      </p>
      <div className="cookie-actions">
        <button onClick={() => save(false)}>Essential only</button>
        <button onClick={() => save(true)}>Allow analytics</button>
      </div>
    </aside>
  )
}
