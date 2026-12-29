import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getMyTeams, getMyUpdates } from '../lib/api'
import { usePageMeta } from '../utils/pageMeta'

export default function Dashboard() {
  const { user } = useAuth()
  const [teams, setTeams] = useState([])
  const [recentUpdates, setRecentUpdates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  usePageMeta({
    title: 'Member dashboard',
    description: 'Overview of your University of Guelph Rocketry Club teams and project updates.',
    path: '/dashboard'
  })

  useEffect(() => {
    let active = true
    Promise.all([getMyTeams(), getMyUpdates()])
      .then(([teamsRes, updatesRes]) => {
        if (!active) return
        setTeams(Array.isArray(teamsRes.data) ? teamsRes.data : [])
        setRecentUpdates(Array.isArray(updatesRes.data) ? updatesRes.data.slice(0, 5) : [])
      })
      .catch(() => {
        if (active) setError('Could not load member dashboard data from the club backend.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const projectCount = teams.reduce((acc, team) => acc + (team.projects?.length || 0), 0)

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="dashboard-title">
        <div className="gr-wrap">
          <h1 id="dashboard-title">
            {user?.full_name || user?.username
              ? `Welcome back, ${user.full_name || user.username}`
              : 'Member dashboard'}
          </h1>
          <p>Review your active teams, recent updates and project links.</p>
        </div>
      </section>

      <section className="gr-wrap gr-section">
        {loading ? (
          <p className="gr-caption" role="status" aria-live="polite">
            Loading dashboard…
          </p>
        ) : (
          <>
            {error && (
              <p className="gr-status is-error" role="alert" style={{ marginBottom: '2rem' }}>
                {error}
              </p>
            )}

            <div className="gr-rows" style={{ maxWidth: '34rem', marginTop: 0 }}>
              <div className="gr-row gr-row-2">
                <span className="gr-row-meta">My teams</span>
                <strong className="gr-row-title">{teams.length}</strong>
              </div>
              <div className="gr-row gr-row-2">
                <span className="gr-row-meta">Recent updates</span>
                <strong className="gr-row-title">{recentUpdates.length}</strong>
              </div>
              <div className="gr-row gr-row-2">
                <span className="gr-row-meta">Active projects</span>
                <strong className="gr-row-title">{projectCount}</strong>
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <h2 className="gr-title">My teams</h2>
              {teams.length > 0 ? (
                <div className="gr-rows">
                  {teams.map(team => (
                    <article key={team.id} className="gr-row">
                      <h3 className="gr-row-title">{team.name}</h3>
                      <p className="gr-row-body">{team.description}</p>
                      <Link className="gr-link" to={`/teams/${team.id}`}>
                        View team ({team.members?.length || 0}) <span aria-hidden="true">→</span>
                      </Link>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="gr-row-body" style={{ marginTop: '1rem' }}>
                  You are not listed on any teams yet.{' '}
                  <Link className="gr-inline-link" to="/teams">
                    Browse teams
                  </Link>
                  .
                </p>
              )}
            </div>

            <div style={{ marginTop: '3rem' }}>
              <h2 className="gr-title">Recent updates</h2>
              {recentUpdates.length > 0 ? (
                <div className="gr-rows">
                  {recentUpdates.map(update => (
                    <article key={update.id} className="gr-row">
                      <h3 className="gr-row-title">{update.title}</h3>
                      <p className="gr-row-body">{update.content}</p>
                      <p className="gr-caption">
                        {update.update_type} · {new Date(update.created_at).toLocaleDateString()}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="gr-row-body" style={{ marginTop: '1rem' }}>
                  No recent updates from your teams.
                </p>
              )}
            </div>

            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: '2.5rem' }}
            >
              <Link className="gr-primary" to="/teams">
                Browse teams <span aria-hidden="true">→</span>
              </Link>
              <Link className="gr-link" to="/projects">
                View projects <span aria-hidden="true">→</span>
              </Link>
              <button
                type="button"
                className="gr-scale-btn"
                onClick={() => window.dispatchEvent(new CustomEvent('openChatbot'))}
              >
                Ask the club assistant
              </button>
            </div>
          </>
        )}
      </section>
    </>
  )
}
