import { Link } from 'react-router-dom'
import StoryStage from '../components/projects/StoryStage'
import MachOdometer from '../components/projects/MachOdometer'
import FlightProfile from '../components/projects/FlightProfile'
import FieldFootage from '../components/projects/FieldFootage'
import GroundStation from '../components/projects/GroundStation'
import Subsystems from '../components/projects/Subsystems'
import { useSectionProgress, useStorySection } from '../components/projects/scrollStory'
import { rocketParts, storyLabels, subsystems, timeline } from '../content/projects'
import { site } from '../content/site'
import '../projects.css'

function Beat({ at = [-1, 2], className = '', children }) {
  return (
    <div className={`beat ${className}`} style={{ '--in': at[0], '--out': at[1] }}>
      {children}
    </div>
  )
}

export default function Projects() {
  const introRef = useStorySection('intro')
  const rocketRef = useStorySection('competition')
  const launchRef = useStorySection('launch')
  const profileRef = useStorySection('profile')
  const fieldRef = useStorySection('field')
  const cubesatRef = useStorySection('cubesat')
  const deployRef = useStorySection('deploy')
  const orbitRef = useStorySection('orbit')
  const systemsRef = useStorySection('systems')
  const timelineRef = useStorySection('timeline')
  // Faded-out intro links shouldn't stay clickable or focusable.
  useSectionProgress('intro', ({ p }) =>
    introRef.current?.querySelector('.intro-copy')?.toggleAttribute('inert', p > 0.5)
  )

  return (
    <div className="projects-story">
      <StoryStage labels={storyLabels} />

      <section
        ref={introRef}
        className="chapter chapter-intro"
        style={{ '--h': 190 }}
        aria-labelledby="projects-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.5]} className="beat-center intro-copy">
            <h1 id="projects-title" className="mega">
              Here’s what
              <br />
              we’re building
            </h1>
            <p className="lede">
              A Mach 2.2 solid rocket for {site.competition} and a CubeSat we’re pitching to the
              Canadian Space Agency. Keep scrolling to pull them apart!
            </p>
            <div className="story-actions">
              <a className="club-button gold" href="#competition">
                See the rocket
              </a>
              <a className="story-link" href="#cubesat">
                See the CubeSat
              </a>
            </div>
          </Beat>
          <Beat at={[-1, 0.1]} className="scroll-hint">
            Scroll to liftoff
          </Beat>
        </div>
      </section>

      <section
        ref={rocketRef}
        id="competition"
        className="chapter chapter-rocket"
        style={{ '--h': 400 }}
        aria-labelledby="rocket-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.2]} className="beat-side">
            <h2 id="rocket-title" className="giant">
              Our competition rocket
            </h2>
            <p>
              Meet the solid rocket we’re taking to {site.competition}, gunning for Mach 2.2! We
              build the airframe, flight computer, radio, and recovery system from scratch
            </p>
          </Beat>
          <Beat at={[0.36, 0.82]} className="beat-top">
            <h3 className="giant-sm">Let’s take it apart</h3>
            <ul className="sr-only">
              {rocketParts.map(part => (
                <li key={part.name}>
                  {part.name}: {part.text}
                </li>
              ))}
            </ul>
          </Beat>
          <Beat at={[0.86, 2]} className="beat-side">
            <h3 className="giant-sm">Simmed, tested, then sent</h3>
            <p>
              We model every bolt in SOLIDWORKS, torture-test it in sims, and prove it on the ground
              before it ever touches a launch rail
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={launchRef}
        className="chapter chapter-launch"
        style={{ '--h': 280 }}
        aria-labelledby="launch-title"
      >
        <div className="chapter-pin">
          <Beat at={[0.02, 0.94]} className="beat-side mach-beat">
            <h2 id="launch-title" className="speed-goal">
              Our speed goal
            </h2>
            <MachOdometer section="launch" />
            <p>
              More than twice the speed of sound! At Mach 2.2, sloppy glue jobs don’t survive, so
              every fin, fillet, and wire has to be rock solid
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={profileRef}
        id="flight"
        className="chapter chapter-profile"
        style={{ '--h': 340 }}
        aria-labelledby="flight-title"
      >
        <div className="chapter-pin">
          <div className="profile-layout">
            <div className="profile-head">
              <h2 id="flight-title" className="giant-sm">
                How a flight goes
              </h2>
            </div>
            <FlightProfile section="profile" />
            <p className="fine flight-note">
              This is a sim of an example flight (4 in rocket on an N motor) with real physics:
              standard atmosphere, drag that changes with speed, a drogue at the top and the main at
              457 m. Our real numbers will change as the design does
            </p>
          </div>
        </div>
      </section>

      <section
        ref={fieldRef}
        className="chapter chapter-field"
        style={{ '--h': 260 }}
        aria-labelledby="field-title"
      >
        <div className="chapter-pin">
          <FieldFootage section="field" />
        </div>
      </section>

      <section className="story-section telemetry" aria-labelledby="avionics-title">
        <div className="wrap telemetry-layout">
          <div className="telemetry-copy">
            <h2 id="avionics-title" className="giant-sm">
              We write our own flight software
            </h2>
            <p>
              Our flight computer runs on an STM32 microcontroller packed with sensors tracking
              altitude, acceleration, and position in real time
            </p>
            <p>
              Mid-flight, it beams live data down over LoRa radio using MANTLE, a custom packet
              format we invented ourselves. Back on the ground, our app plots every spike live and
              replays the whole flight afterward
            </p>
          </div>
          <GroundStation />
        </div>
      </section>

      <section
        ref={cubesatRef}
        id="cubesat"
        className="chapter chapter-cubesat"
        style={{ '--h': 290 }}
        aria-labelledby="cubesat-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.4]} className="beat-center beat-high">
            <h2 id="cubesat-title" className="mega">
              We’re building
              <br />a satellite!
            </h2>
            <p className="lede">
              We’re applying to the Canadian Space Agency’s CUBICS program, which gives student
              teams a real shot at designing, building, and launching their own CubeSat into space!
            </p>
          </Beat>
          <Beat at={[0.5, 2]} className="beat-side">
            <h3 className="giant-sm">About the size of a loaf of bread</h3>
            <p>
              It’s a 3U CubeSat (roughly 10 × 10 × 34 cm, under 6 kg), yet it has to squeeze in
              everything a full-size spacecraft needs: solar power, a flight computer, a radio, and
              a way to steer itself in zero-g
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={deployRef}
        className="chapter chapter-deploy"
        style={{ '--h': 300 }}
        aria-labelledby="deploy-title"
      >
        <div className="chapter-pin">
          <Beat className="beat-side">
            <h3 id="deploy-title" className="giant-sm">
              Then it unfolds
            </h3>
            <p>
              Once it’s clear of the deployer in space, spring-loaded solar wings swing out to catch
              the sun and four tape-measure antennas unroll to call home
            </p>
            <ul className="sr-only">
              <li>Solar panels: power from the sun</li>
              <li>UHF antennas: how we talk to it</li>
              <li>Payload: a biology based experiment</li>
            </ul>
          </Beat>
        </div>
      </section>

      <section
        ref={orbitRef}
        className="chapter chapter-orbit"
        style={{ '--h': 380 }}
        aria-labelledby="orbit-title"
      >
        <div className="chapter-pin">
          <Beat at={[0.1, 0.38]} className="beat-side">
            <h3 id="orbit-title" className="giant-sm">
              Around the world every 95 minutes
            </h3>
            <p>
              The CSA aims to drop selected CubeSats into polar sun-synchronous orbits, around 500
              to 620 km up. That ring right there is drawn to true scale at 550 km!
            </p>
          </Beat>
          <Beat at={[0.42, 0.6]} className="beat-side">
            <h3 className="giant-sm">There’s a biology based payload on board</h3>
            <p>
              It rides up sealed inside its own insulated chambers, and once we hit orbit, onboard
              sensors watch every change around the clock
            </p>
            <p>We’re finalizing the exact experiment with our profs right now, so stay tuned!</p>
          </Beat>
          <Beat at={[0.64, 2]} className="beat-side">
            <h3 className="giant-sm">Talking to it from Guelph</h3>
            <p>
              We only get a signal while it passes inside that circle over Guelph, up to about 8
              minutes per pass! That’s our window to beam up commands and pull down science over UHF
              radio
            </p>
            <p className="fine">
              Yes, the satellite is drawn ridiculously oversized here so you can actually spot it
            </p>
          </Beat>
        </div>
      </section>

      <section ref={systemsRef} className="story-section systems" aria-labelledby="systems-title">
        <div className="wrap">
          <div className="section-lead">
            <h2 id="systems-title" className="giant-sm">
              What goes into a satellite
            </h2>
            <p>Each of these is a part of the build you could work on</p>
          </div>
          <Subsystems items={subsystems} />
        </div>
      </section>

      <section
        ref={timelineRef}
        className="story-section timeline"
        aria-labelledby="timeline-title"
      >
        <div className="wrap">
          <div className="section-lead">
            <h2 id="timeline-title" className="giant-sm">
              Where we’re at
            </h2>
          </div>
          <ol className="timeline-track">
            {timeline.map((step, i) => (
              <li key={step.tag} className={step.current ? 'is-current' : ''} style={{ '--i': i }}>
                <span className="timeline-tag">{step.tag}</span>
                <strong>{step.when}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="story-section story-cta" aria-labelledby="cta-title">
        <div className="wrap cta-layout">
          <div>
            <h2 id="cta-title" className="mega">
              Come build
              <br />
              it with us!
            </h2>
            <p className="lede">
              Never touched a soldering iron or CAD before? Totally fine! We need folks for
              structures, electronics, software, biology, radio, business, and outreach
            </p>
            <div className="story-actions">
              <Link className="club-button gold" to="/join">
                Join the club
              </Link>
              <a
                className="story-link"
                href={site.discord}
                target="_blank"
                rel="noopener noreferrer"
              >
                Come say hi on Discord
              </a>
            </div>
          </div>
          <article id="propulsion" className="engine-card">
            <h3>Also in the works: a liquid engine</h3>
            <p>
              We want to light up a liquid rocket engine we designed from scratch! Right now we’re
              tackling chamber design, flow sims, and the ground test stand to run hot-fires safely
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}
