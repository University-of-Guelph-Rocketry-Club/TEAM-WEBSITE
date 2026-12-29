import { useEffect, useRef, useState } from 'react'
import { getFlight, sampleAt } from './flightSim'
import { prefersReducedMotion } from '../../utils/device'

// Replays the simulated flight in warm black / cream / fin-red / gold ground-station styling.
const CLIMB_RATE = 3.5
const FALL_RATE = 40
const HOLD = 2.5
const STATES = { boost: 'BOOST', coast: 'COAST', drogue: 'DROGUE', main: 'MAIN', landed: 'LANDED' }

const noise = i => {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return (x - Math.floor(x)) * 2 - 1
}

const accelerometer = s => (s.phase === 'landed' ? 1 : s.acceleration + 1)

export default function GroundStation() {
  const canvasRef = useRef(null)
  const [paused, setPaused] = useState(() => prefersReducedMotion())
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    const flight = getFlight()
    const T_SLOW = flight.events.apogee.t + 4
    const T_LAND = flight.events.landing.t
    const LOOP = T_SLOW / CLIMB_RATE + (T_LAND - T_SLOW) / FALL_RATE + HOLD
    const flightTime = wall => {
      if (wall < T_SLOW / CLIMB_RATE) return wall * CLIMB_RATE
      return Math.min(T_LAND, T_SLOW + (wall - T_SLOW / CLIMB_RATE) * FALL_RATE)
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let elapsed = prefersReducedMotion() ? (T_SLOW / CLIMB_RATE) * 0.9 : 0
    let lastTs = 0

    const plot = (top, bottom, left, right, span, low, high, value, color, fill, label, unit) => {
      ctx.strokeStyle = '#3b3a34'
      ctx.lineWidth = 1
      for (let i = 0; i <= 4; i++) {
        const y = top + ((bottom - top) * i) / 4
        ctx.beginPath()
        ctx.moveTo(left, y)
        ctx.lineTo(right, y)
        ctx.stroke()
      }
      ctx.fillStyle = '#cfcabf'
      ctx.font = '700 10px "IBM Plex Sans", system-ui, sans-serif'
      ctx.fillText(`${label} (${unit})`, left, top - 10)
      ctx.textAlign = 'right'
      ctx.fillText(String(high), right, top - 10)
      ctx.textAlign = 'left'
      const mapX = t => left + ((right - left) * t) / span
      const mapY = v =>
        bottom - ((bottom - top) * (Math.min(high, Math.max(low, v)) - low)) / (high - low)
      return (now, steps) => {
        ctx.beginPath()
        for (let i = 0; i <= steps; i++) {
          const t = (now * i) / steps
          const px = mapX(t)
          const py = mapY(value(sampleAt(t)))
          if (i) ctx.lineTo(px, py)
          else ctx.moveTo(px, py)
        }
        if (fill) {
          ctx.lineTo(mapX(now), bottom)
          ctx.lineTo(left, bottom)
          const gradient = ctx.createLinearGradient(0, top, 0, bottom)
          gradient.addColorStop(0, fill)
          gradient.addColorStop(1, 'rgba(255, 252, 244, 0)')
          ctx.fillStyle = gradient
          ctx.fill()
          ctx.beginPath()
          for (let i = 0; i <= steps; i++) {
            const t = (now * i) / steps
            if (i) ctx.lineTo(mapX(t), mapY(value(sampleAt(t))))
            else ctx.moveTo(mapX(t), mapY(value(sampleAt(t))))
          }
        }
        ctx.strokeStyle = color
        ctx.lineWidth = 1.9
        ctx.stroke()
        ctx.lineWidth = 1
      }
    }

    const draw = timestamp => {
      frame = 0
      if (lastTs && !pausedRef.current) {
        const dt = Math.min((timestamp - lastTs) / 1000, 0.1)
        elapsed = (elapsed + dt) % LOOP
      }
      lastTs = timestamp

      const now = flightTime(elapsed)
      const s = sampleAt(now)
      const compact = width < 470
      const pad = compact ? 14 : 18
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = '#fffcf4'
      ctx.font = '700 11px "IBM Plex Sans", system-ui, sans-serif'
      ctx.textBaseline = 'middle'
      ctx.fillText('GROUND STATION · SIMULATED REPLAY', pad, 22)
      const rate = now < T_SLOW ? CLIMB_RATE : FALL_RATE
      ctx.textAlign = 'right'
      ctx.fillStyle = '#ffc735'
      ctx.fillText(pausedRef.current ? 'PAUSED' : `${rate}x`, width - pad, 22)
      ctx.textAlign = 'left'

      ctx.strokeStyle = '#3b3a34'
      ctx.beginPath()
      ctx.moveTo(0, 42)
      ctx.lineTo(width, 42)
      ctx.stroke()

      const span = Math.max(20, now * 1.08)
      const right = compact ? width - pad : width * 0.66
      const altTop = 64
      const altBottom = compact ? height * 0.44 : height * 0.48
      const accTop = altBottom + 32
      const accBottom = compact ? height * 0.64 : height * 0.7
      const steps = Math.min(260, Math.max(8, Math.round(now * 4)))

      plot(
        altTop,
        altBottom,
        pad,
        right,
        span,
        0,
        10000,
        v => v.altitude,
        '#fffcf4',
        'rgba(255, 252, 244, 0.14)',
        'ALTITUDE',
        'm'
      )(now, steps)
      plot(
        accTop,
        accBottom,
        pad,
        right,
        span,
        -10,
        30,
        accelerometer,
        '#da342b',
        null,
        'ACCEL',
        'g'
      )(now, steps)

      ctx.fillStyle = '#cfcabf'
      ctx.font = '400 10px "IBM Plex Sans", system-ui, sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(`${Math.round(span)} s`, right, accBottom + 14)
      ctx.textAlign = 'left'

      const packet = Math.floor(now * 10)
      const rssi = Math.round(-70 - s.altitude / 380 + noise(packet) * 2)
      const status = [
        ['STATE', STATES[s.phase]],
        ['ALTITUDE', `${Math.round(s.altitude).toLocaleString()} m`],
        ['VELOCITY', `${Math.round(s.velocity)} m/s`],
        ['PACKETS', String(packet).padStart(4, '0')],
        ['RSSI', `${rssi} dBm`]
      ]

      if (compact) {
        status.slice(0, 3).forEach(([label, value], i) => {
          const x = pad + ((width - pad * 2) * i) / 3
          ctx.fillStyle = '#cfcabf'
          ctx.font = '400 10px "IBM Plex Sans", system-ui, sans-serif'
          ctx.fillText(label, x, accBottom + 34)
          ctx.fillStyle = i ? '#fffcf4' : '#ffc735'
          ctx.font = '700 15px "IBM Plex Sans", system-ui, sans-serif'
          ctx.fillText(value, x, accBottom + 54)
        })
      } else {
        status.forEach(([label, value], i) => {
          const x = width * 0.7
          const y = altTop + i * 46
          ctx.fillStyle = '#cfcabf'
          ctx.font = '400 10px "IBM Plex Sans", system-ui, sans-serif'
          ctx.fillText(label, x, y)
          ctx.fillStyle = i ? '#fffcf4' : '#ffc735'
          ctx.font = i
            ? '700 17px "IBM Plex Sans", system-ui, sans-serif'
            : '700 20px "IBM Plex Sans", system-ui, sans-serif'
          ctx.fillText(value, x, y + 19)
        })
      }

      const logTop = compact ? accBottom + 84 : accBottom + 34
      ctx.strokeStyle = '#3b3a34'
      ctx.beginPath()
      ctx.moveTo(0, logTop - 14)
      ctx.lineTo(width, logTop - 14)
      ctx.stroke()
      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace'
      const lines = Math.max(1, Math.floor((height - logTop - 6) / 17))
      for (let i = 0; i < lines; i++) {
        const n = packet - i * 3
        if (n < 0) break
        const p = sampleAt(n / 10)
        ctx.fillStyle = i ? '#cfcabf' : '#fffcf4'
        const text = `#${String(n).padStart(4, '0')} ${STATES[p.phase].padEnd(6)} ${String(Math.round(p.altitude)).padStart(5)} m ${String(Math.round(p.velocity)).padStart(4)} m/s ${accelerometer(p).toFixed(1).padStart(5)} g`
        ctx.fillText(compact ? text.slice(0, 36) : text, pad, logTop + i * 17)
      }

      if (visible && !pausedRef.current) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      if (!width || !height) return
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) {
        lastTs = 0
        frame = requestAnimationFrame(draw)
      }
    })
    const resizer = new ResizeObserver(resize)
    resizer.observe(canvas)
    visibility.observe(canvas)
    resize()

    return () => {
      visible = false
      cancelAnimationFrame(frame)
      resizer.disconnect()
      visibility.disconnect()
    }
  }, [paused])

  return (
    <figure className="ground-station">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Simulated ground station display replaying the example flight: altitude and acceleration plots, flight state, RSSI and MANTLE packets."
      />
      <figcaption className="ground-station-foot">
        <span>Replaying the simulated flight above (not measured flight data).</span>
        <button type="button" className="flight-btn" onClick={() => setPaused(p => !p)}>
          {paused ? 'Play replay' : 'Pause replay'}
        </button>
      </figcaption>
    </figure>
  )
}
