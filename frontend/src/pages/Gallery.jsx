import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { events, photoSrc } from '../content/gallery'
import { isSlowConnection } from '../utils/device'
import { usePageMeta } from '../utils/pageMeta'

const eventPhotos = event =>
  event.chapters.flatMap(chapter =>
    chapter.photos.map(photo => ({
      ...photo,
      src: `${event.slug}/${photo.name}`,
      chapter: chapter.title
    }))
  )

const placeAndDate = event => [event.where, event.when].filter(Boolean).join(' · ')

function Lightbox({ photos, index, onClose, onMove }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const touchStartX = useRef(null)
  const photo = index >= 0 ? photos[index] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (photo && !dialog.open) {
      dialog.showModal()
      closeBtnRef.current?.focus()
    } else if (!photo && dialog.open) {
      dialog.close()
    }
  }, [photo])

  useEffect(() => {
    if (!photo) return
    const onKeyDown = event => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onMove(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onMove(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    if (!isSlowConnection()) {
      for (const neighbour of [index + 1, index - 1]) {
        if (photos[neighbour]) {
          const preload = new Image()
          preload.src = photoSrc(photos[neighbour].src)
        }
      }
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [photo, photos, index, onMove])

  return (
    <dialog
      ref={dialogRef}
      className="gr-lightbox"
      aria-label="Photo viewer"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
      onTouchStart={event => {
        touchStartX.current = event.touches[0].clientX
      }}
      onTouchEnd={event => {
        if (touchStartX.current === null) return
        const dx = event.changedTouches[0].clientX - touchStartX.current
        touchStartX.current = null
        if (Math.abs(dx) > 48) onMove(dx < 0 ? 1 : -1)
      }}
    >
      <div className="gr-lightbox-bar">
        <span className="gr-lightbox-count">{photo ? `${index + 1} / ${photos.length}` : ''}</span>
        <div className="gr-lightbox-nav">
          <button
            type="button"
            className="gr-lightbox-btn"
            onClick={() => onMove(-1)}
            aria-label="Previous photo"
          >
            ← Prev
          </button>
          <button
            type="button"
            className="gr-lightbox-btn"
            onClick={() => onMove(1)}
            aria-label="Next photo"
          >
            Next →
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            className="gr-lightbox-btn"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            Close
          </button>
        </div>
      </div>

      {photo && (
        <>
          <div className="gr-lightbox-stage">
            <img key={photo.src} src={photoSrc(photo.src)} alt={photo.caption} draggable="false" />
          </div>
          <div className="gr-lightbox-caption">
            <strong>{photo.caption}</strong>
            <span>{photo.chapter}</span>
          </div>
        </>
      )}
    </dialog>
  )
}

function GalleryIndex() {
  usePageMeta({
    title: 'Photos',
    description:
      'Rockets, build weeks and conferences captured by the University of Guelph Rocketry Club.',
    path: '/gallery'
  })

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="gallery-index-title">
        <div className="gr-wrap">
          <h1 id="gallery-index-title">Where we’ve been</h1>
          <p>Rockets, road trips and late-night build weeks, newest first.</p>
        </div>
      </section>

      <section className="gr-wrap gr-section" aria-label="Photo albums">
        <div className="gr-album-grid">
          {events.map(event => {
            const count = eventPhotos(event).length
            return (
              <article key={event.slug}>
                <Link to={`/gallery/${event.slug}`} className="gr-album-card">
                  <span className="gr-album-thumb">
                    <img
                      src={photoSrc(`${event.slug}/${event.hero}`, true)}
                      srcSet={`${photoSrc(`${event.slug}/${event.hero}`, true)} 720w, ${photoSrc(`${event.slug}/${event.hero}`)} 1600w`}
                      sizes="(max-width: 900px) 100vw, 560px"
                      width="720"
                      height="480"
                      alt={`${event.title} cover photograph`}
                      decoding="async"
                    />
                  </span>
                  <span className="gr-album-title">{event.title}</span>
                  <span className="gr-album-meta">
                    {placeAndDate(event)} · {count} photos
                  </span>
                  <span className="gr-album-intro">{event.intro}.</span>
                </Link>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}

function EventPage({ event }) {
  const { hash } = useLocation()
  const photos = eventPhotos(event)
  const [openIndex, setOpenIndex] = useState(-1)
  const openerRef = useRef(null)

  usePageMeta({
    title: `${event.title} · Photos`,
    description: `${event.intro} (${placeAndDate(event)}).`,
    path: `/gallery/${event.slug}`
  })

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
  }, [hash])

  const handleOpen = (index, buttonEl) => {
    openerRef.current = buttonEl
    setOpenIndex(index)
  }

  const handleClose = useCallback(() => {
    setOpenIndex(-1)
    requestAnimationFrame(() => {
      openerRef.current?.focus()
    })
  }, [])

  const handleMove = useCallback(
    step => setOpenIndex(i => (i < 0 ? i : (i + step + photos.length) % photos.length)),
    [photos.length]
  )

  const others = events.filter(other => other.slug !== event.slug)
  let counter = 0

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="album-title">
        <div className="gr-wrap">
          <Link className="gr-link" to="/gallery" style={{ marginBottom: '0.75rem' }}>
            ← All photos
          </Link>
          <h1 id="album-title">{event.title}</h1>
          <p>{event.text}.</p>
          <p style={{ marginTop: '0.75rem', fontSize: '0.9375rem', color: 'var(--gold)' }}>
            {placeAndDate(event)}
          </p>
        </div>
      </section>

      <div className="gr-chapter-bar">
        <nav className="gr-wrap gr-chapter-nav" aria-label="Album chapters">
          {event.chapters.map(chapter => (
            <a key={chapter.id} href={`#${chapter.id}`}>
              {chapter.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="gr-wrap">
        {event.chapters.map(chapter => (
          <section
            key={chapter.id}
            id={chapter.id}
            className="gr-section gr-section-ruled"
            aria-labelledby={`${chapter.id}-title`}
          >
            <h2 id={`${chapter.id}-title`} className="gr-title">
              {chapter.title}
            </h2>
            <p style={{ marginTop: '0.6rem', color: 'var(--muted-on-light)', maxWidth: '58ch' }}>
              {chapter.text}.
            </p>
            <div className="gr-photo-grid">
              {chapter.photos.map(photo => {
                const idx = counter++
                return (
                  <button
                    key={photo.name}
                    type="button"
                    className="gr-photo-btn"
                    onClick={e => handleOpen(idx, e.currentTarget)}
                    aria-label={`${photo.caption}. View full-resolution photo ${idx + 1} of ${photos.length}`}
                  >
                    <span className="gr-photo-frame">
                      <img
                        src={photoSrc(`${event.slug}/${photo.name}`, true)}
                        width="720"
                        height="480"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style={photo.focus ? { objectPosition: photo.focus } : undefined}
                      />
                    </span>
                    <span className="gr-photo-cap">{photo.caption}</span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {others.length > 0 && (
        <section className="gr-wrap gr-section gr-section-ruled" aria-labelledby="other-albums">
          <h2 id="other-albums" className="gr-title">
            More albums
          </h2>
          <div className="gr-album-grid">
            {others.map(other => (
              <article key={other.slug}>
                <Link to={`/gallery/${other.slug}`} className="gr-album-card">
                  <span className="gr-album-thumb">
                    <img
                      src={photoSrc(`${other.slug}/${other.hero}`, true)}
                      width="720"
                      height="480"
                      alt={`${other.title} cover photograph`}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="gr-album-title">{other.title}</span>
                  <span className="gr-album-meta">{placeAndDate(other)}</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <Lightbox photos={photos} index={openIndex} onClose={handleClose} onMove={handleMove} />
    </>
  )
}

export default function Gallery() {
  const { slug } = useParams()
  if (!slug) return <GalleryIndex />
  const event = events.find(item => item.slug === slug)
  if (!event) return <Navigate to="/gallery" replace />
  return <EventPage key={event.slug} event={event} />
}
