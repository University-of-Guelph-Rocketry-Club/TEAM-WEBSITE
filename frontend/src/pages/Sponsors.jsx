import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { sponsorBenefits, sponsorNeeds, sponsorWays, sponsors } from '../content/sponsors'
import { site } from '../content/site'
import { usePageMeta } from '../utils/pageMeta'

// Interactive 3D preview: type a company name to preview it painted along the parachute bay
// of our competition rocket.
function NameOnRocket() {
  const hostRef = useRef(null)
  const sceneRef = useRef(null)
  const [name, setName] = useState('')
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    import('../components/sponsors/sponsorScene')
      .then(({ mountSponsorScene }) => {
        if (cancelled || !hostRef.current) return
        sceneRef.current = mountSponsorScene(hostRef.current, () => setStatus('failed'))
        setStatus(sceneRef.current ? 'ready' : 'failed')
      })
      .catch(() => !cancelled && setStatus('failed'))
    return () => {
      cancelled = true
      sceneRef.current?.release()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.setText(name.trim().toUpperCase())
  }, [name, status])

  return (
    <section
      id="preview"
      className={`sponsor-hero gr-dark is-${status}`}
      aria-labelledby="sponsor-hero-title"
    >
      <div className="sponsor-hero-scrim" aria-hidden="true" />
      <div className="gr-wrap sponsor-hero-copy">
        <p className="gr-eyebrow gr-eyebrow-gold">Partner with Guelph Rocketry</p>
        <h1 id="sponsor-hero-title">Put your name on a rocket.</h1>
        <p className="sponsor-hero-deck">
          Type your company name below to preview it on our airframe. Your backing puts real
          hardware in students’ hands and gets our vehicles onto the launch rail.
        </p>

        <form className="sponsor-try" onSubmit={event => event.preventDefault()}>
          <label htmlFor="sponsor-name">Preview your company name</label>
          <input
            id="sponsor-name"
            value={name}
            maxLength={28}
            autoComplete="organization"
            placeholder="Your company here"
            onChange={event => setName(event.target.value)}
          />
        </form>

        <div className="sponsor-hero-actions">
          <a className="gr-primary" href={`mailto:${site.email}?subject=Sponsorship%20Inquiry`}>
            Sponsor the team <span aria-hidden="true">→</span>
          </a>
          <a className="gr-link" href="#support">
            See where funding goes <span aria-hidden="true">↓</span>
          </a>
        </div>

        {status === 'ready' && (
          <p className="sponsor-drag-hint">Drag on the airframe to roll the rocket.</p>
        )}
      </div>
      <div ref={hostRef} className="sponsor-rocket" aria-hidden="true" />
    </section>
  )
}

