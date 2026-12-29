import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Hangar from '../components/home/Hangar'
import Postcards from '../components/home/Postcards'
import InterestPicker from '../components/home/InterestPicker'
import { sponsors } from '../content/sponsors'
import { usePageMeta } from '../utils/pageMeta'

export default function Home() {
  usePageMeta({
    title: '',
    description:
      'Most of us had never built a rocket before we joined. Explore our Mach 2.2 competition rocket, proposed 3U CubeSat and liquid engine.',
    path: '/'
  })

  return (
    <>
      <Hero />
      <Hangar />
      <Postcards />
      <InterestPicker />

      <section
        id="home-sponsors"
        className="gr-home-sponsors"
        aria-labelledby="home-sponsors-title"
      >
        <div className="gr-wrap">
          <div className="gr-home-sponsors-head">
            <div>
              <p className="gr-eyebrow">Backed by industry</p>
              <h2 id="home-sponsors-title" className="gr-title">
                Built with our sponsors
              </h2>
            </div>
            <Link className="gr-link" to="/sponsors">
              All sponsorship details <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="gr-sponsor-cards">
            {sponsors.map(sponsor => (
              <article key={sponsor.id} className="gr-sponsor-card">
                <div className="gr-sponsor-card-top">
                  <div className="gr-sponsor-logo-wrap">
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
                <p className="gr-sponsor-card-text">{sponsor.homeText}</p>
                <a
                  className="gr-sponsor-ext"
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {sponsor.urlLabel} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>

          <div className="gr-sponsor-invite">
            <p>
              <strong>Want your company name on our Launch Canada 2027 rocket?</strong> Try it live
              on our 3D airframe or reach out about funding, materials and machining.
            </p>
            <Link className="gr-primary" to="/sponsors#preview">
              Preview your logo in 3D <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
