import { projectId } from '../local/projects'
import cat from '../assets/gato2.jpg'
import petals from '../assets/flor.jpg'
import heart from '../assets/corazon.jpg'
import tunnel from '../assets/certificateshover.jpg'
import eye from '../assets/vision.jpg'
import flight from '../assets/mision.jpg'
import spine from '../assets/torax.avif'
import feline from '../assets/gato.avif'
import skull from '../assets/cabeza.jpg'
import casePhoto from '../assets/valores.jpg'
import servers from '../assets/database.jpg'
import chest from '../assets/torax.jpg'
import human from '../assets/Humanp2.jpg'

const covers = {
  PetPulse: [cat, 'lunar'],
  'erp-cjk-backend': [petals, 'sound'],
  'payment-links': [heart, 'pulse'],
  CampusParking: [tunnel, 'frame'],
  AccessSystem: [eye, 'lens'],
  WeTravelFrontend: [flight, 'orbit'],
  PetpulseDB: [feline, 'frame'],
  GestionSistemaEducativo: [skull, 'sound'],
  BurrosU2: [spine, 'lens'],
  Proyecto_JavaScript_RinconAlejandroPradaJaime: [flight, 'lunar'],
  DeliciasFood: [petals, 'orbit'],
  MicroPos: [casePhoto, 'frame'],
  'sigtr-backend': [servers, 'lens'],
  SCRUM: [casePhoto, 'orbit'],
  'user-management': [human, 'pulse'],
  PruebaAnalistaJr: [chest, 'sound'],
  Portfolio: [skull, 'lunar'],
}

export function Poster({ project, number }) {
  const [photo, style] = covers[projectId(project)] || [chest, 'lunar']
  return (
    <div className={'poster ' + style} aria-hidden="true">
      <div className="ink" />
      <img
        loading="lazy"
        className={photo === skull || photo === petals ? 'negative' : ''}
        src={photo}
        alt=""
      />
      <svg viewBox="0 0 360 420" fill="none" stroke="currentColor">
        <path d="M14 22h16m-8 -8v16M330 22h16m-8 -8v16M14 398h16m-8 -8v16M330 398h16m-8 -8v16" />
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
        {style === 'sound' &&
          Array.from({ length: 8 }, (_, i) => (
            <circle
              key={i}
              cx="180"
              cy="210"
              r={96 + i * 12}
              strokeWidth=".6"
            />
          ))}
        {style === 'pulse' && (
          <path
            strokeWidth="2"
            d="M0 213H105L121 194 134 225 155 134 172 277 189 180 204 225 219 211H360"
          />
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
      <small>JP — {number}</small>
      <b />
    </div>
  )
}
