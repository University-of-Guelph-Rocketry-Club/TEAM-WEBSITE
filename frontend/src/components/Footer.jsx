import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import RocketGlyph, { ParachuteGlyph } from './RocketGlyph'
import { site } from '../content/site'

// Interactive launch timing (ms) for the small rocket waiting on the footer rail.
const FLIGHT = [
  ['burn', 0],
  ['coast', 1700],
  ['descent', 2600],
  ['landed', 7400],
  ['idle', 9200]
]

function PadRocket({ phase, onLaunch, reducedNote }) {
  return (
    <div className={`pad-rocket is-${phase}`}>
      <span className="pad-smoke" aria-hidden="true" />
      <button
        type="button"
        className="pad-launch"
        onClick={onLaunch}
        disabled={phase !== 'idle'}
        aria-label={phase === 'idle' ? 'Launch the footer rocket' : 'Footer rocket in flight'}
      >
        <RocketGlyph className="pad-flyer" flame />
      </button>
      <div className="pad-descent" aria-hidden="true">
        <ParachuteGlyph className="pad-chute" />
        <span className="pad-cord" />
        <RocketGlyph className="pad-nose" viewBox="-10 -1 20 63" />
        <RocketGlyph className="pad-body" viewBox="-32 60 64 284" />
      </div>
      <span className="pad-rail" aria-hidden="true" />
      <span className="pad-hint" aria-live="polite">
        {reducedNote || (phase === 'idle' ? 'Go on, click it' : '')}
      </span>
    </div>
  )
}

export default function Footer() {
  const [phase, setPhase] = useState('idle')
  const [reducedNote, setReducedNote] = useState('')
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const launch = () => {
    if (phase !== 'idle') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedNote('Liftoff! (Reduced motion on)')
      const t = setTimeout(() => setReducedNote(''), 3200)
      timers.current.push(t)
      return
    }
    timers.current = FLIGHT.map(([next, at]) => setTimeout(() => setPhase(next), at))
  }

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent('openCookiePreferences'))
  }

  return (
    <footer className="gr-footer gr-dark">
      <div className="gr-wrap gr-footer-top">
        <div>
          <Link to="/" className="gr-footer-brand">
            {site.shortName}
          </Link>
          <p>
            {site.institution}
            <br />
            Guelph, Ontario
            <br />
            <span className="gr-footer-coords">43.53° N, 80.23° W</span>
          </p>
        </div>

        <div className="gr-footer-col">
          <h2>Get in touch</h2>
          <div className="gr-footer-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.discord} target="_blank" rel="noopener noreferrer">
              Join our Discord <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="gr-footer-col">
          <h2>Follow the builds</h2>
          <div className="gr-footer-links">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="gr-wrap gr-footer-ground">
        <PadRocket phase={phase} onLaunch={launch} reducedNote={reducedNote} />
        <p
          className={`gr-footer-wordmark is-${phase}`}
          data-text="Guelph Rocketry"
          aria-hidden="true"
        >
          Guelph Rocketry
        </p>
      </div>

      <div className="gr-wrap gr-footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.clubName}
        </span>
        <div className="gr-footer-legal">
          <Link to="/privacy">Privacy &amp; cookies</Link>
          <button type="button" onClick={openCookiePreferences}>
            Cookie preferences
          </button>
        </div>
      </div>
    </footer>
  )
}
