import { Link } from 'react-router-dom'
import StoryStage from '../components/projects/StoryStage'
import MachOdometer from '../components/projects/MachOdometer'
import FlightProfile from '../components/projects/FlightProfile'
import FieldFootage from '../components/projects/FieldFootage'
import GroundStation from '../components/projects/GroundStation'
import Subsystems from '../components/projects/Subsystems'
import EnginePreview from '../components/projects/EnginePreview'
import { useSectionProgress, useStorySection } from '../components/projects/scrollStory'
import { rocketParts, storyLabels, subsystems, timeline } from '../content/projects'
import { site } from '../content/site'
import { usePageMeta } from '../utils/pageMeta'
import '../projects.css'

function Beat({ at = [-1, 2], className = '', children }) {
  return (
    <div className={`beat ${className}`} style={{ '--in': at[0], '--out': at[1] }}>
      {children}
    </div>
  )
}

export default function Projects() {
  usePageMeta({
    title: 'Projects',
    description:
      'Pull apart our Mach 2.2 Launch Canada 2027 rocket, run the flight simulation, unfold our proposed 3U CubeSat and inspect our liquid engine test stand.',
    path: '/projects'
  })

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

  useSectionProgress('intro', ({ p }) =>
    introRef.current?.querySelector('.intro-copy')?.toggleAttribute('inert', p > 0.5)
  )

  return (
    <div className="projects-story">
      <div className="projects-jump-bar">
        <nav className="gr-wrap projects-jump-nav" aria-label="Jump to project">
          <a href="#competition">Competition rocket</a>
          <a href="#flight">Flight simulation</a>
          <a href="#cubesat">CubeSat</a>
          <a href="#engine">Liquid engine</a>
        </nav>
      </div>

      <StoryStage labels={storyLabels} />

      <section
        ref={introRef}
        className="chapter chapter-intro"
        style={{ '--h': 165 }}
        aria-labelledby="projects-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.5]} className="beat-center intro-copy">
            <h1 id="projects-title" className="mega">
              What we’re building
            </h1>
            <p className="lede">
              A solid rocket targeting Mach 2.2 at {site.competition}, a 3U CubeSat proposal for the
              Canadian Space Agency and our first liquid rocket engine. Scroll to pull them apart.
            </p>
            <div className="story-actions gr-dark" style={{ background: 'transparent' }}>
              <a className="gr-primary" href="#competition">
                See the rocket <span aria-hidden="true">↓</span>
              </a>
              <a className="gr-link" href="#cubesat">
                See the CubeSat <span aria-hidden="true">↓</span>
              </a>
              <a className="gr-link" href="#engine">
                See the liquid engine <span aria-hidden="true">↓</span>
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
        style={{ '--h': 360 }}
        aria-labelledby="rocket-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.2]} className="beat-side">
            <h2 id="rocket-title" className="giant">
              Competition rocket
            </h2>
            <p>
              We’re designing a solid rocket targeting Mach 2.2 for {site.competition}. Our team
              builds the airframe, flight computer, radio and recovery system from scratch.
            </p>
          </Beat>
          <Beat at={[0.36, 0.82]} className="beat-top">
            <h3 className="giant-sm">Pulling it apart</h3>
            <ul className="visually-hidden">
              {rocketParts.map(part => (
                <li key={part.name}>
                  {part.name}: {part.text}
                </li>
              ))}
            </ul>
          </Beat>
          <Beat at={[0.86, 2]} className="beat-side">
            <h3 className="giant-sm">Modelled, tested, then flown</h3>
            <p>
              Every fin, bulkhead and coupler is modelled in Dassault Systèmes CAD, verified in
              simulation and proven on the ground before touching a launch rail.
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={launchRef}
        className="chapter chapter-launch"
        style={{ '--h': 240 }}
        aria-labelledby="launch-title"
      >
        <div className="chapter-pin">
          <Beat at={[0.02, 0.94]} className="beat-side mach-beat">
            <h2 id="launch-title" className="speed-goal">
              Target speed · Launch Canada 2027
            </h2>
            <MachOdometer section="launch" />
            <p>
              More than twice the speed of sound. At Mach 2.2, transonic loads test every composite
              layup, fin fillet and avionics solder joint.
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={profileRef}
        id="flight"
        className="chapter chapter-profile"
        style={{ '--h': 300 }}
        aria-labelledby="flight-title"
      >
        <div className="chapter-pin">
          <div className="profile-layout">
            <div className="profile-head">
              <h2 id="flight-title" className="giant-sm">
                Simulated flight profile
              </h2>
            </div>
            <FlightProfile section="profile" />
            <p className="fine">
              Example 1D simulation (4 in rocket on an N-class motor, standard atmosphere,
              Mach-dependent drag, drogue at apogee, main at 457 m). Predicted example — not
              measured flight data.
            </p>
          </div>
        </div>
      </section>

      <section
        ref={fieldRef}
        className="chapter chapter-field"
        style={{ '--h': 230 }}
        aria-labelledby="field-title"
      >
        <div className="chapter-pin">
          <FieldFootage section="field" />
        </div>
      </section>

      <section className="story-section telemetry" aria-labelledby="avionics-title">
        <div className="gr-wrap telemetry-layout">
          <div className="telemetry-copy">
            <h2 id="avionics-title" className="giant-sm">
              Custom flight software
            </h2>
            <p>
              Our flight computer runs on an STM32 microcontroller reading barometric, inertial and
              GPS sensors in real time.
            </p>
            <p>
              In flight, it transmits telemetry over LoRa radio using MANTLE, our custom packet
              format. On the ground, our software plots live spikes and replays recorded flights
              after recovery.
            </p>
          </div>
          <GroundStation />
        </div>
      </section>

      <section
        ref={cubesatRef}
        id="cubesat"
        className="chapter chapter-cubesat"
        style={{ '--h': 260 }}
        aria-labelledby="cubesat-title"
      >
        <div className="chapter-pin">
          <Beat at={[-1, 0.4]} className="beat-center beat-high">
            <h2 id="cubesat-title" className="mega">
              Proposed 3U CubeSat
            </h2>
            <p className="lede">
              We’re preparing a proposal for the Canadian Space Agency’s CUBICS program, which
              supports university teams designing, building and operating a real orbital CubeSat.
            </p>
          </Beat>
          <Beat at={[0.5, 2]} className="beat-side">
            <h3 className="giant-sm">The size of a loaf of bread</h3>
            <p>
              At 10 × 10 × 34 cm and under 6 kg, a 3U CubeSat packs solar power, flight computing,
              UHF radio, attitude control and a sealed biology payload into one aluminium frame.
            </p>
          </Beat>
        </div>
      </section>

      <section
        ref={deployRef}
        className="chapter chapter-deploy"
        style={{ '--h': 260 }}
        aria-labelledby="deploy-title"
      >
        <div className="chapter-pin">
          <Beat className="beat-side">
            <h3 id="deploy-title" className="giant-sm">
              Panels and antennas unfold
            </h3>
            <p>
              Once clear of the orbital deployer, spring-loaded solar wings swing out to capture
              sunlight and four UHF tape antennas unroll to link with campus.
            </p>
            <ul className="visually-hidden">
              <li>Solar panels: hinged deployable arrays</li>
              <li>UHF antennas: four spring-deployed tape antennas</li>
              <li>Payload: proposed biology experiment</li>
            </ul>
          </Beat>
        </div>
      </section>

      <section
        ref={orbitRef}
        className="chapter chapter-orbit"
        style={{ '--h': 340 }}
        aria-labelledby="orbit-title"
      >
        <div className="chapter-pin">
          <Beat at={[0.1, 0.38]} className="beat-side">
            <h3 id="orbit-title" className="giant-sm">
              Around Earth every 95 minutes
            </h3>
            <p>
              The CSA targets polar sun-synchronous orbits between 500 and 620 km altitude. The
              orbit path shown here is drawn to true scale at 550 km.
            </p>
          </Beat>
          <Beat at={[0.42, 0.6]} className="beat-side">
            <h3 className="giant-sm">Biology payload on board</h3>
            <p>
              Our proposed sealed biology experiment would ride in thermally controlled chambers
              with dedicated onboard sensors, being finalised alongside University of Guelph
              faculty.
            </p>
          </Beat>
          <Beat at={[0.64, 2]} className="beat-side">
            <h3 className="giant-sm">Talking to it from Guelph</h3>
            <p>
              Overhead passes inside our radio horizon give up to roughly eight minutes per pass to
              uplink commands and downlink science over UHF.
            </p>
            <p className="fine">
              Note: the satellite is drawn oversized relative to Earth so you can spot its pass.
            </p>
          </Beat>
        </div>
      </section>

      <section ref={systemsRef} className="story-section systems" aria-labelledby="systems-title">
        <div className="gr-wrap">
          <div className="section-lead">
            <h2 id="systems-title" className="giant-sm">
              Inside a 3U satellite
            </h2>
            <p>
              Select or hover any subsystem to highlight its position inside the illustrative
              cutaway.
            </p>
          </div>
          <Subsystems items={subsystems} />
        </div>
      </section>

      <section
        ref={timelineRef}
        className="story-section timeline"
        aria-labelledby="timeline-title"
      >
        <div className="gr-wrap">
          <div className="section-lead" style={{ marginBottom: '1rem' }}>
            <h2 id="timeline-title" className="giant-sm">
              Recorded proposal schedule
            </h2>
            <p style={{ color: 'var(--muted-on-light)', marginTop: '0.5rem' }}>
              Selection, funding and launch are subject to Canadian Space Agency CUBICS review.
            </p>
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

      <section id="engine" className="story-section engine-section" aria-labelledby="engine-title">
        <span id="propulsion" className="visually-hidden" />
        <div className="gr-wrap engine-grid">
          <div className="engine-copy">
            <p className="timeline-tag" style={{ marginBottom: '0.5rem' }}>
              Early design · Propulsion
            </p>
            <h2 id="engine-title" className="giant-sm">
              Liquid engine &amp; test stand
            </h2>
            <p>
              Alongside our solid competition rocket, our propulsion group is designing our first
              liquid rocket engine and a vertical test stand for safe static ground fires.
            </p>
            <p>
              Students are currently working on injector and chamber geometry, Dassault Systèmes
              flow simulation studies, remotely actuated valves and load-cell instrumentation toward
              cold-flow readiness.
            </p>
            <div style={{ marginTop: '1.75rem' }}>
              <Link className="gr-link" to="/join">
                Join the rocketry subteam <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <EnginePreview />
        </div>
      </section>

      <section className="story-section story-cta gr-dark" aria-labelledby="cta-title">
        <div className="gr-wrap">
          <h2 id="cta-title" className="giant">
            Come build it with us.
          </h2>
          <p className="lede" style={{ marginTop: '0.75rem' }}>
            Never touched a soldering iron or CAD before? Even better. We need students for
            structures, avionics, flight software, biology, finance and media.
          </p>
          <div className="story-actions">
            <Link className="gr-primary" to="/join">
              Join the club <span aria-hidden="true">→</span>
            </Link>
            <a className="gr-link" href={site.discord} target="_blank" rel="noopener noreferrer">
              Say hi on Discord <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
