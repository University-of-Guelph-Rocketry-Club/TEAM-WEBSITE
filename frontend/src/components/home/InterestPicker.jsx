import { useState } from 'react'
import { Link } from 'react-router-dom'
import { interests } from '../../content/home'

export default function InterestPicker() {
  const [pick, setPick] = useState(0)
  const current = interests[pick] || interests[0]

  return (
    <section className="gr-picker" aria-labelledby="interest-title">
      <div className="gr-wrap gr-picker-grid">
        <div>
          <h2 id="interest-title" className="gr-title">
            Never built a rocket? Even better!
          </h2>

          <div className="gr-picker-sentence" role="group" aria-label="Choose an interest">
            <span className="gr-picker-prefix">I’m into</span>
            {interests.map((item, i) => (
              <button
                key={item.label}
                type="button"
                className="gr-interest"
                aria-pressed={pick === i}
                onClick={() => setPick(i)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="gr-picker-answer" aria-live="polite">
            <h3 key={`h-${pick}`}>{current.headline}</h3>
            <p key={`p-${pick}`}>{current.text}</p>
          </div>

          <p className="gr-picker-note">All programs welcome. No experience needed.</p>

          <Link className="gr-primary" to="/join">
            Count me in! <span aria-hidden="true">→</span>
          </Link>
        </div>

        <figure
          key={current.src}
          className="gr-print gr-picker-photo"
          style={{ '--angle': '2.1deg' }}
        >
          <Link className="gr-print-link" to={`/gallery/${current.slug}`}>
            <img
              src={current.src}
              width="720"
              height="540"
              alt={current.alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              {current.caption}
              <small>{current.credit}</small>
            </figcaption>
          </Link>
        </figure>
      </div>
    </section>
  )
}
