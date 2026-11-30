import { Link } from 'react-router-dom'
import GitHubJoin from '../components/GitHubJoin'
import LaunchChecklist from '../components/join/LaunchChecklist'
import { departments } from '../content/join'
import { site } from '../content/site'

export default function Join() {
  return (
    <div className="club-page join-page">
      <section className="page-heading wrap">
        <h1>
          There’s room
          <br />
          on the team!
        </h1>
        <p>
          Never built a rocket? Come build your first one with us! Students from every University of
          Guelph program are welcome, zero experience needed
        </p>
      </section>

      <LaunchChecklist />

      <section id="departments" className="wrap departments" aria-labelledby="departments-title">
        <h2 id="departments-title">Where will you start?</h2>
        <div className="department-list">
          {departments.map(department => (
            <article key={department.name}>
              <h3>{department.name}</h3>
              <p>{department.summary}</p>
              <p className="department-more">{department.details}</p>
              <Link to={department.link}>See what they’re up to</Link>
            </article>
          ))}
        </div>
        <p className="departments-note">
          Can’t pick just one subteam? Drop by a meeting, poke around the lab, or{' '}
          <a href={`mailto:${site.email}`}>ask us a question</a>
        </p>
      </section>

      <GitHubJoin />
    </div>
  )
}
