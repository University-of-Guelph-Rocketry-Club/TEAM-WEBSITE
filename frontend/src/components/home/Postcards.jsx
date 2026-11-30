import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { eventFor, photoSrc, postcards } from '../../content/gallery'

// A row of prints from our trips that slides sideways as you scroll past it, like a strip of
// photos being pulled across a table. Each print says which trip it's from and links to it.
export default function Postcards() {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    const strip = section.querySelector('.postcards-strip')
    // Small screens scroll the strip by hand instead, and so does anyone who'd rather not have
    // things move on their own.
    const still = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)')
    let frame = 0
    let overflow = 0
    const measureOverflow = () => {
      overflow = Math.max(0, strip.scrollWidth - section.clientWidth)
    }
    const update = () => {
      frame = 0
      if (still.matches) {
        section.style.removeProperty('--shift')
        return
      }
      const rect = section.getBoundingClientRect()
      const height = window.innerHeight || 1
      // 0 as the strip comes in at the bottom of the screen, 1 as it leaves at the top. The
      // middle 70% of that is the bit people actually look at, so the sliding happens there.
      const p = (height - rect.top) / (height + rect.height)
      const eased = Math.min(1, Math.max(0, (p - 0.15) / 0.7))
      section.style.setProperty('--shift', `${(-eased * overflow).toFixed(1)}px`)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      measureOverflow()
      schedule()
    }
    const observer = new ResizeObserver(onResize)
    observer.observe(strip)
    observer.observe(section)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
    onResize()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section ref={ref} className="postcards" aria-labelledby="postcards-title">
      <div className="wrap postcards-head">
        <h2 id="postcards-title">Postcards from the road</h2>
        <Link className="text-link" to="/gallery">
          See all the photos
        </Link>
      </div>
      <div className="postcards-strip">
        {postcards.map((card, i) => {
          const event = eventFor(card.photo)
          return (
            <Link
              key={card.photo}
              to={event ? `/gallery/${event.slug}` : '/gallery'}
              className="postcard"
              style={{ '--tilt': `${card.tilt}deg`, '--i': i }}
              aria-label={`${card.caption}, from ${event?.title ?? 'our photos'}`}
            >
              <img src={photoSrc(card.photo, true)} alt="" loading="lazy" decoding="async" />
              <span className="postcard-caption">
                {card.caption}
                {event && <small>{event.short ?? event.title}</small>}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
