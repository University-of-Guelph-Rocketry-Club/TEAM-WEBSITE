import { Link } from 'react-router-dom'
import { clubGroups, rosterYear, team, teamIntro } from '../content/team'
import { site } from '../content/site'
import { usePageMeta } from '../utils/pageMeta'

export default function Team() {
  usePageMeta({
    title: 'Our team',
    description:
      'Meet the student subteams and leadership keeping rockets and satellites moving at the University of Guelph.',
    path: '/team'
  })

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="team-page-title">
        <div className="gr-wrap">
          <h1 id="team-page-title">Our team</h1>
          <p>{teamIntro}</p>
        </div>
      </section>

      <section className="gr-wrap gr-section" aria-labelledby="groups-title">
        <h2 id="groups-title" className="gr-title">
          Subteams and operations
        </h2>
        <div className="gr-rows">
          {clubGroups.map(group => (
            <article key={group.name} className="gr-row">
              <h3 className="gr-row-title">{group.name}</h3>
              <p className="gr-row-body">{group.responsibility}</p>
              <p className="gr-row-meta">{group.example}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gr-wrap gr-section gr-section-ruled" aria-labelledby="leadership-title">
        <h2 id="leadership-title" className="gr-title">
          Leadership ({rosterYear})
        </h2>
        <div className="gr-roster-grid">
          {team.map(person => (
            <article key={`${person.name}-${person.role}`} className="gr-member">
              <div className="gr-member-photo">
                {person.photo ? (
                  <img
                    src={person.photo}
                    width="480"
                    height="600"
                    alt={`${person.name}, ${person.role}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="gr-member-monogram" aria-hidden="true">
                    {person.name[0]}
                  </span>
                )}
              </div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gr-dark gr-section" aria-labelledby="team-join-title">
        <div className="gr-wrap">
          <h2 id="team-join-title" className="gr-title">
            Make something real with us.
          </h2>
          <p style={{ marginTop: '0.85rem', color: 'var(--muted-on-dark)', maxWidth: '52ch' }}>
            Spot a subteam you want to try? Hop into Discord, say hello and ask what is on the
            workbench this week.
          </p>
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: '1.75rem' }}
          >
            <a className="gr-primary" href={site.discord} target="_blank" rel="noopener noreferrer">
              Join our Discord <span aria-hidden="true">↗</span>
            </a>
            <Link className="gr-link" to="/join">
              How to join <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
