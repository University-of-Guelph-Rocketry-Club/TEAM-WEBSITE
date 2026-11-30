// Lightweight network and motion heuristics to avoid downloading heavy media
// on metered, slow, or reduced-motion sessions.

export function isSaveData() {
  if (typeof navigator === 'undefined') return false
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  if (!connection) return false
  return (
    connection.saveData === true ||
    connection.effectiveType === 'slow-2g' ||
    connection.effectiveType === '2g'
  )
}

export function isSlowConnection() {
  if (typeof navigator === 'undefined') return false
  if (isSaveData()) return true
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  return connection?.effectiveType === '3g'
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function shouldSkipAutoVideo() {
  return prefersReducedMotion() || isSlowConnection()
}
