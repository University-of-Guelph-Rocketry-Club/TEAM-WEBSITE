import { site } from '../content/site'

export default function MaintenanceMode() {
  return (
    <div className="gr-shell">
      <header className="gr-header-sticky gr-dark">
        <div className="gr-bar gr-wrap">
          <div className="gr-brand">
            <img src="/Images/rocketrylogo.webp" width="220" height="258" alt="" decoding="async" />
            <span>
              <span className="gr-brand-text">{site.shortName}</span>
              <span className="gr-brand-sub">{site.institution}</span>
            </span>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="gr-page-band gr-dark" aria-labelledby="maint-title">
          <div className="gr-wrap">
            <h1 id="maint-title">Scheduled maintenance</h1>
            <p>The website is briefly offline for updates. We’ll be back online shortly.</p>
          </div>
        </section>

        <section className="gr-wrap gr-section">
          <h2 className="gr-title">Reach the team</h2>
          <p className="gr-row-body" style={{ marginTop: '0.85rem' }}>
            You can still reach the club or check meeting announcements while maintenance is
            underway.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: '1.5rem' }}>
            <a className="gr-primary" href={site.discord} target="_blank" rel="noopener noreferrer">
              Join Discord <span aria-hidden="true">↗</span>
            </a>
            <a className="gr-link" href={`mailto:${site.email}`}>
              Email {site.email} <span aria-hidden="true">→</span>
            </a>
            <a className="gr-link" href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="gr-footer gr-dark">
        <div className="gr-wrap gr-footer-bottom">
          <span>{site.clubName}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </footer>
    </div>
  )
}
