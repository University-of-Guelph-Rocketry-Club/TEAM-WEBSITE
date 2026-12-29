import { Link } from 'react-router-dom'
import GitHubJoin from '../components/GitHubJoin'
import LaunchChecklist from '../components/join/LaunchChecklist'
import { departments } from '../content/join'
import { site } from '../content/site'
import { usePageMeta } from '../utils/pageMeta'

export default function Join() {
  usePageMeta({
    title: 'Join the club',
    description:
      'Students from every University of Guelph program are welcome. Work through the launch checklist, join Discord and pick a subteam.',
    path: '/join'
  })

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="join-page-title">
        <div className="gr-wrap">
          <h1 id="join-page-title">There’s room on the team.</h1>
          <p>
            Most of us had never built a rocket before we joined. Students from every University of
            Guelph program are welcome — no experience needed.
          </p>
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: '1.75rem' }}
          >
            <a className="gr-primary" href={site.discord} target="_blank" rel="noopener noreferrer">
              Join Discord <span aria-hidden="true">↗</span>
            </a>
            <a className="gr-link" href={`mailto:${site.email}`}>
              Email {site.email} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <div className="gr-section">
        <LaunchChecklist />
      </div>

      <section
        id="departments"
        className="gr-wrap gr-section gr-section-ruled"
        aria-labelledby="departments-title"
      >
        <h2 id="departments-title" className="gr-title">
          Where will you start?
        </h2>
        <div className="gr-rows">
          {departments.map(department => (
            <article key={department.name} className="gr-row">
              <h3 className="gr-row-title">{department.name}</h3>
              <p className="gr-row-body">
                {department.summary} {department.details}
              </p>
              <div>
                <Link className="gr-link" to={department.link}>
                  {department.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '1.75rem', color: 'var(--muted-on-light)' }}>
          Not sure which subteam fits? Drop into a weekly meeting, check the meetings channel on{' '}
          <a
            className="gr-inline-link"
            href={site.discord}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discord
          </a>{' '}
          or{' '}
          <a className="gr-inline-link" href={`mailto:${site.email}`}>
            email us
          </a>
          .
        </p>
      </section>

      <GitHubJoin />
    </>
  )
}
