import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyTeams, getTeams, joinTeam, leaveTeam } from '../lib/api'
import { clubGroups } from '../content/team'
import { usePageMeta } from '../utils/pageMeta'

export default function Teams() {
  const [allTeams, setAllTeams] = useState([])
  const [myTeams, setMyTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState({})

  usePageMeta({
    title: 'Teams directory',
    description: 'Browse and join active subteams at the University of Guelph Rocketry Club.',
    path: '/teams'
  })

  const refreshTeams = async () => {
    const [allTeamsRes, myTeamsRes] = await Promise.all([getTeams(), getMyTeams()])
    setAllTeams(Array.isArray(allTeamsRes.data) ? allTeamsRes.data : [])
    setMyTeams(Array.isArray(myTeamsRes.data) ? myTeamsRes.data : [])
  }

  useEffect(() => {
    let active = true
    refreshTeams()
      .catch(() => {
        if (active) setError('Could not reach the member teams service right now.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const isTeamMember = teamId => myTeams.some(team => team.id === teamId)

  const handleJoinTeam = async teamId => {
    setActionLoading(prev => ({ ...prev, [teamId]: true }))
    setError('')
    try {
      await joinTeam(teamId)
      await refreshTeams()
    } catch {
      setError('Failed to join team. Please try again.')
    } finally {
      setActionLoading(prev => ({ ...prev, [teamId]: false }))
    }
  }

  const handleLeaveTeam = async teamId => {
    if (!window.confirm('Are you sure you want to leave this team?')) return
    setActionLoading(prev => ({ ...prev, [teamId]: true }))
    setError('')
    try {
      await leaveTeam(teamId)
      await refreshTeams()
    } catch {
      setError('Failed to leave team. Please try again.')
    } finally {
      setActionLoading(prev => ({ ...prev, [teamId]: false }))
    }
  }

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="teams-dir-title">
        <div className="gr-wrap">
          <h1 id="teams-dir-title">Teams</h1>
          <p>Join subteams to collaborate on hardware, flight software and competition launches.</p>
        </div>
      </section>

      <section className="gr-wrap gr-section">
        {error && (
          <p className="gr-status is-error" role="alert" style={{ marginBottom: '2rem' }}>
            {error}
          </p>
        )}

        {loading ? (
          <p className="gr-caption" role="status" aria-live="polite">
            Loading teams…
          </p>
        ) : (
          <>
            {myTeams.length > 0 && (
              <div style={{ marginBottom: '3rem' }}>
                <h2 className="gr-title">My teams</h2>
                <div className="gr-rows">
                  {myTeams.map(team => (
                    <article key={team.id} className="gr-row">
                      <div>
                        <h3 className="gr-row-title">{team.name}</h3>
                        <p className="gr-caption" style={{ marginTop: '0.25rem' }}>
                          {team.members?.length || 0} members
                        </p>
                      </div>
                      <p className="gr-row-body">{team.description}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link className="gr-scale-btn" to={`/teams/${team.id}`}>
                          View details
                        </Link>
                        <button
                          type="button"
                          className="gr-scale-btn"
                          onClick={() => handleLeaveTeam(team.id)}
                          disabled={actionLoading[team.id]}
                        >
                          {actionLoading[team.id] ? 'Updating…' : 'Leave'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginBottom: '3rem' }}>
              <h2 className="gr-title">All teams</h2>
              {allTeams.length > 0 ? (
                <div className="gr-rows">
                  {allTeams.map(team => (
                    <article key={team.id} className="gr-row">
                      <div>
                        <h3 className="gr-row-title">{team.name}</h3>
                        <p className="gr-caption" style={{ marginTop: '0.25rem' }}>
                          {team.members?.length || 0} members
                        </p>
                      </div>
                      <p className="gr-row-body">{team.description}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link className="gr-scale-btn" to={`/teams/${team.id}`}>
                          View details
                        </Link>
                        {!isTeamMember(team.id) ? (
                          <button
                            type="button"
                            className="gr-primary"
                            onClick={() => handleJoinTeam(team.id)}
                            disabled={actionLoading[team.id]}
                          >
                            {actionLoading[team.id] ? 'Joining…' : 'Join'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="gr-scale-btn"
                            onClick={() => handleLeaveTeam(team.id)}
                            disabled={actionLoading[team.id]}
                          >
                            {actionLoading[team.id] ? 'Updating…' : 'Leave'}
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="gr-row-body" style={{ marginTop: '1rem' }}>
                  No backend team records are currently online. See the club subteams below or head
                  to{' '}
                  <Link className="gr-inline-link" to="/join">
                    Join the club
                  </Link>
                  .
                </p>
              )}
            </div>

            <div>
              <h2 className="gr-title">Club subteams</h2>
              <div className="gr-rows">
                {clubGroups.map(group => (
                  <article key={group.name} className="gr-row">
                    <h3 className="gr-row-title">{group.name}</h3>
                    <p className="gr-row-body">{group.responsibility}</p>
                    <p className="gr-row-meta">{group.example}</p>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </>
  )
}
