import { useEffect, useRef, useState } from 'react'
import RocketGlyph from '../RocketGlyph'
import { checklist as STEPS } from '../../content/join'

const STORAGE = 'joinChecklist'

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE) || '{}') || {}
  } catch {
    return {}
  }
}

// Pre-launch checklist for new members: check all four steps and launch the rocket on the pad.
export default function LaunchChecklist() {
  const [armed, setArmed] = useState(load)
  const count = STEPS.filter(step => armed[step.id]).length
  const go = count === STEPS.length
  const wasGo = useRef(go)
  const [flew, setFlew] = useState(false)

  useEffect(() => {
    if (go && !wasGo.current) setFlew(true)
    if (!go) setFlew(false)
    wasGo.current = go
  }, [go])

  const launching = go && (flew || !wasGo.current)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(armed))
    } catch {
      // Saving is optional; checkboxes still work for the session.
    }
  }, [armed])

  const flip = (id, value) => setArmed(previous => ({ ...previous, [id]: value ?? !previous[id] }))

  return (
    <section
      className={`checklist gr-wrap${go ? ' is-go' : ''}${go ? (launching ? ' is-launching' : ' is-gone') : ''}`}
      aria-labelledby="checklist-title"
    >
      <div className="checklist-panel">
        <div className="checklist-head">
          <h2 id="checklist-title">Your launch checklist</h2>
          <p className="checklist-status" aria-live="polite">
            {go
              ? 'All systems go — ready for liftoff. See you at the next build night.'
              : `${count} of ${STEPS.length} systems go`}
          </p>
        </div>
        <ol className="checklist-steps">
          {STEPS.map(step => (
            <li key={step.id} className={armed[step.id] ? 'is-armed' : ''}>
              <label className="checklist-check">
                <input
                  type="checkbox"
                  checked={!!armed[step.id]}
                  onChange={event => flip(step.id, event.target.checked)}
                  aria-label={step.title}
                />
              </label>
              <div className="checklist-copy">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              {step.link && (
                <a
                  className="gr-link"
                  href={step.link.href}
                  {...(step.link.external
                    ? {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        onClick: () => flip(step.id, true)
                      }
                    : {})}
                >
                  {step.link.text} <span aria-hidden="true">{step.link.external ? '↗' : '↓'}</span>
                </a>
              )}
            </li>
          ))}
        </ol>
        {count > 0 && (
          <button type="button" className="checklist-reset" onClick={() => setArmed({})}>
            Reset checklist
          </button>
        )}
      </div>

      <div className="checklist-pad" aria-hidden="true">
        <span className="checklist-smoke" />
        <RocketGlyph className="checklist-rocket" flame />
        <span className="checklist-tower" />
        <span className="checklist-ground" />
      </div>
    </section>
  )
}