export default function Sponsors() {
  usePageMeta({
    title: 'Sponsors',
    description:
      'Support University of Guelph Rocketry Club — proudly backed by Canadensys Aerospace and Dassault Systèmes. Preview your company name on our 3D rocket.',
    path: '/sponsors'
  })

  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <NameOnRocket />

      <section className="gr-wrap gr-section" aria-labelledby="current-sponsors-title">
        <div className="gr-sponsors-lead">
          <div>
            <p className="gr-eyebrow">Current partners</p>
            <h2 id="current-sponsors-title" className="gr-title">
              Our sponsors
            </h2>
          </div>
          <p className="gr-sponsors-intro">
            Everything we build — from composite airframes and custom flight computers to our
            proposed 3U CubeSat — starts with industry partners who invest in student engineers.
          </p>
        </div>

        <div className="gr-sponsor-cards gr-sponsor-cards-lg">
          {sponsors.map(sponsor => (
            <article key={sponsor.id} className="gr-sponsor-card gr-sponsor-card-lg">
              <div className="gr-sponsor-card-top">
                <div className="gr-sponsor-logo-wrap gr-sponsor-logo-wrap-lg">
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={sponsor.logoWidth}
                    height={sponsor.logoHeight}
                    className={`gr-sponsor-logo gr-sponsor-logo-${sponsor.id}`}
                    loading="lazy"
                  />
                </div>
                <span className="gr-sponsor-role">{sponsor.role}</span>
              </div>

              <p className="gr-sponsor-location">{sponsor.location}</p>
              <h3 className="gr-sponsor-headline">{sponsor.headline}</h3>
              <p className="gr-row-body">{sponsor.text}</p>

              <div className="gr-sponsor-card-actions">
                <a className="gr-link" href={sponsor.url} target="_blank" rel="noopener noreferrer">
                  Visit {sponsor.urlLabel} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gr-photos gr-section" aria-labelledby="field-proof-title">
        <div className="gr-wrap gr-sponsor-proof-grid">
          <div className="gr-sponsor-proof-copy">
            <p className="gr-eyebrow gr-eyebrow-light">From the shop to the rail</p>
            <h2 id="field-proof-title" className="gr-title">
              Real decals on real flight hardware
            </h2>
            <p className="gr-sponsor-proof-intro">
              Sponsors don’t sit buried in a slide deck. Your logo travels with our builders from
              the Guelph machine shop to national competition rails in Timmins.
            </p>
            <dl className="gr-sponsor-benefits">
              {sponsorBenefits.map(benefit => (
                <div key={benefit.title}>
                  <dt>{benefit.title}</dt>
                  <dd>{benefit.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="gr-print gr-sponsor-proof-print" style={{ '--angle': '1.6deg' }}>
            <img
              src="/Images/launch-canada-2026/sponsor-decal.webp"
              alt="Guelph Rocketry students preparing Alaris on the launch rail at Launch Canada 2026 with a Dassault Systèmes sponsor decal on the airframe."
              width="1200"
              height="900"
              loading="lazy"
            />
            <figcaption>
              Flown at Launch Canada
              <small>Launch Canada 2026 · Alaris on the rail in Timmins</small>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="support" className="gr-wrap gr-section" aria-labelledby="ways-title">
        <p className="gr-eyebrow">How sponsorships work</p>
        <h2 id="ways-title" className="gr-title">
          Ways to support the team
        </h2>
        <div className="gr-ways-grid">
          {sponsorWays.map(way => (
            <article key={way.title} className="gr-way-card">
              <h3>{way.title}</h3>
              <p>{way.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gr-wrap gr-section gr-section-ruled" aria-labelledby="needs-title">
        <div className="gr-sponsors-lead">
          <div>
            <p className="gr-eyebrow">Hardware &amp; operations</p>
            <h2 id="needs-title" className="gr-title">
              Where your support goes
            </h2>
          </div>
          <p className="gr-sponsors-intro">
            Every dollar and donated part maps directly to physical hardware, test safety or getting
            our builders to range day.
          </p>
        </div>

        <div className="gr-rows">
          {sponsorNeeds.map(need => (
            <article key={need.item} className="gr-row gr-need-row">
              <div className="gr-need-tag">
                <span className="gr-need-code">{need.code}</span>
                <span>{need.area}</span>
              </div>
              <h3 className="gr-row-title">{need.item}</h3>
              <p className="gr-row-body">{need.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gr-dark gr-section gr-sponsor-cta" aria-labelledby="become-sponsor-title">
        <div className="gr-wrap gr-sponsor-cta-inner">
          <div>
            <p className="gr-eyebrow gr-eyebrow-gold">Get in touch</p>
            <h2 id="become-sponsor-title" className="gr-title">
              Want your logo on the pad for real?
            </h2>
            <p className="gr-sponsor-cta-text">
              Monetary backing, composites, machining, lab gear, software licences and travel
              support all make an immediate difference for our Launch Canada 2027 rocket, CubeSat
              proposal and liquid engine test stand.
            </p>
            <div className="gr-sponsor-cta-actions">
              <a className="gr-primary" href={`mailto:${site.email}?subject=Sponsorship%20Inquiry`}>
                Email {site.email} <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="gr-ghost-dark" onClick={handleCopyEmail}>
                {copied ? 'Copied email address' : 'Copy email address'}
              </button>
              <Link className="gr-link" to="/projects">
                See what we’re building <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
