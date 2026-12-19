import { useEffect, useRef } from 'react'
import { offers } from '../data/services'

const lines = 76
const samples = 112
const tau = 2 * Math.PI

// Sample each contour in the same order so a point always has a destination.
function contours(index: number) {
  const coords = new Float32Array(lines * (samples + 1) * 2)
  let k = 0
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1)
    const angle = ([t * 165, -15, t * 540, t * 180][index % 4] * Math.PI) / 180
    const cos = Math.cos(angle),
      sin = Math.sin(angle)
    for (let j = 0; j <= samples; j++) {
      const u = j / samples
      const x = Math.cos(tau * u),
        y = Math.sin(tau * u)
      let a, b
      switch (index) {
        case 0: {
          const r = (138 * (0.53 + 0.45 * t)) / (x ** 8 + y ** 8) ** 0.125
          a = r * x + 47 * Math.sin(tau * t)
          b = r * y
          break
        }
        case 1:
          a = 430 * (u - 0.5)
          b =
            93 * (t - 0.5) +
            76 * Math.sin(tau * (1.45 * u - 0.48 * t)) +
            24 * Math.sin(tau * (3 * u + t))
          break
        case 2:
          a = 150 * x + 64 * Math.cos(t * Math.PI)
          b = 74 * y - 64 * Math.sin(t * Math.PI)
          break
        default:
          a = 212 * x
          b = (40 + 38 * Math.sin(t * Math.PI * 5) ** 2) * y
      }
      coords[k++] = a * cos - b * sin
      coords[k++] = a * sin + b * cos
    }
  }
  return coords
}

function draw(ctx: CanvasRenderingContext2D, points: Float32Array) {
  ctx.clearRect(-250, -235, 500, 470)
  let k = 0
  ctx.beginPath()
  for (let i = 0; i < lines; i++) {
    ctx.moveTo(points[k++], points[k++])
    for (let j = 0; j < samples; j++) ctx.lineTo(points[k++], points[k++])
  }
  ctx.stroke()
}

export default function Diagram({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const current = useRef<Float32Array | null>(null)
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !canvas.current) return
    ctx.setTransform(2.5, 0, 0, 2.5, 625, 587.5)
    ctx.strokeStyle = getComputedStyle(canvas.current).color
    ctx.lineWidth = 1.3
    const target = contours(index)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (!current.current || reduced.matches) {
      current.current = target
      draw(ctx, target)
      return
    }
    // A new hover can interrupt a transition. Continue from the visible contours.
    const points = current.current
    const from = points.slice()
    const started = performance.now()
    let frame: number
    const update = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - started) / 780))
      const ease = t * t * (3 - 2 * t)

      for (let i = 0; i < points.length; i++)
        points[i] = from[i] + (target[i] - from[i]) * ease
      draw(ctx, points)
      if (t < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [index])
  return (
    <div
      className="diagram relative [background:radial-gradient(#10100f44_0.7px,transparent_0.9px)_center/15px_15px] max-[701px]:w-[min(68vw,315px)] max-[701px]:mx-auto max-[701px]:mb-7"
      aria-hidden="true"
    >
      <svg className="block w-full" viewBox="0 0 500 470">
        <circle cx="250" cy="235" r="158" fill="var(--red)" />
        <g fontSize="21" fontFamily="monospace" fill="currentColor">
          {[
            [8, 24],
            [480, 24],
            [8, 459],
            [480, 459],
          ].map(([x, y]) => (
            <text key={x + '-' + y} x={x} y={y}>
              +
            </text>
          ))}
        </g>
      </svg>
      <canvas
        className="absolute inset-0 size-full pointer-events-none"
        ref={canvas}
        width="1250"
        height="1175"
      />
      <small className="absolute bottom-[2%] left-1/2 -translate-x-1/2 text-[11px] max-[701px]:text-[9px] max-[701px]:bottom-0">
        FIG. 0{index + 1} / 0{offers.length}
      </small>
    </div>
  )
}
