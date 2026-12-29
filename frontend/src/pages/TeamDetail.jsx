import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  createProjectUpdate,
  getTeam,
  getTeamMembers,
  getTeamUpdates,
  joinTeam,
  leaveTeam
} from '../lib/api'
import { usePageMeta } from '../utils/pageMeta'

export default function TeamDetail() {
  const { id, teamId } = useParams()
  const resolvedId = id || teamId
  const { user } = useAuth()
  const [team, setTeam] = useState(null)
  const [members, setMembers] = useState([])
  const [updates, setUpdates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showUpdateForm, setShowUpdateForm] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)

  const [updateForm, setUpdateForm] = useState({
    title: '',
    content: '',
    update_type: 'progress',
    progress_change: 0,
    project_id: ''
  })

  usePageMeta({
    title: team ? `${team.name} · Teams` : 'Team details',
    description: team?.description || 'University of Guelph Rocketry Club team details.',
    path: `/teams/${resolvedId || ''}`
  })

  const fetchTeamData = useCallback(async () => {
    if (!resolvedId) {
      setLoading(false)
      return
    }
    try {
      const [teamRes, membersRes, updatesRes] = await Promise.all([
        getTeam(resolvedId),
        getTeamMembers(resolvedId),
        getTeamUpdates(resolvedId)
      ])
      setTeam(teamRes.data)
      setMembers(Array.isArray(membersRes.data) ? membersRes.data : [])
      setUpdates(Array.isArray(updatesRes.data) ? updatesRes.data : [])
      setError('')
    } catch {
      setError('Could not load team details.')
    } finally {
      setLoading(false)
    }
  }, [resolvedId])

  useEffect(() => {
    fetchTeamData()
  }, [fetchTeamData])

  const isTeamMember = members.some(member => member.id === user?.id)

  const handleJoinTeam = async () => {
    setActionLoading(true)
    setError('')
    try {
      await joinTeam(resolvedId)
      await fetchTeamData()
    } catch {
      setError('Failed to join team. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleLeaveTeam = async () => {
    if (!window.confirm('Are you sure you want to leave this team?')) return
    setActionLoading(true)
    setError('')
    try {
      await leaveTeam(resolvedId)
      await fetchTeamData()
    } catch {
      setError('Failed to leave team. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleSubmitUpdate = async event => {
    event.preventDefault()
    setError('')
    try {
      await createProjectUpdate({
        ...updateForm,
        project_id: updateForm.project_id ? parseInt(updateForm.project_id, 10) : undefined
      })
      setShowUpdateForm(false)
      setUpdateForm({
        title: '',
        content: '',
        update_type: 'progress',
        progress_change: 0,
        project_id: ''
      })
      await fetchTeamData()
    } catch {
      setError('Failed to publish team update. Please try again.')
    }
  }

  if (loading) {
    return (
      <section className="gr-wrap gr-section" role="status" aria-live="polite">
        <p className="gr-caption">Loading team details…</p>
      </section>
    )
  }

  if (!team) {
    return (
      <>
        <section className="gr-page-band gr-dark" aria-labelledby="team-missing-title">
          <div className="gr-wrap">
            <Link className="gr-link" to="/teams" style={{ marginBottom: '0.75rem' }}>
              ← All teams
            </Link>
            <h1 id="team-missing-title">Team not found</h1>
            <p>{error || 'This team record could not be loaded from the club backend.'}</p>
          </div>
        </section>
        <section className="gr-wrap gr-section">
          <Link className="gr-primary" to="/teams">
            Back to teams <span aria-hidden="true">→</span>
          </Link>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="team-detail-title">
        <div className="gr-wrap">
          <Link className="gr-link" to="/teams" style={{ marginBottom: '0.75rem' }}>
            ← All teams
          </Link>
          <h1 id="team-detail-title">{team.name}</h1>
          <p>{team.description}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
            {!isTeamMember ? (
              <button
                type="button"
                className="gr-primary"
                onClick={handleJoinTeam}
                disabled={actionLoading}
              >
                {actionLoading ? 'Joining…' : 'Join team'}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="gr-primary"
                  onClick={() => setShowUpdateForm(v => !v)}
                >
                  {showUpdateForm ? 'Cancel update' : 'Post update'}
                </button>
                <button
                  type="button"
                  className="gr-cookie-secondary"
                  onClick={handleLeaveTeam}
                  disabled={actionLoading}
                >
                  {actionLoading ? 'Leaving…' : 'Leave team'}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="gr-wrap gr-section">
        {error && (
          <p className="gr-status is-error" role="alert" style={{ marginBottom: '2rem' }}>
            {error}
          </p>
        )}

        {showUpdateForm && (
          <div
            style={{
              marginBottom: '3rem',
              padding: '1.75rem',
              background: 'var(--cream)',
              border: '1px solid var(--rule)'
            }}
          >
            <h2 className="gr-title" style={{ marginBottom: '1.25rem' }}>
              Post team update
            </h2>
            <form onSubmit={handleSubmitUpdate} className="gr-form">
              <div className="gr-field">
                <label htmlFor="update-title">Title</label>
                <input
                  id="update-title"
                  type="text"
                  required
                  value={updateForm.title}
                  onChange={e => setUpdateForm({ ...updateForm, title: e.target.value })}
                />
              </div>
              <div className="gr-field">
                <label htmlFor="update-type">Update type</label>
                <select
                  id="update-type"
                  value={updateForm.update_type}
                  onChange={e => setUpdateForm({ ...updateForm, update_type: e.target.value })}
                >
                  <option value="progress">Progress update</option>
                  <option value="milestone">Milestone achieved</option>
                  <option value="issue">Issue / blocker</option>
                  <option value="announcement">Announcement</option>
                </select>
              </div>
              <div className="gr-field">
                <label htmlFor="update-progress">Progress change (%)</label>
                <input
                  id="update-progress"
                  type="number"
                  min="-100"
                  max="100"
                  value={updateForm.progress_change}
                  onChange={e =>
                    setUpdateForm({
                      ...updateForm,
                      progress_change: parseInt(e.target.value, 10) || 0
                    })
                  }
                />
              </div>
              <div className="gr-field">
                <label htmlFor="update-content">Content</label>
                <textarea
                  id="update-content"
                  rows={4}
                  required
                  value={updateForm.content}
                  onChange={e => setUpdateForm({ ...updateForm, content: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="gr-primary">
                  Publish update
                </button>
                <button
                  type="button"
                  className="gr-scale-btn"
                  onClick={() => setShowUpdateForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ marginBottom: '3rem' }}>
          <h2 className="gr-title">Recent updates</h2>
          {updates.length > 0 ? (
            <div className="gr-rows">
              {updates.map(update => (
                <article key={update.id} className="gr-row">
                  <div>
                    <h3 className="gr-row-title">{update.title}</h3>
                    <p className="gr-caption" style={{ marginTop: '0.25rem' }}>
                      {update.author?.full_name || update.author?.username} ·{' '}
                      {new Date(update.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="gr-row-body">{update.content}</p>
                  <p className="gr-caption">{update.update_type}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="gr-row-body" style={{ marginTop: '1rem' }}>
              No updates posted for this team yet.
            </p>
          )}
        </div>

        <div>
          <h2 className="gr-title">Members</h2>
          <div className="gr-rows">
            {members.map(member => (
              <article key={member.id} className="gr-row gr-row-2">
                <h3 className="gr-row-title">
                  {member.full_name || member.username}
                  {member.id === team.team_lead_id ? ' (Lead)' : ''}
                </h3>
                <p className="gr-row-body">
                  {[member.program, member.year].filter(Boolean).join(' · ') || 'Club member'}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
