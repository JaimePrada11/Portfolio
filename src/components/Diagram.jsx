export default function Diagram({ index }) {
  return (
    <div className="diagram" aria-hidden="true">
      <svg key={index} viewBox="0 0 500 470">
        <circle cx="250" cy="235" r="158" fill="var(--red)" />
        <g
          stroke="currentColor"
          strokeWidth="1.3"
          fill="none"
          transform="translate(250,235)"
        >
          {Array.from({ length: 76 }, (_, i) => {
            const t = i / 75
            switch (index) {
              case 0:
                return (
                  <rect
                    key={i}
                    x="-138"
                    y="-138"
                    width="276"
                    height="276"
                    rx="33"
                    transform={`rotate(${t * 165}) translate(${47 * Math.sin(t * 6.28)} 0) scale(${0.53 + 0.45 * t})`}
                  />
                )
              case 1:
                return (
                  <path
                    key={i}
                    d={`M-220 ${i * 2 - 28} Q-140 ${i - 210} -76 ${i * 2 - 40} T46 ${i * 3 - 120} T214 ${i * 2 - 48}`}
                    transform="rotate(-15)"
                  />
                )
              case 2:
                return (
                  <ellipse
                    key={i}
                    rx="150"
                    ry="74"
                    transform={`rotate(${t * 360}) translate(64 0) rotate(${t * 180})`}
                  />
                )
              default:
                return (
                  <ellipse
                    key={i}
                    rx="212"
                    ry={40 + 38 * Math.sin(t * Math.PI * 5) ** 2}
                    transform={`rotate(${t * 180})`}
                  />
                )
            }
          })}
        </g>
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
      <small>FIG. 0{index + 1} / 04</small>
    </div>
  )
}
