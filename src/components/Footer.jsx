import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { email, github, linkedin } from '../local/Info'
export default function Footer({ en }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="eyebrow">{en ? 'Contact' : 'Contacto'}</div>
        <a href={'mailto:' + email} className="mail">
          {en ? 'Let’s talk' : 'Hablemos'} <FiArrowUpRight />
        </a>
        <div className="social">
          <a href={'mailto:' + email}>{email}</a>
          <a href={github}>GitHub ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
          <a href="#" aria-label={en ? 'Top' : 'Subir'}>
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
