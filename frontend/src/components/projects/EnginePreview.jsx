import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createStoryEngine } from './storyEngine'
import { prefersReducedMotion } from '../../utils/device'

// Interactive illustrative liquid engine & vertical ground test stand preview on warm paper (#F7F3E9).
export default function EnginePreview() {
  const hostRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [paused, setPaused] = useState(() => prefersReducedMotion())
  const [firing, setFiring] = useState(false)
  const [shouldMount, setShouldMount] = useState(false)

  const stateRef = useRef({ paused: prefersReducedMotion(), firing: false, yaw: -0.45 })
  const startRef = useRef(null)
  stateRef.current.paused = paused
  stateRef.current.firing = firing

  useEffect(() => {
    if (shouldMount) return
    const host = hostRef.current
    if (!host || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldMount(true)
        io.disconnect()
      },
      { rootMargin: '400px' }
    )
    io.observe(host)
    return () => io.disconnect()
  }, [shouldMount])

  useEffect(() => {
    if (!shouldMount || !hostRef.current) return
    const host = hostRef.current

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      })
    } catch {
      setStatus('failed')
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50)
    camera.position.set(0, 1.35, 4.35)
    camera.lookAt(0, 1.12, 0)

    const generator = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const environment = generator.fromScene(room, 0.04)
    room.dispose()
    generator.dispose()
    scene.environment = environment.texture
    scene.environmentIntensity = 0.8

    scene.add(new THREE.HemisphereLight('#fffdf8', '#e6dfd0', 1.2))
    const key = new THREE.DirectionalLight('#fffaf0', 2.2)
    key.position.set(-3, 5, 5)
    scene.add(key)
    const fill = new THREE.DirectionalLight('#f4eee2', 1.05)
    fill.position.set(4, 2, -4)
    scene.add(fill)

    const pivot = new THREE.Group()
    const engine = createStoryEngine()
    engine.setFire(0, 0)
    pivot.add(engine.object)
    scene.add(pivot)

    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    host.innerHTML = ''
    host.appendChild(canvas)
    setStatus('ready')

    let raf = 0
    let last = 0
    let elapsed = 0
    let fireAmt = 0
    let visible = true
    let dragging = null

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    const tick = now => {
      raf = 0
      if (!visible) return
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60
      last = now
      if (!stateRef.current.paused && !dragging) {
        stateRef.current.yaw += dt * 0.3
        elapsed += dt
      } else if (!stateRef.current.paused) {
        elapsed += dt
      }
      const targetFire = stateRef.current.firing ? 1 : 0
      fireAmt += (targetFire - fireAmt) * Math.min(1, dt * 6)
      pivot.rotation.y = stateRef.current.yaw
      engine.setFire(fireAmt, elapsed)
      renderer.render(scene, camera)
      if (!document.hidden && (!stateRef.current.paused || Math.abs(targetFire - fireAmt) > 0.01)) {
        raf = requestAnimationFrame(tick)
      }
    }

    const start = () => {
      if (!raf && visible) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }
    startRef.current = start

    const down = e => {
      dragging = { x: e.clientX, start: stateRef.current.yaw }
      host.setPointerCapture?.(e.pointerId)
    }
    const move = e => {
      if (!dragging) return
      stateRef.current.yaw = dragging.start + (e.clientX - dragging.x) * 0.009
      start()
    }
    const up = () => {
      dragging = null
    }
    host.addEventListener('pointerdown', down)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerup', up)
    host.addEventListener('pointercancel', up)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    io.observe(host)
    const ro = new ResizeObserver(() => {
      resize()
      start()
    })
    ro.observe(host)
    resize()
    start()

    return () => {
      visible = false
      startRef.current = null
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerup', up)
      host.removeEventListener('pointercancel', up)
      const textures = new Set()
      scene.traverse(obj => {
        obj.geometry?.dispose()
        ;[obj.material]
          .flat()
          .filter(Boolean)
          .forEach(mat => {
            for (const v of Object.values(mat)) if (v?.isTexture) textures.add(v)
            mat.dispose()
          })
      })
      textures.forEach(t => t.dispose())
      environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [shouldMount])

  useEffect(() => {
    startRef.current?.()
  }, [paused, firing])

  return (
    <figure className="engine-preview">
      <div className="engine-preview-controls">
        <button
          type="button"
          className="gr-scale-btn"
          aria-pressed={firing}
          onClick={() => setFiring(f => !f)}
        >
          {firing ? 'Standby view' : 'Preview hot-fire'}
        </button>
        <button
          type="button"
          className="gr-scale-btn"
          aria-pressed={paused}
          onClick={() => setPaused(p => !p)}
        >
          {paused ? 'Play rotation' : 'Pause rotation'}
        </button>
      </div>
      {status === 'failed' ? (
        <div className="gr-hangar-fallback">
          <p>
            Illustrative vertical test stand with thrust load cell, remotely actuated valves,
            braided feed lines, copper chamber and steel exhaust deflector.
          </p>
        </div>
      ) : (
        <div ref={hostRef} className="engine-preview-canvas" aria-hidden="true" />
      )}
      <figcaption>
        Illustrative liquid engine and vertical test stand render — not final flight or test
        hardware. Drag horizontally to rotate.
      </figcaption>
    </figure>
  )
}
