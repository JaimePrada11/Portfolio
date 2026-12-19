import './footer.css'
import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { FiArrowUp, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'
import { email, github, linkedin } from '../data/Info'

function CopyEmail({ en }: { en: boolean }) {
  const [state, setState] = useState('idle')
  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2600)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  return (
    <div className="relative flex items-center gap-3">
      <a className="email-link" href={'mailto:' + email}>
        {email}
      </a>
      <button
        className="copy-button size-10 justify-center"
        aria-label={en ? 'Copy email' : 'Copiar correo'}
        onClick={copy}
      >
        {state === 'copied' ? <FiCheck /> : <FiCopy />}
      </button>
      <span
        className="absolute top-full left-0 font-mono text-xs"
        role="status"
      >
        {state === 'copied'
          ? en
            ? 'Copied'
            : 'Correo copiado'
          : state === 'manual'
            ? en
              ? 'Select the email to copy it'
              : 'Selecciona el correo para copiarlo'
            : ''}
      </span>
    </div>
  )
}

export default function Footer({ en }: { en: boolean }) {
  const { search } = useLocation()
  return (
    <footer id="contact" aria-label={en ? 'Contact' : 'Contacto'}>
      <div className="wrap">
        <div className="credits">
          <div className="identity">
            <Link to="/" className="signature" aria-label="Jaime Prada">
              Jaime Prada
              <span className="asterisk" aria-hidden="true" />
            </Link>
            <small>
              {en ? 'Portfolio' : 'Portafolio'} / © {new Date().getFullYear()}
            </small>
          </div>
          <div className="email-block">
            <h2>{en ? 'Email' : 'Correo'}</h2>
            <CopyEmail en={en} />
          </div>
          <div className="profiles">
            <h2>{en ? 'Profiles' : 'Perfiles'}</h2>
            <div className="flex gap-5">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <FiArrowUpRight />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <FiArrowUpRight />
              </a>
            </div>
          </div>
          <Link
            to={{ search }}
            className="return-link"
            aria-label={en ? 'Back to top' : 'Volver arriba'}
          >
            <FiArrowUp />
          </Link>
        </div>
        <div className="print-edge" aria-hidden="true">
          <i>+</i>
          <span />
          <b />
          <i>+</i>
        </div>
      </div>
    </footer>
  )
}
