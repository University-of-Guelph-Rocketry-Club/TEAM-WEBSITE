// Minimal layout-reserving loading state for lazy route transitions without an animation gate.
export default function PageLoader() {
  return (
    <div
      className="gr-wrap gr-section"
      style={{ minHeight: '55vh' }}
      role="status"
      aria-live="polite"
    >
      <p className="gr-caption">Loading page…</p>
    </div>
  )
}
