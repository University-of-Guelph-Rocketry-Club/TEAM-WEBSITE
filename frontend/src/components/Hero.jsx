import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { shouldSkipAutoVideo } from '../utils/device'

export default function Hero() {
  const sceneRef = useRef(null)
  const videoRef = useRef(null)
  const [failed, setFailed] = useState(() => shouldSkipAutoVideo())
  const [videoSrc] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(max-width: 760px)').matches) {
      return '/Videos/launch-scrub-mobile.mp4'
    }
    return '/Videos/launch-scrub.mp4'
  })

  useEffect(() => {
    const scene = sceneRef.current
    const video = videoRef.current
    const header = document.querySelector('.club-header')
    const measureHeader = () => {
      scene.style.setProperty('--launch-header-height', `${header?.offsetHeight || 0}px`)
    }
    measureHeader()
    if (failed || !video) {
      scene.style.setProperty('--travel', '0')
      return
    }
    let frame = 0
    let target = 0
    let progress = 0
    let previousTime = 0
    let scrollChanged = true
    const seek = () => {
      if (!video.seeking && video.readyState >= 2 && Number.isFinite(video.duration)) {
        const time = progress * Math.max(0, video.duration - 1 / 30)
        if (Math.abs(video.currentTime - time) > 1 / 60) video.currentTime = time
      }
    }
    const update = now => {
      frame = 0
      if (scrollChanged) {
        const rect = scene.getBoundingClientRect()
        const distance = scene.offsetHeight - scene.firstElementChild.offsetHeight
        // The stage is pinned below the header from the first scroll pixel.
        target = Math.min(
          1,
          Math.max(0, ((header?.offsetHeight || 0) - rect.top) / Math.max(1, distance))
        )
        scrollChanged = false
      }
      const elapsed = previousTime ? Math.min(now - previousTime, 64) : 16
      previousTime = now
      progress += (target - progress) * (1 - Math.exp(-elapsed / 65))
      if (Math.abs(target - progress) < 0.001) progress = target
      scene.style.setProperty('--travel', String(progress))
      seek()
      if (progress !== target) frame = requestAnimationFrame(update)
      else previousTime = 0
    }
    const schedule = () => {
      scrollChanged = true
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(() => {
      measureHeader()
      schedule()
    })
    // Finish the latest requested seek before issuing another, even on fast scrolls.
    video.addEventListener('seeked', seek)
    video.addEventListener('loadeddata', schedule)
    if (header) observer.observe(header)
    observer.observe(scene)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      video.removeEventListener('seeked', seek)
      video.removeEventListener('loadeddata', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [failed])

  const animated = !failed

  return (
    <section
      ref={sceneRef}
      className={`launch-scene ${animated ? 'is-animated' : ''}`}
      aria-label="Guelph Rocketry launch"
    >
      <div className="launch-stage">
        <div className="launch-stars" aria-hidden="true" />
        <div className="launch-visual" aria-hidden="true">
          <img src="/Images/launch-scroll.webp" alt="" fetchpriority="high" decoding="async" />
          {animated && (
            <video
              ref={videoRef}
              src={videoSrc}
              poster="/Images/launch-scroll.webp"
              muted
              playsInline
              preload="auto"
              onError={() => setFailed(true)}
            />
          )}
        </div>
        <div className="hero-copy">
          <h1>
            We build
            <br />
            rockets and
            <br />
            satellites
          </h1>
          <p className="hero-description">
            University of Guelph’s student rocketry club! We’re building a Mach 2.2 rocket for{' '}
            {site.competition}, a CubeSat for orbit, and our own liquid engine. Any major, zero
            experience needed
          </p>
          <div className="hero-actions">
            <Link className="club-button gold" to="/join">
              Join the club
            </Link>
            <Link className="hero-project-link" to="/projects">
              Check out the builds
            </Link>
          </div>
        </div>
        <p className="launch-footage-caption">Yes, that’s actually our rocket</p>
        <div className="launch-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
