import { useEffect, useRef, useState } from 'react'
import { subscribe } from './scrollStory'
import { shouldSkipAutoVideo } from '../../utils/device'

const clamp01 = value => (value < 0 ? 0 : value > 1 ? 1 : value)

// Launch clip scrubbed by scroll: the rocket leaves the pad as the frame grows to full height.
export default function FieldFootage({ section }) {
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const [failed, setFailed] = useState(() => shouldSkipAutoVideo())
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    if (failed || shouldLoad) return
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin: '600px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [failed, shouldLoad])

  useEffect(() => {
    const video = videoRef.current
    if (failed || !shouldLoad || !video) return
    let target = 0
    const seek = () => {
      if (video.seeking || video.readyState < 2 || !Number.isFinite(video.duration)) return
      const time = target * Math.max(0, video.duration - 1 / 30)
      if (Math.abs(video.currentTime - time) > 1 / 60) video.currentTime = time
    }
    const unsubscribe = subscribe(section, ({ p }) => {
      target = clamp01((p - 0.18) / 0.72)
      seek()
    })
    video.addEventListener('seeked', seek)
    video.addEventListener('loadeddata', seek)
    return () => {
      unsubscribe()
      video.removeEventListener('seeked', seek)
      video.removeEventListener('loadeddata', seek)
    }
  }, [failed, shouldLoad, section])

  return (
    <div ref={rootRef} className="field-stage">
      <div className="field-copy">
        <h2 id="field-title" className="giant">
          This one’s ours!
        </h2>
        <p>Real footage from one of our club launches. Keep scrolling to send it skyward!</p>
      </div>
      <div className="field-frame">
        <img src="/Images/projects-launch-poster.webp" alt="" loading="lazy" decoding="async" />
        {!failed && shouldLoad && (
          <video
            ref={videoRef}
            src="/Videos/projects-launch.mp4"
            poster="/Images/projects-launch-poster.webp"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  )
}
