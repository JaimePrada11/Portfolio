import { Link } from 'react-router-dom'
import './hero.css'
import { FiArrowDown } from 'react-icons/fi'
import Plate from './Plate'
export default function Hero({ en }: { en: boolean }) {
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
        <div className="specialty">
          <p>{en ? 'Full Stack Developer' : 'Desarrollador Full Stack'}</p>
          <Link className="focus" to="/#work">
            {en ? 'Automation & AI agents' : 'Automatización y agentes de IA'}{' '}
            <FiArrowDown />
          </Link>
        </div>
      </div>
      <Plate en={en} />
      <Link className="down" to="/#work">
        <FiArrowDown />
        {en ? 'View services' : 'Ver servicios'}
      </Link>
    </section>
  )
}
