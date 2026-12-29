import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createStoryRocket } from '../projects/storyRocket'
import { createStoryCubeSat } from '../projects/storyCubeSat'
import { createStoryEngine, MM } from '../projects/storyEngine'

// Open-paper 3D showcase for "What we're building" (Rocket -> CubeSat -> Engine), plus a
// dedicated true-scale side-by-side comparison mode. Neutral studio lighting, warm paper surface
// (#F7F3E9) and one soft contact shadow beneath each build — zero blue or dark hangar chrome.
const FOV = 28
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const CUBESAT_TRUE_SCALE = MM / 0.003

const clamp01 = value => (value < 0 ? 0 : value > 1 ? 1 : value)
const easeOutCubic = t => 1 - Math.pow(1 - clamp01(t), 3)

function softContactShadow() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(128, 64, 4, 128, 64, 120)
  grad.addColorStop(0, 'rgba(35, 34, 30, 0.24)')
  grad.addColorStop(0.55, 'rgba(35, 34, 30, 0.09)')
  grad.addColorStop(1, 'rgba(35, 34, 30, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 128)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export function mountHangarScene(host, onFailure) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
  } catch {
    return null
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 80)

  const generator = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = generator.fromScene(room, 0.04)
  room.dispose()
  generator.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.78

  // Neutral daylight studio lighting (zero blue tints!).
  scene.add(new THREE.HemisphereLight('#fffdf8', '#e6dfd0', 1.2))
  const key = new THREE.DirectionalLight('#fffaf0', 2.2)
  key.position.set(-3, 7, 6)
  scene.add(key)
  const fill = new THREE.DirectionalLight('#f4eee2', 1.05)
  fill.position.set(5, 3, -5)
  scene.add(fill)

  const shadowTex = softContactShadow()
  const makeShadow = (w, d) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false
      })
    )
    plane.rotation.x = -Math.PI / 2
    return plane
  }

  // ── 1. Competition rocket (real club model) ────────────────────────────
  const rocketRoot = new THREE.Group()
  const rocketSpin = new THREE.Group()
  const rocket = createStoryRocket()
  rocket.setExplode(0, 0, 0)
  rocket.setBurn(0, 0, true)
  rocketSpin.add(rocket.object)
  rocketRoot.add(rocketSpin)
  const rocketShadow = makeShadow(3.6, 1.3)
  rocketShadow.position.set(0, -1.25, 0)
  rocketRoot.add(rocketShadow)
  scene.add(rocketRoot)

  // ── 2. 3U CubeSat on its machined turntable pedestal (with RBF tag) ───
  const cubesatRoot = new THREE.Group()
  const pedestalAluminium = new THREE.MeshStandardMaterial({
    color: '#c9ced4',
    metalness: 1,
    roughness: 0.3
  })
  const pedestalAnodised = new THREE.MeshStandardMaterial({
    color: '#23221e',
    metalness: 0.7,
    roughness: 0.45
  })
  const pedestalBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.32, 0.045, 48),
    pedestalAnodised
  )
  pedestalBase.position.y = 0.0225
  cubesatRoot.add(pedestalBase)

  const pedestalPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 1, 24),
    pedestalAluminium
  )
  cubesatRoot.add(pedestalPost)

  const pedestalHead = new THREE.Group()
  cubesatRoot.add(pedestalHead)
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 48), pedestalAnodised)
  collar.position.y = -0.025
  pedestalHead.add(collar)
  const platter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.012, 48),
    pedestalAluminium
  )
  platter.position.y = 0.006
  pedestalHead.add(platter)

  const cubesatSpin = new THREE.Group()
  cubesatSpin.position.y = 0.012
  cubesatSpin.scale.setScalar(CUBESAT_TRUE_SCALE)
  const cubesat = createStoryCubeSat({ onStand: true })
  cubesat.setDeploy(0, 0)
  cubesat.object.position.y = 0.51
  cubesatSpin.add(cubesat.object)
  pedestalHead.add(cubesatSpin)

  const setPedestalHeight = height => {
    const postHeight = Math.max(0.08, height - 0.09)
    pedestalPost.scale.y = postHeight
    pedestalPost.position.y = 0.045 + postHeight / 2
    pedestalHead.position.y = height
  }
  setPedestalHeight(0.34)

  const cubesatShadow = makeShadow(1.1, 0.85)
  cubesatShadow.position.set(0, 0.002, 0)
  cubesatRoot.add(cubesatShadow)
  scene.add(cubesatRoot)

  // ── 3. Liquid engine & ground test stand (illustrative model) ─────────
  const engineRoot = new THREE.Group()
  const engineSpin = new THREE.Group()
  const engine = createStoryEngine()
  engine.object.position.y = -1.15
  engineSpin.add(engine.object)
  engineRoot.add(engineSpin)
  const engineShadow = makeShadow(2.4, 1.8)
  engineShadow.position.set(0, -1.18, 0)
  engineRoot.add(engineShadow)
  scene.add(engineRoot)

  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  host.innerHTML = ''
  host.appendChild(canvas)

  let width = 1
  let height = 1
  let activeIndex = 0
  let scaleMode = false
  let transitionStart = 0
  let transitionDuration = 720
  let satDeploy = 0
  let dragYaw = 0
  let dragging = null
  let visible = true
  let disposed = false
  let raf = 0
  let prevTime = 0

  const resize = () => {
    const rect = host.getBoundingClientRect()
    width = Math.max(1, rect.width)
    height = Math.max(1, rect.height)
    const compact = width < 640
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }

  const fitCamera = (boxW, boxH) => {
    const usableH = 0.78
    const usableW = 0.84
    const byH = boxH / 2 / (TAN * usableH)
    const byW = boxW / 2 / (TAN * Math.max(0.5, camera.aspect) * usableW)
    return Math.max(byH, byW)
  }

  const render = now => {
    raf = 0
    if (disposed || !visible) return

    const time = now / 1000
    const dt = prevTime ? Math.min(0.1, time - prevTime) : 1 / 60
    prevTime = time
    const reduced = motion.matches

    // 650-850 ms settle transition when switching hardware.
    const tNorm = reduced
      ? 1
      : transitionStart
        ? easeOutCubic((now - transitionStart) / transitionDuration)
        : 1

    if (scaleMode) {
      // Dedicated true-scale comparison view: all three builds standing upright together.
      rocketRoot.visible = true
      cubesatRoot.visible = true
      engineRoot.visible = true

      rocketRoot.position.set(-1.9, 0, 0)
      rocketRoot.scale.setScalar(1)
      rocketSpin.rotation.set(0, -0.35 + dragYaw + (reduced ? 0 : time * 0.2), 0)
      rocket.object.rotation.set(0, 0, 0)
      rocketShadow.position.set(0, -1.72, 0)
      rocketShadow.scale.set(0.45, 0.85, 1)

      cubesatRoot.position.set(0.15, -1.72, 0)
      cubesatRoot.scale.setScalar(1)
      setPedestalHeight(1.55)
      cubesatSpin.rotation.set(0, 0.44 + dragYaw + (reduced ? 0 : time * 0.35), 0)
      cubesat.setDeploy(1, 1)
      cubesatShadow.position.set(0, 0.002, 0)
      cubesatShadow.scale.set(1.1, 1.1, 1)

      engineRoot.position.set(1.9, -0.52, 0)
      engineRoot.scale.setScalar(1)
      engineSpin.rotation.set(0, -0.45 + dragYaw + (reduced ? 0 : Math.sin(time * 0.25) * 0.14), 0)
      engine.setFire(0.55, reduced ? 0 : time)
      engineShadow.position.set(0, -1.18, 0)

      const dist = fitCamera(5.8, 3.9)
      camera.position.set(0, 0.25, dist)
      camera.lookAt(0, -0.1, 0)
    } else {
      rocketRoot.visible = activeIndex === 0
      cubesatRoot.visible = activeIndex === 1
      engineRoot.visible = activeIndex === 2

      if (activeIndex === 0) {
        // Competition rocket angled diagonally on open warm paper (matching the motion study).
        const slideX = (1 - tNorm) * 0.55
        rocketRoot.position.set(slideX, 0.08, 0)
        rocketRoot.scale.setScalar(1)
        rocket.object.rotation.set(0, 0, -0.82)
        rocketSpin.rotation.set(
          0.08,
          -0.25 + dragYaw + (reduced ? 0 : Math.sin(time * 0.35) * 0.14),
          0
        )
        rocket.spin.rotation.y = reduced ? 0.2 : time * 0.38
        rocketShadow.position.set(0, -1.12, 0)
        rocketShadow.scale.set(1, 1, 1)

        const dist = fitCamera(3.4, 2.55)
        camera.position.set(0, 0.12, dist)
        camera.lookAt(0, 0, 0)
      } else if (activeIndex === 1) {
        // CubeSat on its machined rotation stage with red Remove-Before-Flight tag,
        // unfolding hinged solar wings and UHF tape antennas.
        satDeploy = reduced ? 1 : Math.min(1, satDeploy + dt * 1.45)
        const wings = easeOutCubic(satDeploy)
        const antennas = easeOutCubic(Math.max(0, (satDeploy - 0.32) / 0.68))
        cubesat.setDeploy(wings, antennas)

        const slideY = (1 - tNorm) * 0.14
        setPedestalHeight(0.34)
        cubesatRoot.position.set(0, -0.46 + slideY, 0)
        cubesatRoot.scale.setScalar(1)
        cubesatSpin.rotation.set(
          0,
          0.46 - (1 - tNorm) * 0.55 + dragYaw + (reduced ? 0 : Math.sin(time * 0.45) * 0.24),
          0
        )
        cubesatShadow.position.set(0, 0.002, 0)
        cubesatShadow.scale.set(1, 1, 1)

        // Fit pedestal base, red RBF streamer, unfolded solar panels and tape antennas cleanly.
        const dist = fitCamera(1.12, 1.16)
        camera.position.set(0, 0.12, dist)
        camera.lookAt(0, 0.04, 0)
      } else {
        // Liquid engine & vertical test stand (illustrative render).
        const slideX = (1 - tNorm) * 0.45
        engineRoot.position.set(slideX, 0.05, 0)
        engineRoot.scale.setScalar(1)
        engineSpin.rotation.set(
          0.08,
          -0.42 + dragYaw + (reduced ? 0 : Math.sin(time * 0.3) * 0.2),
          0
        )
        engine.setFire(reduced ? 0.35 : 0.72 * tNorm, reduced ? 0 : time)
        engineShadow.position.set(0, -1.18, 0)

        const dist = fitCamera(2.35, 2.75)
        camera.position.set(0, 0.22, dist)
        camera.lookAt(0, -0.02, 0)
      }
    }

    renderer.render(scene, camera)
    if (!document.hidden && (!reduced || tNorm < 1)) {
      raf = requestAnimationFrame(render)
    }
  }

  const start = () => {
    if (!raf && visible && !disposed) {
      prevTime = 0
      raf = requestAnimationFrame(render)
    }
  }

  const onPointerDown = event => {
    dragging = { x: event.clientX, startYaw: dragYaw }
    host.setPointerCapture?.(event.pointerId)
  }
  const onPointerMove = event => {
    if (!dragging) return
    dragYaw = dragging.startYaw + (event.clientX - dragging.x) * 0.0085
    start()
  }
  const onPointerUp = () => {
    dragging = null
  }
  host.addEventListener('pointerdown', onPointerDown)
  host.addEventListener('pointermove', onPointerMove)
  host.addEventListener('pointerup', onPointerUp)
  host.addEventListener('pointercancel', onPointerUp)

  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    },
    { rootMargin: '140px' }
  )
  observer.observe(host)

  const resizeObserver = new ResizeObserver(() => {
    resize()
    start()
  })
  resizeObserver.observe(host)

  const onVisibility = () => {
    if (!document.hidden) start()
  }
  document.addEventListener('visibilitychange', onVisibility)

  const onLost = event => {
    event.preventDefault()
    disposed = true
    cancelAnimationFrame(raf)
    onFailure?.()
  }
  canvas.addEventListener('webglcontextlost', onLost)

  resize()
  start()

  return {
    setStation(index) {
      if (index === activeIndex && !scaleMode) return
      activeIndex = index
      dragYaw = 0
      transitionStart = performance.now()
      transitionDuration = 720
      if (index === 1) satDeploy = 0.04
      start()
    },
    setScaleComparison(enabled) {
      scaleMode = Boolean(enabled)
      dragYaw = 0
      transitionStart = performance.now()
      start()
    },
    release() {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', onPointerUp)
      host.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('webglcontextlost', onLost)
      const textures = new Set()
      scene.traverse(obj => {
        obj.geometry?.dispose()
        ;[obj.material]
          .flat()
          .filter(Boolean)
          .forEach(mat => {
            for (const val of Object.values(mat)) if (val?.isTexture) textures.add(val)
            mat.dispose()
          })
      })
      textures.forEach(t => t.dispose())
      shadowTex.dispose()
      environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }
}
