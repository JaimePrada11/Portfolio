import { memo } from 'react'

const paths = Array.from({ length: 65 }, (_, i) => {
  const t = i / 64
  const points = []
  for (let x = 0; x <= 640; x += 4) {
    const u = x / 640
    const amplitude = 26 + 100 * Math.sin(Math.PI * u) ** 2
    const phase = u * 7.8 + t * 2.3
    const y = 160 + amplitude * Math.sin(phase) + 18 * Math.cos(14 * u - 5 * t)
    points.push(x + ',' + y.toFixed(1))
  }
  return 'M' + points.join(' ')
})

export default memo(function ContactWave() {
  return (
    <svg
      className="contact-wave"
      viewBox="0 0 640 320"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
})
