import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSaveData, prefersReducedMotion } from '../utils/device'

function paintLaunchDetails(hero, fraction) {
  if (!hero || !Number.isFinite(fraction)) return
  const clamp = x => Math.min(1, Math.max(0, x))
  const p = clamp(fraction)
  const reveal = (a, b) => {
    const t = clamp((p - a) / (b - a))
    return t * t * (3 - 2 * t)
  }
  hero.style.setProperty('--progress', p.toFixed(4))
  hero.style.setProperty('--note', reveal(0.1, 0.18).toFixed(4))
  hero.style.setProperty('--draw', reveal(0.12, 0.23).toFixed(4))
}

export default function Hero() {
  const sceneRef = useRef(null)
  const heroRef = useRef(null)
  const videoRef = useRef(null)

  const [failed, setFailed] = useState(() => isSaveData())
  const [mode, setMode] = useState('idle') // 'idle' | 'playing' | 'complete'
  const [compactOrReduced, setCompactOrReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      prefersReducedMotion() || window.matchMedia?.('(max-width: 52rem), (pointer: coarse)').matches
    )
  })

  // Manual playback owns video.currentTime until pause, end, or deliberate desktop scroll.
  const manualPlayRef = useRef(false)
  const lastScrollYRef = useRef(0)
  const autoPlayedPhoneRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia?.(
      '(max-width: 52rem), (pointer: coarse), (prefers-reduced-motion: reduce)'
    )
    if (!mq) return
    const sync = () => setCompactOrReduced(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  // Subtle warm starfield reaction to pointer position on desktop.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || prefersReducedMotion()) return
    const fine = window.matchMedia?.('(pointer: fine)')
    if (!fine?.matches) return

    const onMove = event => {
      const rect = hero.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      hero.style.setProperty('--ptr-x', nx.toFixed(3))
      hero.style.setProperty('--ptr-y', ny.toFixed(3))
    }
    hero.addEventListener('pointermove', onMove, { passive: true })
    return () => hero.removeEventListener('pointermove', onMove)
  }, [])

  // Main scroll-scrub + manual playback loop.
  useEffect(() => {
    const scene = sceneRef.current
    const hero = heroRef.current
    const video = videoRef.current
    if (!scene || !hero) return

    if (failed || !video) {
      paintLaunchDetails(hero, 0)
      return
    }

    let raf = 0
    let target = 0
    let progress = 0
    let prevTs = 0
    let scrollDirty = true

    const isScrollScrubActive = () =>
      !prefersReducedMotion() && !window.matchMedia?.('(max-width: 52rem)').matches

    const seekTo = frac => {
      if (
        !video.seeking &&
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const t = frac * Math.max(0, video.duration - 1 / 30)
        if (Math.abs(video.currentTime - t) > 1 / 60) video.currentTime = t
      }
    }

    const tick = now => {
      raf = 0
      if (manualPlayRef.current) {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          const frac = Math.min(1, video.currentTime / video.duration)
          progress = frac
          paintLaunchDetails(hero, frac)
          if (video.ended || frac >= 0.992) {
            manualPlayRef.current = false
            setMode('complete')
            paintLaunchDetails(hero, 1)
            return
          }
        }
        if (!video.paused) {
          raf = requestAnimationFrame(tick)
        }
        return
      }

      if (!isScrollScrubActive()) return

      if (scrollDirty) {
        const rect = scene.getBoundingClientRect()
        const pin = scene.firstElementChild
        const headerH =
          parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) *
            16 || 84
        const headerEl = document.querySelector('header')
        const topOffset = headerEl ? headerEl.offsetHeight : headerH
        const travelDist = Math.max(
          1,
          scene.offsetHeight - (pin?.offsetHeight || window.innerHeight)
        )
        target = Math.min(1, Math.max(0, (topOffset - rect.top) / travelDist))
        scrollDirty = false
      }

      const elapsed = prevTs ? Math.min(now - prevTs, 64) : 16
      prevTs = now
      progress += (target - progress) * (1 - Math.exp(-elapsed / 65))
      if (Math.abs(target - progress) < 0.001) progress = target

      paintLaunchDetails(hero, progress)
      seekTo(progress)

      if (progress >= 0.96) setMode(m => (m === 'complete' ? m : 'complete'))
      else setMode(m => (m === 'idle' ? m : 'idle'))

      if (progress !== target) {
        raf = requestAnimationFrame(tick)
      } else {
        prevTs = 0
      }
    }

    const schedule = () => {
      scrollDirty = true
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      const y = window.scrollY
      // Release manual playback back to scroll control if the visitor deliberately scrolls on desktop.
      if (
        manualPlayRef.current &&
        isScrollScrubActive() &&
        Math.abs(y - lastScrollYRef.current) > 28
      ) {
        manualPlayRef.current = false
        video.pause()
        setMode('idle')
      }
      lastScrollYRef.current = y
      if (isScrollScrubActive()) schedule()
    }

    const onVideoPlay = () => {
      if (manualPlayRef.current && !raf) raf = requestAnimationFrame(tick)
    }
    const onVideoEnded = () => {
      manualPlayRef.current = false
      setMode('complete')
      paintLaunchDetails(hero, 1)
    }
    const onSeeked = () => {
      if (!manualPlayRef.current && isScrollScrubActive()) seekTo(progress)
    }

    // On mobile / compact non-reduced-motion screens, play the launch once as the film enters view.
    let phoneObserver
    if (!prefersReducedMotion() && window.matchMedia?.('(max-width: 52rem)').matches) {
      phoneObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || autoPlayedPhoneRef.current || manualPlayRef.current) return
          autoPlayedPhoneRef.current = true
          manualPlayRef.current = true
          setMode('playing')
          video.currentTime = 0
          video
            .play()
            .then(() => {
              if (!raf) raf = requestAnimationFrame(tick)
            })
            .catch(() => {
              manualPlayRef.current = false
              setMode('idle')
            })
        },
        { threshold: 0.45 }
      )
      phoneObserver.observe(video)
    }

    const ro = new ResizeObserver(schedule)
    ro.observe(scene)
    video.addEventListener('play', onVideoPlay)
    video.addEventListener('ended', onVideoEnded)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('loadeddata', schedule)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    return () => {
      cancelAnimationFrame(raf)
      phoneObserver?.disconnect()
      ro.disconnect()
      video.removeEventListener('play', onVideoPlay)
      video.removeEventListener('ended', onVideoEnded)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('loadeddata', schedule)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
    }
  }, [failed])

  const handleLaunchAction = useCallback(() => {
    const video = videoRef.current
    const hero = heroRef.current
    if (failed || !video || !hero) return

    if (manualPlayRef.current && !video.paused) {
      video.pause()
      manualPlayRef.current = false
      setMode('idle')
      return
    }

    lastScrollYRef.current = window.scrollY
    manualPlayRef.current = true
    if (
      mode === 'complete' ||
      (Number.isFinite(video.duration) && video.currentTime >= video.duration - 0.1)
    ) {
      video.currentTime = 0
      paintLaunchDetails(hero, 0)
    }
    setMode('playing')
    video.play().catch(() => {
      manualPlayRef.current = false
      setFailed(true)
    })
  }, [failed, mode])

  const launchButtonContent = () => {
    if (mode === 'playing') {
      return (
        <>
          <span aria-hidden="true">❚❚</span> Pause launch
        </>
      )
    }
    if (mode === 'complete') {
      return (
        <>
          <span aria-hidden="true">↺</span> Replay launch
        </>
      )
    }
    if (compactOrReduced) {
      return (
        <>
          <span aria-hidden="true">▶</span> Play launch
        </>
      )
    }
    return (
      <>
        <span aria-hidden="true">↓</span> Scroll to launch
        <span className="visually-hidden"> or press to play</span>
      </>
    )
  }

  return (
    <div ref={sceneRef} className={`launch-scene${!failed ? ' is-sticky' : ''}`}>
      <div className="launch-sticky-pin">
        <section ref={heroRef} className="gr-hero gr-dark" aria-labelledby="home-title">
          <div className="launch-stars" aria-hidden="true" />
          <div className="gr-copy">
            <h1 className="gr-headline" id="home-title">
              <span>We build</span> <span>rockets and</span> <span>satellites.</span>
            </h1>
            <p className="gr-deck">Most of us had never built a rocket before we joined.</p>
            <div className="gr-actions">
              <Link className="gr-primary" to="/join">
                Join the club <span aria-hidden="true">→</span>
              </Link>
              <a className="gr-link" href="#home-projects">
                See the builds <span aria-hidden="true">↓</span>
              </a>
            </div>
            {!failed && (
              <button
                className="gr-launch"
                type="button"
                aria-controls="launch-film"
                onClick={handleLaunchAction}
              >
                {launchButtonContent()}
              </button>
            )}
          </div>

          <div className="gr-reel">
            <img
              src="/Images/launch-scroll.webp"
              alt="Alaris standing on the launch rail before liftoff."
              fetchpriority="high"
              decoding="async"
            />
            {!failed && (
              <video
                ref={videoRef}
                id="launch-film"
                muted
                playsInline
                preload="auto"
                aria-label="The club rocket lifts off from a field and leaves a long trail of smoke."
                poster="/Images/launch-scroll.webp"
                src="/Videos/launch-scrub.mp4"
                onError={() => setFailed(true)}
              />
            )}
            <span className="gr-note" aria-hidden="true">
              Yep, that’s ours.
            </span>
            <svg
              className="gr-arrow"
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 133 91"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path pathLength="1" d="M4 4C18 44 53 82 121 78" />
              <path pathLength="1" d="M101 66Q117 76 125 78Q114 82 104 89" />
            </svg>
          </div>
          <div className="gr-progress" aria-hidden="true" />
        </section>
      </div>
    </div>
  )
}
