import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStorySection, useSectionProgress } from '../projects/scrollStory'
import { STATIONS } from './hangarStations'
import { hangarProjects } from '../../content/home'

// Copy fades in while its station is in view: a little before it arrives, a little after it leaves.
const windows = STATIONS.map(([arrive, leave], i) => [
  i === 0 ? -1 : arrive - 0.03,
  i === STATIONS.length - 1 ? 2 : leave + 0.03
])

// "What we're building": a pinned walk down the hangar, past our three projects.
export default function Hangar() {
  const sectionRef = useStorySection('hangar')
  const hostRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [current, setCurrent] = useState(0)
  const [shouldMount, setShouldMount] = useState(false)

  useSectionProgress('hangar', ({ p }) => {
    setCurrent(
      p < (STATIONS[0][1] + STATIONS[1][0]) / 2
        ? 0
        : p < (STATIONS[1][1] + STATIONS[2][0]) / 2
          ? 1
          : 2
    )
  })

  // Defer downloading Three.js + building the 3D scene until the visitor scrolls near the hangar.
  useEffect(() => {
    if (shouldMount) return
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldMount(true)
        observer.disconnect()
      },
      { rootMargin: '500px' }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionRef, shouldMount])

  useEffect(() => {
    if (!shouldMount) return
    let cancelled = false
    let release
    import('./hangarScene')
      .then(({ mountHangarScene }) => {
        if (cancelled) return
        release = mountHangarScene(hostRef.current, 'hangar', () => setStatus('failed'))
        setStatus(release ? 'ready' : 'failed')
      })
      .catch(() => {
        if (!cancelled) setStatus('failed')
      })
    return () => {
      cancelled = true
      release?.()
    }
  }, [shouldMount])

  // Jump to the middle of a station's hold
  const go = index => {
    const section = sectionRef.current
    const [arrive, leave] = STATIONS[index]
    const travel = section.offsetHeight - window.innerHeight
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: top + travel * Math.min(0.99, (arrive + leave) / 2),
      behavior: 'smooth'
    })
  }

  return (
    <section
      ref={sectionRef}
      id="home-projects"
      className={`hangar is-${status}`}
      style={{ '--h': 460 }}
      aria-labelledby="hangar-title"
    >
      <div className="hangar-pin">
        <div ref={hostRef} className="hangar-canvas" aria-hidden="true" />
        <div className="hangar-head wrap">
          <h2 id="hangar-title">What we’re building</h2>
          <ol className="hangar-stops">
            {hangarProjects.map((project, i) => (
              <li key={project.name}>
                <button
                  type="button"
                  className={current === i ? 'is-current' : ''}
                  aria-current={current === i ? 'step' : undefined}
                  onClick={() => go(i)}
                >
                  {project.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        {hangarProjects.map((project, i) => (
          <article
            key={project.name}
            className={`hangar-card${current === i ? ' is-current' : ''}`}
            style={{ '--in': windows[i][0], '--out': windows[i][1] }}
            inert={current === i ? undefined : ''}
          >
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            {project.link && <Link to={project.link}>{project.linkText}</Link>}
          </article>
        ))}
        <p className="hangar-note">
          Everything here is drawn to real scale next to each other. (The liquid engine and test
          stand are an example while we finish designing ours!)
        </p>
      </div>
    </section>
  )
}
