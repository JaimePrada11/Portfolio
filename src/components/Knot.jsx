import { useEffect, useRef } from 'react'

const tau = Math.PI * 2

// A trefoil swept by circular sections perpendicular to its tangent.
function section(t) {
  const x = 2 * Math.cos(2 * t) + Math.cos(t)
  const y = 2 * Math.sin(2 * t) - Math.sin(t)
  const dx = -4 * Math.sin(2 * t) - Math.sin(t)
  const dy = 4 * Math.cos(2 * t) - Math.cos(t)
  const dz = 3.6 * Math.cos(3 * t)
  return {
    x,
    y,
    z: 1.2 * Math.sin(3 * t),
    angle: Math.atan2(dy, dx),
    tilt: dz / Math.hypot(dx, dy, dz),
  }
}

function draw(canvas) {
  const ctx = canvas.getContext('2d')
  const size = (canvas.width = canvas.height = 1600)
  ctx.scale(size / 600, size / 600)
  ctx.translate(310, 270)
  ctx.scale(0.89, 0.89)
  ctx.rotate(-0.36)
  ctx.translate(-27, 0)
  const rings = Array.from({ length: 390 }, (_, i) => section((tau * i) / 390))
  rings.sort((a, b) => a.z - b.z)
  for (const { x, y, z, angle, tilt } of rings) {
    ctx.save()
    ctx.translate(x * 78, y * 78)
    ctx.rotate(angle)
    const light = (z + 1.2) / 2.4
    const hue = 189 + x * 9 + y * 8
    ctx.beginPath()
    ctx.ellipse(0, 0, Math.max(0.5, Math.abs(tilt) * 65), 65, 0, 0, tau)
    ctx.fillStyle = 'rgba(4,13,23,.115)'
    ctx.fill()
    const color = ctx.createLinearGradient(0, -65, 0, 65)
    for (const [offset, brightness] of [
      [0, 58],
      [0.22, 38],
      [0.54, 57],
      [0.77, 34],
      [1, 65],
    ]) {
      color.addColorStop(
        offset,
        `hsla(${hue + offset * 17},100%,${brightness + light * 12}%,${0.42 + light * 0.55})`,
      )
    }
    ctx.strokeStyle = color
    ctx.lineWidth = 1.15
    ctx.stroke()
    ctx.restore()
  }
}

export default function Knot() {
  const canvas = useRef(null)
  useEffect(() => {
    draw(canvas.current)
  }, [])
  return (
    <div className="art" aria-hidden="true">
      <canvas ref={canvas} />
      <i>+</i>
      <i>+</i>
      <i>+</i>
      <i>+</i>
    </div>
  )
}
