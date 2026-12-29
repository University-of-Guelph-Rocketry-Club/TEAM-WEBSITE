import { useState } from 'react'
import { site } from '../content/site'

const ORG = site.githubOrg
const JOIN_SERVICE_URL = 'https://uofg-rocketry-join.vercel.app'

const messages = {
  invited: u => ({ ok: true, text: `Invitation sent to @${u}.`, accept: true }),
  member: u => ({ ok: true, text: `@${u} is already in the organisation. You’re all set.` }),
  badcode: () => ({
    ok: false,
    text: 'That join code didn’t work. Check Discord for the latest member code.'
  }),
  expired: () => ({ ok: false, text: 'Sign-in timed out or was cancelled. Please try again.' }),
  error: () => ({
    ok: false,
    text: 'Something went wrong sending your invitation. Ask a team lead on Discord to add you.'
  })
}

function readStatus() {
  const params = new URLSearchParams(window.location.search)
  const status = params.get('github')
  if (!messages[status]) return null
  window.history.replaceState(null, '', `${window.location.pathname}#github`)
  return messages[status](params.get('u') || '')
}

export default function GitHubJoin() {
  const [result] = useState(readStatus)
  const done = result?.ok

  return (
    <section
      id="github"
      className="gr-wrap gr-section gr-section-ruled"
      aria-labelledby="github-title"
    >
      <div className="gr-github-grid">
        <div>
          <h2 id="github-title" className="gr-title">
            Get on our GitHub
          </h2>
          <p className="gr-row-body" style={{ marginTop: '1rem' }}>
            Our flight software, PCB designs and ground-station code all live on GitHub.
          </p>
          <p className="gr-row-body" style={{ marginTop: '0.75rem' }}>
            Enter the current join code from Discord and sign in with GitHub to receive an automated
            organisation invitation.
          </p>
        </div>

        <div>
          {result && (
            <p className={`gr-status${result.ok ? '' : ' is-error'}`} role="status">
              {result.text}{' '}
              {result.accept && (
                <a
                  className="gr-inline-link"
                  href={`https://github.com/orgs/${ORG}/invitation`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Accept invitation
                </a>
              )}
            </p>
          )}

          {!done && (
            <form method="POST" action={`${JOIN_SERVICE_URL}/api/login`} className="gr-form">
              <div className="gr-field">
                <label htmlFor="github-code">Join code</label>
                <input id="github-code" name="code" autoComplete="off" required />
              </div>
              <div>
                <button type="submit" className="gr-primary">
                  Continue with GitHub <span aria-hidden="true">→</span>
                </button>
              </div>
              <p className="gr-caption" style={{ margin: 0 }}>
                No GitHub account yet? You can make one on the next screen. We only see your public
                username.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
