import { Link } from 'react-router-dom'
import RocketGlyph from '../components/RocketGlyph'
import { usePageMeta } from '../utils/pageMeta'

export default function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'The requested page could not be found on the Guelph Rocketry website.',
    path: '/404'
  })

  return (
    <section className="gr-dark" aria-labelledby="notfound-title">
      <div className="gr-wrap lost-layout">
        <div>
          <h1
            id="notfound-title"
            style={{
              margin: '0 0 1rem',
              font: '700 clamp(2.25rem, 4.5vw, 3.75rem)/1.05 var(--sans)',
              letterSpacing: '-0.037em',
              color: 'var(--cream)'
            }}
          >
            Well, that was a rapid unscheduled disassembly.
          </h1>
          <p style={{ margin: 0, color: 'var(--muted-on-dark)', maxWidth: '46ch' }}>
            This page doesn’t exist, or it came apart on the pad. Either way, there’s nothing at
            this address.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: '2rem' }}>
            <Link className="gr-primary" to="/">
              Take me home <span aria-hidden="true">→</span>
            </Link>
            <Link className="gr-link" to="/projects">
              See what we’re building <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center' }}>
          <RocketGlyph className="lost-rocket" />
        </div>
      </div>
    </section>
  )
}
