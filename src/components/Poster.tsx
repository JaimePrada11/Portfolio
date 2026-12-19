import type { ProjectData } from '../data/Info'
import { projectId } from '../data/projects'
import cat from '../assets/gato2.jpg'
import eye from '../assets/vision.jpg'
import flight from '../assets/mision.jpg'
import casePhoto from '../assets/valores.jpg'
import servers from '../assets/database.jpg'

const covers: Record<string, [string | null, string]> = {
  fenn: [null, 'guilloche'],
  'erp-cjk-backend': [null, 'vinyl'],
  AccessSystem: [eye, 'lens'],
  PetPulse: [cat, 'lunar'],
  PruebaAnalistaJr: [servers, 'signal'],
  WeTravelFrontend: [flight, 'orbit'],
  MicroPos: [casePhoto, 'frame'],
}

const inkShapes: Record<string, string> = {
  vinyl: 'inset-y-0 left-0 right-[66%] bg-ink',
  signal: 'inset-y-[10%] inset-x-[36%] -skew-x-[18deg] bg-accent',
  lens: 'inset-x-0 top-0 bottom-[45%] bg-accent',
  frame: 'inset-y-0 inset-x-[34%] -rotate-[35deg] bg-accent',
  orbit: 'top-[32%] inset-x-[29%] aspect-square rounded-full bg-accent',
}
export function Poster({
  project,
  number,
}: {
  project: ProjectData
  number: string
}) {
  const [photo, style] = covers[projectId(project)] || [null, 'frame']
  return (
    <div
      className={`poster relative isolate aspect-[360/420] overflow-hidden text-paper after:absolute after:inset-0 after:bg-[url(./assets/bg.avif)] after:mix-blend-screen after:opacity-[.44] ${style === 'vinyl' ? 'bg-accent' : 'bg-[#1b1b19]'}`}
      aria-hidden="true"
    >
      <div
        className={`absolute ${inkShapes[style] ?? 'top-[17%] inset-x-[9%] aspect-square rounded-full bg-accent'}`}
      />
      {photo && (
        <img
          className={`absolute inset-0 size-full mix-blend-screen motion-safe:transition-[scale] duration-550 motion-safe:group-hover:scale-[1.08] ${style === 'lunar' ? 'object-contain [transform:scale(1.15)]' : 'object-cover'} ${style === 'signal' ? '[filter:grayscale(1)_contrast(1.3)_brightness(.68)]' : '[filter:grayscale(1)_contrast(1.35)_brightness(.88)]'}`}
          loading="lazy"
          src={photo}
          alt=""
        />
      )}
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 360 420"
        fill="none"
        stroke="currentColor"
      >
        <path d="M14 22h16m-8 -8v16M330 22h16m-8 -8v16M14 398h16m-8 -8v16M330 398h16m-8 -8v16" />
        {style === 'guilloche' && (
          <g transform="translate(180 210) rotate(-18)">
            {Array.from({ length: 84 }, (_, i) => (
              <ellipse
                key={i}
                rx="88"
                ry="40"
                cx="87"
                transform={`rotate(${(i * 360) / 84}) rotate(22 87 0)`}
                strokeWidth=".65"
              />
            ))}
            <circle r="68" fill="#1b1b19" />
            <circle r="62" strokeDasharray="1 2" strokeWidth="5" />
            <path
              d="M-22 42V-42H36L26-24H-3V-7H24L14 11H-3V42Z"
              fill="currentColor"
              stroke="none"
            />
          </g>
        )}
        {style === 'lunar' && (
          <g transform="rotate(-27 180 210)">
            {[68, 77, 86].map((r) => (
              <ellipse
                key={r}
                cx="180"
                cy="210"
                rx="215"
                ry={r}
                strokeWidth=".6"
              />
            ))}
          </g>
        )}
        {style === 'vinyl' && (
          <g transform="translate(185 210) rotate(-25)">
            <circle r="165" fill="var(--black)" stroke="none" />
            {Array.from({ length: 43 }, (_, i) => (
              <circle
                key={i}
                r={56 + i * 2.45}
                opacity={i % 8 === 0 ? 0.85 : 0.35}
                strokeWidth=".8"
              />
            ))}
            <circle r="49" fill="var(--paper)" />
            <circle r="8" fill="var(--black)" />
            <path
              d="M-150 -40 L-50 -12 L-42 -25 L-122 -102Z M150 40 L50 12 L42 25 L122 102Z"
              fill="var(--paper)"
              opacity=".21"
              stroke="none"
            />
            <path
              d="M-248 0 H-135 l12 -14 9 27 11 -53 9 76 11 -36 H-54 M54 0 H103 l12 -26 9 50 12 -24 H230"
              stroke="var(--red)"
              strokeWidth="3"
            />
          </g>
        )}
        {style === 'signal' && (
          <g transform="translate(0 80)">
            {Array.from({ length: 29 }, (_, i) => (
              <path
                key={i}
                d={`M-5 ${60 + i * 6} Q80 ${-40 + i * 6} 152 ${80 + i * 5} T365 ${12 + i * 4}`}
              />
            ))}
          </g>
        )}
        {style === 'lens' && (
          <path d="M0 210H360M180 0V420M70 210a110 110 0 1 0 220 0a110 110 0 1 0-220 0" />
        )}
        {style === 'frame' && <path d="M60 70H300V350H60ZM70 80H290V340H70Z" />}
        {style === 'orbit' &&
          Array.from({ length: 15 }, (_, i) => (
            <ellipse
              key={i}
              cx="180"
              cy="210"
              rx="95"
              ry="170"
              transform={'rotate(' + i * 8 + ' 180 210)'}
              strokeWidth=".65"
            />
          ))}
      </svg>
      <small className="absolute bottom-[4%] left-[13%] text-[11px] text-white [text-shadow:0_1px_4px_black]">
        JP — {number}
      </small>
      <b className="absolute bottom-[5%] right-[12%] w-[19%] h-[4%] bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_3px,currentColor_3px_6px,transparent_6px_7px)]" />
    </div>
  )
}
