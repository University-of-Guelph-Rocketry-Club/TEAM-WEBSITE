import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hangarProjects } from '../../content/home'
import { prefersReducedMotion } from '../../utils/device'

// "What we're building" — interactive 3D showcase on warm paper (#F7F3E9).
// Supports scroll progression (Rocket -> CubeSat -> Engine), click/keyboard/touch tab selection,
// 200 ms underline slide, 140 ms / 180 ms copy swap (cancelling stale transitions on rapid input),
// and a dedicated true-scale side-by-side comparison toggle.
export default function Hangar() {
  const sectionRef = useRef(null)
  const hostRef = useRef(null)
  const tabsRef = useRef(null)
  const sceneApiRef = useRef(null)

  const [status, setStatus] = useState('loading')
  const [selected, setSelected] = useState(0)
  const [shown, setShown] = useState(0)
  const [copyPhase, setCopyPhase] = useState('idle') // 'idle' | 'fading' | 'entering'
  const [scaleMode, setScaleMode] = useState(false)
  const [shouldMount, setShouldMount] = useState(false)
  const [hasIndicator, setHasIndicator] = useState(false)

  // Manual tab selection holds until the visitor scrolls into a different scroll station.
  const manualStationRef = useRef(null)
  const lastScrollStationRef = useRef(0)
  const swapTimerRef = useRef(0)

  const selectTab = useCallback((index, fromUser = true) => {
    const clamped = Math.max(0, Math.min(hangarProjects.length - 1, index))
    if (fromUser) {
      manualStationRef.current = clamped
      setScaleMode(false)
      sceneApiRef.current?.setScaleComparison(false)
    }
    setSelected(clamped)
    sceneApiRef.current?.setStation(clamped)
  }, [])

  // Animated 140 ms fade-out -> 180 ms fade-in copy swap, cancelling stale timers on rapid input.
  useEffect(() => {
    clearTimeout(swapTimerRef.current)
    if (selected === shown) return
    if (prefersReducedMotion()) {
      setShown(selected)
      setCopyPhase('idle')
      return
    }
    setCopyPhase('fading')
    swapTimerRef.current = setTimeout(() => {
      setShown(selected)
      setCopyPhase('entering')
      swapTimerRef.current = setTimeout(() => setCopyPhase('idle'), 190)
    }, 140)
    return () => clearTimeout(swapTimerRef.current)
  }, [selected, shown])

  // Measure active tab and slide the 200 ms indicator bar underneath.
  const syncIndicator = useCallback(() => {
    const list = tabsRef.current
    if (!list) return
    const activeBtn = list.querySelector('[aria-selected="true"]')
    if (!activeBtn) return
    list.style.setProperty('--ind-x', `${activeBtn.offsetLeft}px`)
    list.style.setProperty('--ind-w', `${activeBtn.offsetWidth}px`)
    setHasIndicator(true)
  }, [])

  useLayoutEffect(() => {
    syncIndicator()
  }, [selected, syncIndicator])

  useEffect(() => {
    const list = tabsRef.current
    if (!list) return
    const ro = new ResizeObserver(syncIndicator)
    ro.observe(list)
    window.addEventListener('resize', syncIndicator)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', syncIndicator)
    }
  }, [syncIndicator])

  // Defer downloading Three.js until the visitor approaches this section.
  useEffect(() => {
    if (shouldMount) return
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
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
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldMount])

  // Mount open-paper Three.js stage.
  useEffect(() => {
    if (!shouldMount) return
    let cancelled = false
    import('./hangarScene')
      .then(({ mountHangarScene }) => {
        if (cancelled || !hostRef.current) return
        const api = mountHangarScene(hostRef.current, () => setStatus('failed'))
        if (!api) {
          setStatus('failed')
          return
        }
        sceneApiRef.current = api
        api.setStation(selected)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('failed')
      })
    return () => {
      cancelled = true
      sceneApiRef.current?.release()
      sceneApiRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldMount])

  // Desktop scroll sequence (Rocket -> CubeSat -> Engine).
  // Respects manual tab hold until the visitor actually scrolls into a different scene.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let raf = 0
    const update = () => {
      raf = 0
      if (prefersReducedMotion() || window.matchMedia?.('(max-width: 52rem)').matches) return
      const rect = section.getBoundingClientRect()
      const viewport = window.innerHeight || 1
      const headerEl = document.querySelector('header')
      const topOffset = headerEl ? headerEl.offsetHeight : 84
      const travel = Math.max(1, section.offsetHeight - (viewport - topOffset))
      const p = Math.min(1, Math.max(0, (topOffset - rect.top) / travel))
      const scrollStation = p < 0.34 ? 0 : p < 0.68 ? 1 : 2

      if (scrollStation !== lastScrollStationRef.current) {
        lastScrollStationRef.current = scrollStation
        // Visitor deliberately scrolled into a different station: release manual hold.
        if (manualStationRef.current !== null) manualStationRef.current = null
        setScaleMode(false)
        sceneApiRef.current?.setScaleComparison(false)
        setSelected(scrollStation)
        sceneApiRef.current?.setStation(scrollStation)
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleTabKeyDown = (event, index) => {
    const total = hangarProjects.length
    let next = null
    if (event.key === 'ArrowRight') next = (index + 1) % total
    else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = total - 1
    if (next === null) return
    event.preventDefault()
    selectTab(next, true)
    tabsRef.current?.querySelectorAll('[role="tab"]')?.[next]?.focus()
  }

  const toggleScaleMode = () => {
    setScaleMode(prev => {
      const next = !prev
      sceneApiRef.current?.setScaleComparison(next)
      return next
    })
  }

  const activeProject = hangarProjects[shown] || hangarProjects[0]

  return (
    <section
      ref={sectionRef}
      id="home-projects"
      className={`gr-hangar is-${status}`}
      aria-labelledby="hangar-title"
    >
      <div className="gr-hangar-pin">
        <div className="gr-wrap">
          <div className="gr-hangar-head">
            <h2 id="hangar-title" className="gr-title">
              What we’re building
            </h2>
            <div
              ref={tabsRef}
              className={`gr-tabs${hasIndicator ? ' has-indicator' : ''}`}
              role="tablist"
              aria-label="Current club projects"
            >
              {hangarProjects.map((project, i) => (
                <button
                  key={project.id}
                  id={`hangar-tab-${project.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected === i}
                  aria-controls={`hangar-panel-${project.id}`}
                  tabIndex={selected === i ? 0 : -1}
                  onClick={() => selectTab(i, true)}
                  onKeyDown={e => handleTabKeyDown(e, i)}
                >
                  {project.name}
                </button>
              ))}
              {hasIndicator && <span className="gr-tab-indicator" aria-hidden="true" />}
            </div>
          </div>
        </div>

        <div className="gr-wrap gr-hangar-body">
          <article
            id={`hangar-panel-${activeProject.id}`}
            role="tabpanel"
            aria-labelledby={`hangar-tab-${activeProject.id}`}
            className={`gr-hangar-copy${copyPhase === 'fading' ? ' is-fading' : copyPhase === 'entering' ? ' is-entering' : ''}`}
          >
            <h3>{activeProject.title}</h3>
            <p>{activeProject.text}</p>
            <Link className="gr-link" to={activeProject.link}>
              {activeProject.linkText} <span aria-hidden="true">→</span>
            </Link>
          </article>

          <div className="gr-hangar-stage">
            {status === 'failed' ? (
              <div className="gr-hangar-fallback" role="img" aria-label={activeProject.title}>
                <p>
                  Interactive 3D preview is unavailable on this device. Explore full specifications
                  and schematics on the{' '}
                  <Link className="gr-inline-link" to={activeProject.link}>
                    Projects page
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <div ref={hostRef} className="gr-hangar-canvas" aria-hidden="true" />
            )}
          </div>
        </div>

        <div className="gr-wrap">
          <div className="gr-hangar-foot">
            {status === 'ready' && (
              <button
                type="button"
                className="gr-scale-btn"
                aria-pressed={scaleMode}
                onClick={toggleScaleMode}
              >
                {scaleMode ? 'Single build view' : 'Compare true scale'}
              </button>
            )}
            <p>
              {scaleMode
                ? 'True-scale side-by-side comparison (1 unit = 564 mm). The liquid engine and test stand are illustrative while we finish our design.'
                : activeProject.illustrative
                  ? 'Illustrative concept model of our liquid engine and vertical test stand while design work continues.'
                  : 'Drag horizontally to turn the model, or switch to true-scale comparison.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
