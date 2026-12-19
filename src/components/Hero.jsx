import { useState } from 'react'
import { FiArrowDown, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import skull from '../assets/cabeza.jpg'
import heart from '../assets/corazon.jpg'
import flower from '../assets/flor.jpg'
const plates = [
  [skull, 'Memoria', 'Memory'],
  [heart, 'Pulso', 'Pulse'],
  [flower, 'Origen', 'Origin'],
]
const number = (n) => String(n).padStart(2, '0')

function Plate({ en }) {
  const [index, setIndex] = useState(0)
  const [src, esLabel, enLabel] = plates[index]
  return (
    <figure>
      <div className={'plate plate-' + index}>
        <div className="sun" />
        <img key={src} src={src} alt={en ? enLabel : esLabel} />
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <div className="scale" />
        <div className="serial">JP — RX / {number(index + 1)}</div>
      </div>
      <figcaption>
        <span aria-live="polite">
          Fig. {number(index + 1)} &nbsp; — &nbsp; {en ? enLabel : esLabel}
        </span>
        <button
          aria-label={en ? 'Previous image' : 'Imagen anterior'}
          onClick={() => setIndex((index + plates.length - 1) % plates.length)}
        >
          <FiArrowLeft />
        </button>
        <button
          aria-label={en ? 'Next image' : 'Siguiente imagen'}
          onClick={() => setIndex((index + 1) % plates.length)}
        >
          <FiArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}

export default function Hero({ en }) {
  return (
    <section className="cover wrap">
      <div className="title">
        <div className="edition">
          {en ? 'Portfolio' : 'Portafolio'} <em /> {new Date().getFullYear()}
        </div>
        <h1>
          Jaime
          <span className="asterisk" aria-hidden="true" /> <br />
          Prada
        </h1>
        <p>{en ? 'Full Stack Developer' : 'Desarrollador Full Stack'}</p>
        <a className="focus" href="#work">
          {en ? 'Automation & AI agents' : 'Automatización y agentes de IA'}{' '}
          <FiArrowDown />
        </a>
      </div>
      <Plate en={en} />
      <a className="down" href="#work">
        <FiArrowDown />
        {en ? 'View services' : 'Ver servicios'}
      </a>
    </section>
  )
}
