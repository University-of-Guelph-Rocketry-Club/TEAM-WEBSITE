import { useEffect, useState } from 'react'
import RocketGlyph from './RocketGlyph'

// Lightweight Suspense fallback shown only when a lazy route chunk takes noticeable time to load.
export default function PageLoader() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 150)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center gap-3"
      style={{ background: 'var(--space-night, #060e1c)' }}
      role="status"
      aria-live="polite"
    >
      {visible && (
        <>
          <RocketGlyph className="w-7" flame />
          <span className="text-sm" style={{ color: 'var(--club-muted, #abb8ce)' }}>
            Loading…
          </span>
        </>
      )}
    </div>
  )
}
