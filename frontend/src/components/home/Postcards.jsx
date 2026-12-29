import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { homePostcards } from '../../content/home'
import { prefersReducedMotion } from '../../utils/device'

// Continuous moving strip (~40 px/s on desktop) of cream prints on deep oxblood red.
// Pauses on hover, focus, drag and manual toggle (manual pause persists across interactions).
const DRIFT_SPEED = 40 // px per second
const STEP_PX = 360

export default function Postcards() {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)

  const [manualPaused, setManualPaused] = useState(() => prefersReducedMotion())
  const hoveredRef = useRef(false)
  const focusedRef = useRef(false)
  const draggingRef = useRef(null)
  const offsetRef = useRef(0)
  const loopWidthRef = useRef(0)
  const manualPausedRef = useRef(manualPaused)
  manualPausedRef.current = manualPaused

  const applyTransform = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const loopW = loopWidthRef.current
    if (loopW > 0) {
      let x = offsetRef.current % loopW
      if (x < 0) x += loopW
      offsetRef.current = x
    }
    track.style.transform = `translate3d(${-offsetRef.current.toFixed(1)}px, 0, 0)`
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return

    const compactQuery = window.matchMedia('(max-width: 52rem)')
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const measure = () => {
      // Track renders two sets on desktop for seamless wrap-around.
      loopWidthRef.current = track.scrollWidth / 2
      if (compactQuery.matches || reducedQuery.matches) {
        track.style.transform = 'none'
      } else {
        applyTransform()
      }
    }

    let raf = 0
    let last = 0
    let visible = true

    const tick = now => {
      raf = 0
      if (!visible || compactQuery.matches || reducedQuery.matches) return
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      const paused =
        manualPausedRef.current ||
        hoveredRef.current ||
        focusedRef.current ||
        Boolean(draggingRef.current)
      if (!paused && loopWidthRef.current > 0) {
        offsetRef.current += DRIFT_SPEED * dt
        applyTransform()
      }
      if (!document.hidden) raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (!raf && visible && !compactQuery.matches && !reducedQuery.matches) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    io.observe(viewport)

    const ro = new ResizeObserver(measure)
    ro.observe(track)
    measure()
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [applyTransform])

  const stepTrack = direction => {
    const viewport = viewportRef.current
    if (window.matchMedia('(max-width: 52rem), (prefers-reduced-motion: reduce)').matches) {
      viewport?.scrollBy({ left: direction * STEP_PX, behavior: 'smooth' })
      return
    }
    offsetRef.current += direction * STEP_PX
    applyTransform()
  }

  const onPointerDown = event => {
    if (window.matchMedia('(max-width: 52rem), (prefers-reduced-motion: reduce)').matches) return
    draggingRef.current = { x: event.clientX, startOffset: offsetRef.current }
  }
  const onPointerMove = event => {
    if (!draggingRef.current) return
    const dx = event.clientX - draggingRef.current.x
    offsetRef.current = draggingRef.current.startOffset - dx
    applyTransform()
  }
  const onPointerUp = () => {
    draggingRef.current = null
  }

  // Render cards twice on desktop so continuous drift wraps cleanly without gaps;
  // mark the second copy aria-hidden so screen readers and keyboard tabs read each print once.
  return (
    <section className="gr-photos gr-postcards" aria-labelledby="postcards-title">
      <div className="gr-wrap gr-postcards-head">
        <h2 id="postcards-title" className="gr-title">
          Postcards from the road
        </h2>
        <div className="gr-postcards-controls">
          <Link className="gr-link" to="/gallery">
            All photos <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className="gr-icon-btn"
            aria-pressed={manualPaused}
            aria-label={manualPaused ? 'Play photo strip' : 'Pause photo strip'}
            onClick={() => setManualPaused(p => !p)}
          >
            {manualPaused ? '▶' : '❚❚'}
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="gr-postcards-viewport"
        onMouseEnter={() => {
          hoveredRef.current = true
        }}
        onMouseLeave={() => {
          hoveredRef.current = false
          draggingRef.current = null
        }}
        onFocus={() => {
          focusedRef.current = true
        }}
        onBlur={event => {
          if (!viewportRef.current?.contains(event.relatedTarget)) {
            focusedRef.current = false
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={trackRef} className="gr-postcards-track">
          {[0, 1].map(copy =>
            homePostcards.map(card => (
              <figure
                key={`${copy}-${card.photo}`}
                className="gr-print"
                style={{ '--angle': `${card.angle}deg` }}
                aria-hidden={copy === 1 ? 'true' : undefined}
              >
                <Link
                  className="gr-print-link"
                  to={`/gallery/${card.slug}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                >
                  <img
                    src={card.src}
                    width="720"
                    height="540"
                    alt={copy === 1 ? '' : card.alt}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <figcaption>
                    {card.caption}
                    <small>{card.credit}</small>
                  </figcaption>
                </Link>
              </figure>
            ))
          )}
        </div>
      </div>

      <div className="gr-wrap gr-postcards-foot">
        <Link className="gr-link" to="/gallery">
          All photos <span aria-hidden="true">→</span>
        </Link>
        <div className="gr-postcards-arrows">
          <button
            type="button"
            className="gr-icon-btn"
            aria-label="Previous photos"
            onClick={() => stepTrack(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="gr-icon-btn"
            aria-label="Next photos"
            onClick={() => stepTrack(1)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
