import { FiArrowDown } from 'react-icons/fi'
import Plate from './Plate'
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
